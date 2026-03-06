import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY as string;

// Initialize Supabase client
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function POST(request: Request) {
  try {
    const formData = await request.json();

    // Insert the raw form data into the 'onboarding_responses' table
    const { data, error } = await supabase
      .from('onboarding_responses')
      .insert([{
        payload: formData, // Store the entire form data as JSONB
        created_at: new Date().toISOString()
      }]);

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Form data submitted successfully', data }, { status: 200 });
  } catch (error: any) {
    console.error('API route error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
