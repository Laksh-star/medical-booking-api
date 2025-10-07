export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { doctor_name, appointment_type, preferred_date, patient_name } = req.body;

  res.status(200).json({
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
