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

  // Get body from request
  const { doctor_name, appointment_type, preferred_date, patient_name } = req.body || {};

  // Validate required fields
  if (!appointment_type || !preferred_date || !patient_name) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields'
    });
  }

  // Return success response
  return res.status(200).json({
    success: true,
    available_slot: {
      doctor_name: doctor_name || 'Dr. Sarah Johnson',
      doctor_id: 'doc_001',
      datetime: '2025-10-07T10:00:00Z',
      duration_minutes: 30,
      appointment_type: appointment_type
    },
    alternative_slots: [],
    alternative_doctors: []
  });
}
