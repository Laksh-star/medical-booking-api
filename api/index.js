export default function handler(req, res) {
  res.status(200).json({
    message: '🏥 Medical Booking API is running!',
    version: '1.0.0',
    endpoints: {
      checkAvailability: 'POST /api/check-availability',
      createAppointment: 'POST /api/create-appointment'
    }
  });
}
