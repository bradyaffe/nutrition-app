import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

function timingSafeEqual(a: string, b: string) {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

function normalizeB64(s: string) {
  // Some providers omit base64 padding (=). Normalize by stripping padding.
  return s.replace(/=+$/g, '');
}

function verifyTypeformSignature({
  secret,
  rawBody,
  header,
}: {
  secret: string;
  rawBody: string;
  header: string | null;
}) {
  if (!header) return false;
  // Typeform: "sha256=<base64 hmac>"
  const [algoRaw, providedRaw] = header.split('=', 2);
  const algo = (algoRaw ?? '').trim().toLowerCase();
  const provided = (providedRaw ?? '').trim();
  if (algo !== 'sha256' || !provided) return false;

  // Typeform computes the HMAC over the raw payload WITH a trailing newline (\n).
  // Important: do this over bytes (not a re-serialized JSON object).
  const bodyBytes = Buffer.from(rawBody, 'utf8');

  // Typeform historically documented a trailing newline, but in practice some
  // deliveries appear to already include it. Accept either variant.
  const expectedA = crypto.createHmac('sha256', secret).update(bodyBytes).digest('base64');
  const expectedB = crypto
    .createHmac('sha256', secret)
    .update(Buffer.concat([bodyBytes, Buffer.from('\n', 'utf8')]))
    .digest('base64');

  const expectedC = crypto
    .createHmac('sha256', secret)
    .update(Buffer.concat([bodyBytes, Buffer.from('\r\n', 'utf8')]))
    .digest('base64');

  const p = normalizeB64(provided);
  const a = normalizeB64(expectedA);
  const b = normalizeB64(expectedB);
  const c = normalizeB64(expectedC);

  const matchA = timingSafeEqual(p, a);
  const matchB = timingSafeEqual(p, b);
  const matchC = timingSafeEqual(p, c);

  if (!matchA && !matchB && !matchC) {
    console.warn('Typeform signature mismatch', {
      providedPrefix: provided.slice(0, 12),
      providedLen: provided.length,
      expectedAPrefix: expectedA.slice(0, 12),
      expectedBPrefix: expectedB.slice(0, 12),
      expectedCPrefix: expectedC.slice(0, 12),
      rawBodyLen: rawBody.length,
      rawBodyEndsWithNewline: rawBody.endsWith('\n'),
    });
  }

  return matchA || matchB || matchC;
}

function extractEmailAndPhone(payload: any): { email?: string; phone?: string } {
  const answers = payload?.form_response?.answers;
  if (!Array.isArray(answers)) return {};

  let email: string | undefined;
  let phone: string | undefined;

  for (const a of answers) {
    if (!a || typeof a !== 'object') continue;
    // Typeform answer shapes include: { type: 'email', email: '...' } and { type: 'phone_number', phone_number: '...' }
    if (a.type === 'email' && typeof a.email === 'string' && a.email.includes('@')) {
      email = a.email.trim();
    }
    if (a.type === 'phone_number' && typeof a.phone_number === 'string' && a.phone_number.trim()) {
      phone = a.phone_number.trim();
    }
  }

  return { email, phone };
}

export async function POST(req: Request) {
  const TYPEFORM_SECRET = process.env.TYPEFORM_SECRET;
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;

  if (!TYPEFORM_SECRET) {
    return Response.json({ error: 'Missing TYPEFORM_SECRET' }, { status: 500 });
  }
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
    return Response.json({ error: 'Missing Supabase env vars' }, { status: 500 });
  }

  const rawBody = await req.text();
  const sigHeader = req.headers.get('typeform-signature');

  const ok = verifyTypeformSignature({
    secret: TYPEFORM_SECRET,
    rawBody,
    header: sigHeader,
  });

  if (!ok) {
    return Response.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const payload = JSON.parse(rawBody);
  const { email, phone } = extractEmailAndPhone(payload);

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
    auth: { persistSession: false },
  });

  // Upsert user by email/phone if present.
  // Note: We can only safely upsert on a UNIQUE column.
  // Email is unique; phone will be unique once we add the partial unique index.
  let userId: string | null = null;

  if (email) {
    const { data, error } = await supabase
      .from('users')
      .upsert({ email, phone }, { onConflict: 'email' })
      .select('id')
      .single();

    if (error) {
      console.error('User upsert failed (email):', error);
      return Response.json({ error: 'User upsert failed', details: error.message }, { status: 500 });
    }
    userId = data.id;
  } else if (phone) {
    const { data, error } = await supabase
      .from('users')
      .upsert({ phone }, { onConflict: 'phone' })
      .select('id')
      .single();

    if (error) {
      console.error('User upsert failed (phone):', error);
      return Response.json({ error: 'User upsert failed', details: error.message }, { status: 500 });
    }
    userId = data.id;
  }

  const formId = payload?.form_response?.form_id ?? null;
  const responseId = payload?.form_response?.token ?? null;

  const { error: insertError } = await supabase.from('onboarding_responses').insert({
    user_id: userId,
    source: 'typeform',
    typeform_form_id: formId,
    typeform_response_id: responseId,
    payload,
  });

  if (insertError) {
    console.error('Insert into onboarding_responses failed:', insertError);
    return Response.json({ error: 'Insert failed', details: insertError.message }, { status: 500 });
  }

  return Response.json({ ok: true });
}
