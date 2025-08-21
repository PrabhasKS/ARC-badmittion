import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import axios from 'axios';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookingHistory();
  }, []);

  const fetchBookingHistory = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/bookings/history');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching booking history:', error);
    }
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  return (
    <Box sx={{ width: '100%', overflowX: 'auto' }}>
      <Typography variant="h5" gutterBottom>
        Booking History
      </Typography>
      <TableContainer>
        <Table sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>Booking ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>Customer Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>Court No.</TableCell>
              <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>Start Time</TableCell>
              <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>End Time</TableCell>
              <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>Payment</TableCell>
              <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>Amount</TableCell>
              <TableCell sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>Booking Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.booking_id} hover>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{booking.booking_id}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{booking.customer_name}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{booking.court_number}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatTime(booking.start_time)}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatTime(booking.end_time)}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textTransform: 'capitalize' }}>{booking.payment_mode}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatAmount(booking.amount)}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatTime(booking.booking_date)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default BookingHistory;
