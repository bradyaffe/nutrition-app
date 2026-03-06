"use client";

import { useState } from 'react';

export default function OnboardingForm() {
  const [formData, setFormData] = useState({
    under_18: '',
    sex_at_birth: '',
    guardian_name: '',
    guardian_email: '',
    guardian_consent: '',
    pregnant: '',
    trimester: '',
    due_date: '',
    breastfeeding: '',
    months_postpartum: '',
    has_allergies: '',
    allergies: '',
    allergy_severity: '',
    cross_contam: '',
    has_conditions: '',
    conditions: '',
    takes_meds: '',
    meds_list: '',
    blood_thinners: '',
    recent_bloodwork: '',
    bloodwork_date: '',
    labs_upload_method: '',
    labs_paste: '',
    labs_share_link: '',
    ordering_interest: '',
    ordering_services: '',
    delivery_zip: '',
    preferred_stores: '',
    age: '',
    height_cm: '',
    weight_kg: '',
    bodyfat_percent: '',
    country_code: '',
    goal_type: '',
    goal_timeline: '',
    goal_aggressiveness: '',
    training_split: '',
    exercise_days_per_week: '',
    sleep_avg_hours: '',
    stress_level: '',
    alcohol_frequency: '',
    caffeine_intake: '',
    digestion_issues: ''
  });
  const [submissionStatus, setSubmissionStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus('Submitting...');
    try {
      const response = await fetch('/api/onboarding-submission', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmissionStatus('Submission successful!');
        setFormData({ under_18: '', sex_at_birth: '' }); // Clear form
      } else {
        const errorData = await response.json();
        setSubmissionStatus(`Submission failed: ${errorData.error || response.statusText}`);
      }
    } catch (error: any) {
      setSubmissionStatus(`Submission failed: ${error.message}`);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h1>Caliber Nutrition Onboarding</h1>
      <form onSubmit={handleSubmit}>
        {/* Core Demographics and Lifestyle Block */}
        <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
          <h2>About You</h2>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="age" style={{ display: 'block', marginBottom: '5px' }}>Age:</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age || ''}
              onChange={handleChange}
              required
              min="1"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="height_cm" style={{ display: 'block', marginBottom: '5px' }}>Height (cm):</label>
            <input
              type="number"
              id="height_cm"
              name="height_cm"
              value={formData.height_cm || ''}
              onChange={handleChange}
              required
              min="50"
              max="300"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="weight_kg" style={{ display: 'block', marginBottom: '5px' }}>Weight (kg):</label>
            <input
              type="number"
              id="weight_kg"
              name="weight_kg"
              value={formData.weight_kg || ''}
              onChange={handleChange}
              required
              min="10"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="bodyfat_percent" style={{ display: 'block', marginBottom: '5px' }}>Bodyfat Percentage (optional):</label>
            <input
              type="number"
              id="bodyfat_percent"
              name="bodyfat_percent"
              value={formData.bodyfat_percent || ''}
              onChange={handleChange}
              min="1"
              max="60"
              step="0.1"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="country_code" style={{ display: 'block', marginBottom: '5px' }}>Country:</label>
            <input
              type="text"
              id="country_code"
              name="country_code"
              value={formData.country_code || ''}
              onChange={handleChange}
              required
              maxLength="2"
              placeholder="e.g., US, CA, GB"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <h3 style={{ marginTop: '25px', marginBottom: '15px' }}>Your Goals</h3>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="goal_type" style={{ display: 'block', marginBottom: '5px' }}>Primary Goal:</label>
            <select
              id="goal_type"
              name="goal_type"
              value={formData.goal_type || ''}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select...</option>
              <option value="Cut">Cut (lose fat)</option>
              <option value="Bulk">Bulk (gain muscle)</option>
              <option value="Maintain">Maintain (current weight/composition)</option>
              <option value="Clinical">Clinical (specific health outcome)</option>
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="goal_timeline" style={{ display: 'block', marginBottom: '5px' }}>Goal Timeline (months):</label>
            <input
              type="number"
              id="goal_timeline"
              name="goal_timeline"
              value={formData.goal_timeline || ''}
              onChange={handleChange}
              min="1"
              max="24"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="goal_aggressiveness" style={{ display: 'block', marginBottom: '5px' }}>Goal Aggressiveness:</label>
            <select
              id="goal_aggressiveness"
              name="goal_aggressiveness"
              value={formData.goal_aggressiveness || ''}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select...</option>
              <option value="Low">Low (slow & steady)</option>
              <option value="Moderate">Moderate</option>
              <option value="High">High (aggressive)</option>
            </select>
          </div>

          <h3 style={{ marginTop: '25px', marginBottom: '15px' }}>Activity & Lifestyle</h3>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="training_split" style={{ display: 'block', marginBottom: '5px' }}>Typical Training Split (e.g., PPL, Full Body):</label>
            <input
              type="text"
              id="training_split"
              name="training_split"
              value={formData.training_split || ''}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="exercise_days_per_week" style={{ display: 'block', marginBottom: '5px' }}>Exercise Days per Week:</label>
            <input
              type="number"
              id="exercise_days_per_week"
              name="exercise_days_per_week"
              value={formData.exercise_days_per_week || ''}
              onChange={handleChange}
              min="0"
              max="7"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="sleep_avg_hours" style={{ display: 'block', marginBottom: '5px' }}>Average Sleep (hours/night):</label>
            <input
              type="number"
              id="sleep_avg_hours"
              name="sleep_avg_hours"
              value={formData.sleep_avg_hours || ''}
              onChange={handleChange}
              min="0"
              max="14"
              step="0.5"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="stress_level" style={{ display: 'block', marginBottom: '5px' }}>Current Stress Level:</label>
            <select
              id="stress_level"
              name="stress_level"
              value={formData.stress_level || ''}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select...</option>
              <option value="Low">Low</option>
              <option value="Moderate">Moderate</option>
              <option value="High">High</option>
              <option value="Very High">Very High</option>
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="alcohol_frequency" style={{ display: 'block', marginBottom: '5px' }}>Alcohol Consumption:</label>
            <select
              id="alcohol_frequency"
              name="alcohol_frequency"
              value={formData.alcohol_frequency || ''}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select...</option>
              <option value="Never">Never</option>
              <option value="Rarely">Rarely (few times a year)</option>
              <option value="Occasionally">Occasionally (1-2 times a month)</option>
              <option value="Weekly">Weekly (1-3 times a week)</option>
              <option value="Daily">Daily (4+ times a week)</option>
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="caffeine_intake" style={{ display: 'block', marginBottom: '5px' }}>Caffeine Intake:</label>
            <select
              id="caffeine_intake"
              name="caffeine_intake"
              value={formData.caffeine_intake || ''}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select...</option>
              <option value="None">None</option>
              <option value="Low">Low (1 cup coffee/tea)</option>
              <option value="Moderate">Moderate (2-3 cups coffee/tea)</option>
              <option value="High">High (4+ cups coffee/tea)</option>
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="digestion_issues" style={{ display: 'block', marginBottom: '5px' }}>Do you experience frequent digestion issues?</label>
            <select
              id="digestion_issues"
              name="digestion_issues"
              value={formData.digestion_issues || ''}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select...</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="under_18" style={{ display: 'block', marginBottom: '5px' }}>Are you under 18?</label>
          <select
            id="under_18"
            name="under_18"
            value={formData.under_18}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="sex_at_birth" style={{ display: 'block', marginBottom: '5px' }}>Sex assigned at birth:</label>
          <select
            id="sex_at_birth"
            name="sex_at_birth"
            value={formData.sex_at_birth}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select...</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Intersex">Intersex</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>

        {/* Conditional rendering for guardian block */}
        {formData.under_18 === 'Yes' && (
          <div style={{ border: '1px dashed #999', padding: '15px', marginBottom: '15px', borderRadius: '4px' }}>
            <h3>Guardian Information</h3>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="guardian_name" style={{ display: 'block', marginBottom: '5px' }}>Guardian's Name:</label>
              <input
                type="text"
                id="guardian_name"
                name="guardian_name"
                value={formData.guardian_name || ''}
                onChange={handleChange}
                required={formData.under_18 === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="guardian_email" style={{ display: 'block', marginBottom: '5px' }}>Guardian's Email:</label>
              <input
                type="email"
                id="guardian_email"
                name="guardian_email"
                value={formData.guardian_email || ''}
                onChange={handleChange}
                required={formData.under_18 === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                id="guardian_consent"
                name="guardian_consent"
                checked={!!formData.guardian_consent}
                onChange={(e) => handleChange({ ...e, target: { ...e.target, value: e.target.checked ? 'Yes' : 'No' } })}
                required={formData.under_18 === 'Yes'}
                style={{ marginRight: '10px' }}
              />
              <label htmlFor="guardian_consent">I am the legal guardian and consent to this application.</label>
            </div>
          </div>
        )}

        {/* Conditional rendering for pregnancy block */}
        {formData.sex_at_birth === 'Female' && (
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="pregnant" style={{ display: 'block', marginBottom: '5px' }}>Are you currently pregnant?</label>
            <select
              id="pregnant"
              name="pregnant"
              value={formData.pregnant || ''}
              onChange={handleChange}
              required={formData.sex_at_birth === 'Female'}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select...</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        )}

        {/* Pregnancy details based on 'pregnant' status */}
        {formData.pregnant === 'Yes' && (
          <div style={{ border: '1px dashed #999', padding: '15px', marginBottom: '15px', borderRadius: '4px' }}>
            <h3>Pregnancy Details</h3>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="trimester" style={{ display: 'block', marginBottom: '5px' }}>Current Trimester:</label>
              <select
                id="trimester"
                name="trimester"
                value={formData.trimester || ''}
                onChange={handleChange}
                required={formData.pregnant === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select...</option>
                <option value="First">First</option>
                <option value="Second">Second</option>
                <option value="Third">Third</option>
              </select>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="due_date" style={{ display: 'block', marginBottom: '5px' }}>Due Date:</label>
              <input
                type="date"
                id="due_date"
                name="due_date"
                value={formData.due_date || ''}
                onChange={handleChange}
                required={formData.pregnant === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
          </div>
        )}

        {/* Breastfeeding questions - if not pregnant, or prefers not to say about pregnancy */}
        {formData.sex_at_birth === 'Female' && formData.pregnant !== 'Yes' && (
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="breastfeeding" style={{ display: 'block', marginBottom: '5px' }}>Are you currently breastfeeding?</label>
            <select
              id="breastfeeding"
              name="breastfeeding"
              value={formData.breastfeeding || ''}
              onChange={handleChange}
              required={formData.sex_at_birth === 'Female' && formData.pregnant !== 'Yes'}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              <option value="">Select...</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        )}

        {formData.breastfeeding === 'Yes' && (
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="months_postpartum" style={{ display: 'block', marginBottom: '5px' }}>Months postpartum:</label>
            <input
              type="number"
              id="months_postpartum"
              name="months_postpartum"
              value={formData.months_postpartum || ''}
              onChange={handleChange}
              min="0"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
        )}

        {/* Conditional rendering for allergies block */}
        <div style={{ marginBottom: '15px', marginTop: '30px' }}>
          <label htmlFor="has_allergies" style={{ display: 'block', marginBottom: '5px' }}>Do you have any known allergies?</label>
          <select
            id="has_allergies"
            name="has_allergies"
            value={formData.has_allergies || ''}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {formData.has_allergies === 'Yes' && (
          <div style={{ border: '1px dashed #999', padding: '15px', marginBottom: '15px', borderRadius: '4px' }}>
            <h3>Allergy Details</h3>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="allergies" style={{ display: 'block', marginBottom: '5px' }}>Please list your allergies (comma-separated):</label>
              <input
                type="text"
                id="allergies"
                name="allergies"
                value={formData.allergies || ''}
                onChange={handleChange}
                required={formData.has_allergies === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="allergy_severity" style={{ display: 'block', marginBottom: '5px' }}>Severity of allergies:</label>
              <select
                id="allergy_severity"
                name="allergy_severity"
                value={formData.allergy_severity || ''}
                onChange={handleChange}
                required={formData.has_allergies === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select...</option>
                <option value="Mild">Mild</option>
                <option value="Moderate">Moderate</option>
                <option value="Severe">Severe (e.g., anaphylaxis)</option>
              </select>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="cross_contam" style={{ display: 'block', marginBottom: '5px' }}>Concerned about cross-contamination?</label>
              <select
                id="cross_contam"
                name="cross_contam"
                value={formData.cross_contam || ''}
                onChange={handleChange}
                required={formData.has_allergies === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select...</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>
          </div>
        )}

        {/* Conditional rendering for health conditions block */}
        <div style={{ marginBottom: '15px', marginTop: '30px' }}>
          <label htmlFor="has_conditions" style={{ display: 'block', marginBottom: '5px' }}>Do you have any existing health conditions?</label>
          <select
            id="has_conditions"
            name="has_conditions"
            value={formData.has_conditions || ''}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {formData.has_conditions === 'Yes' && (
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="conditions" style={{ display: 'block', marginBottom: '5px' }}>Please list your conditions (comma-separated):</label>
            <input
              type="text"
              id="conditions"
              name="conditions"
              value={formData.conditions || ''}
              onChange={handleChange}
              required={formData.has_conditions === 'Yes'}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
          </div>
        )}

        {/* Conditional rendering for medications block */}
        <div style={{ marginBottom: '15px', marginTop: '30px' }}>
          <label htmlFor="takes_meds" style={{ display: 'block', marginBottom: '5px' }}>Are you currently taking any medications?</label>
          <select
            id="takes_meds"
            name="takes_meds"
            value={formData.takes_meds || ''}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>

        {formData.takes_meds === 'Yes' && (
          <div style={{ border: '1px dashed #999', padding: '15px', marginBottom: '15px', borderRadius: '4px' }}>
            <h3>Medication Details</h3>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="meds_list" style={{ display: 'block', marginBottom: '5px' }}>Please list your medications (comma-separated):</label>
              <input
                type="text"
                id="meds_list"
                name="meds_list"
                value={formData.meds_list || ''}
                onChange={handleChange}
                required={formData.takes_meds === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="blood_thinners" style={{ display: 'block', marginBottom: '5px' }}>Are you taking blood thinners?</label>
              <select
                id="blood_thinners"
                name="blood_thinners"
                value={formData.blood_thinners || ''}
                onChange={handleChange}
                required={formData.takes_meds === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select...</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>
          </div>
        )}

        {/* Conditional rendering for bloodwork block */}
        <div style={{ marginBottom: '15px', marginTop: '30px' }}>
          <label htmlFor="recent_bloodwork" style={{ display: 'block', marginBottom: '5px' }}>Have you had recent bloodwork (within last 6 months)?</label>
          <select
            id="recent_bloodwork"
            name="recent_bloodwork"
            value={formData.recent_bloodwork || ''}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {formData.recent_bloodwork === 'Yes' && (
          <div style={{ border: '1px dashed #999', padding: '15px', marginBottom: '15px', borderRadius: '4px' }}>
            <h3>Bloodwork Details</h3>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="bloodwork_date" style={{ display: 'block', marginBottom: '5px' }}>Date of recent bloodwork:</label>
              <input
                type="date"
                id="bloodwork_date"
                name="bloodwork_date"
                value={formData.bloodwork_date || ''}
                onChange={handleChange}
                required={formData.recent_bloodwork === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="labs_upload_method" style={{ display: 'block', marginBottom: '5px' }}>How would you like to share your labs?</label>
              <select
                id="labs_upload_method"
                name="labs_upload_method"
                value={formData.labs_upload_method || ''}
                onChange={handleChange}
                required={formData.recent_bloodwork === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select...</option>
                <option value="paste">Paste text</option>
                <option value="share_link">Share a link</option>
              </select>
            </div>

            {formData.labs_upload_method === 'paste' && (
              <div style={{ marginBottom: '15px' }}>
                <label htmlFor="labs_paste" style={{ display: 'block', marginBottom: '5px' }}>Paste your lab results here:</label>
                <textarea
                  id="labs_paste"
                  name="labs_paste"
                  value={formData.labs_paste || ''}
                  onChange={handleChange}
                  required
                  rows={6}
                  style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                ></textarea>
              </div>
            )}

            {formData.labs_upload_method === 'share_link' && (
              <div style={{ marginBottom: '15px' }}>
                <label htmlFor="labs_share_link" style={{ display: 'block', marginBottom: '5px' }}>Share link to your lab results:</label>
                <input
                  type="url"
                  id="labs_share_link"
                  name="labs_share_link"
                  value={formData.labs_share_link || ''}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
            )}
          </div>
          </div>
        )}

        {/* Conditional rendering for ordering block */}
        <div style={{ marginBottom: '15px', marginTop: '30px' }}>
          <label htmlFor="ordering_interest" style={{ display: 'block', marginBottom: '5px' }}>Are you interested in ordering meals or groceries?</label>
          <select
            id="ordering_interest"
            name="ordering_interest"
            value={formData.ordering_interest || ''}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="Maybe later">Maybe later</option>
            <option value="No">No</option>
          </select>
        </div>

        {formData.ordering_interest === 'Yes' && (
          <div style={{ border: '1px dashed #999', padding: '15px', marginBottom: '15px', borderRadius: '4px' }}>
            <h3>Ordering Preferences</h3>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="ordering_services" style={{ display: 'block', marginBottom: '5px' }}>Preferred ordering services (comma-separated):</label>
              <input
                type="text"
                id="ordering_services"
                name="ordering_services"
                value={formData.ordering_services || ''}
                onChange={handleChange}
                required={formData.ordering_interest === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="delivery_zip" style={{ display: 'block', marginBottom: '5px' }}>Delivery Zip Code:</label>
              <input
                type="text"
                id="delivery_zip"
                name="delivery_zip"
                value={formData.delivery_zip || ''}
                onChange={handleChange}
                required={formData.ordering_interest === 'Yes'}
                pattern="^\d{5}(-\d{4})?$" // Basic US zip code pattern
                title="Enter a 5-digit US zip code or 5+4 format"
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="preferred_stores" style={{ display: 'block', marginBottom: '5px' }}>Preferred grocery stores/restaurants (comma-separated):</label>
              <input
                type="text"
                id="preferred_stores"
                name="preferred_stores"
                value={formData.preferred_stores || ''}
                onChange={handleChange}
                required={formData.ordering_interest === 'Yes'}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
          </div>
        )}

        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Submit
        </button>

        {submissionStatus && <p style={{ marginTop: '15px', color: submissionStatus.includes('failed') ? 'red' : 'green' }}>{submissionStatus}</p>}
      </form>
    </div>
  );
}