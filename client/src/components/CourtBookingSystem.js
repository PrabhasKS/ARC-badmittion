import React, { useState } from 'react';
import { Grid, Paper, Container, Alert } from '@mui/material';
import axios from 'axios';
import CourtAvailability from './CourtAvailability';
import BookingForm from './BookingForm';
import BookingHistory from './BookingHistory';
import Analytics from './Analytics';

const CourtBookingSystem = () => {
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleBookingSubmit = async (formData) => {
    try {
      const bookingData = {
        customer_name: formData.name,
        phone_number: formData.phone,
        email: formData.email,
        court_id: formData.courtNo, // Corrected this line
        start_time: `${selectedDate.toISOString().split('T')[0]} ${formData.startTime}`,
        end_time: `${selectedDate.toISOString().split('T')[0]} ${formData.endTime}`,
        payment_mode: formData.paymentMode,
        amount: formData.amount,
      };

      const response = await axios.post('http://localhost:5000/api/bookings', bookingData);
      setSuccessMessage(response.data.message);
      setErrorMessage('');
      // Optionally, refresh booking history or availability
    } catch (error) {
      setErrorMessage(error.response?.data?.error || 'Error creating booking');
      setSuccessMessage('');
    }
  };

  return (
    <Container maxWidth="lg">
      {successMessage && <Alert severity="success" onClose={() => setSuccessMessage('')}>{successMessage}</Alert>}
      {errorMessage && <Alert severity="error" onClose={() => setErrorMessage('')}>{errorMessage}</Alert>}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 2, mb: 3, minHeight: '500px' }}>
            <CourtAvailability
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              setSelectedCourt={setSelectedCourt}
              setSelectedTimeSlot={setSelectedTimeSlot}
            />
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 2, mb: 3, minHeight: '500px' }}>
            <BookingForm
              selectedCourt={selectedCourt}
              selectedDate={selectedDate}
              selectedTimeSlot={selectedTimeSlot}
              onSubmit={handleBookingSubmit}
            />
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 2, mb: 3, overflowX: 'auto' }}>
            <BookingHistory />
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 2 }}>
            <Analytics />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CourtBookingSystem;
