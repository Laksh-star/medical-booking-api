export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    patient_name,
    patient_dob,
    doctor_id,
    appointment_datetime,
    visit_reason,
    phone_number
  } = req.body || {};

  if (!patient_name || !patient_dob || !doctor_id || !appointment_datetime) {
    return res.status(400).json({
      success: false,
      confirmation_number: null,
      error_message: 'Missing required fields'
    });
  }

  const confirmationNumber = `HC-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  return res.status(200).json({
    success: true,
    confirmation_number: confirmationNumber,
    appointment_id: `appt_${Date.now()}`,
    error_message: null
  });
}
