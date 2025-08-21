import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  TextField,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import axios from 'axios';

const CourtAvailability = ({ selectedDate, setSelectedDate, setSelectedCourt, setSelectedTimeSlot }) => {
  const [courts, setCourts] = useState([]);
  const [selectedTime, setSelectedTime] = useState('12:00');

  useEffect(() => {
    fetchAvailability();
  }, [selectedDate, selectedTime]);

  const fetchAvailability = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/courts/availability', {
        params: { 
          date: selectedDate.toISOString(),
          time: selectedTime
        }
      });
      setCourts(response.data);
    } catch (error) {
      console.error('Error fetching courts:', error);
    }
  };

  const isCourtBooked = (courtNumber) => {
    const court = courts.find(c => c.court_number === courtNumber);
    return court && court.start_time;
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Court Availability
      </Typography>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label="Select Date"
          value={selectedDate}
          onChange={(newValue) => setSelectedDate(newValue)}
          renderInput={(params) => <TextField {...params} fullWidth margin="normal" />}
          minDate={new Date()}
        />
      </LocalizationProvider>
      <TextField
        label="Select Time"
        type="time"
        value={selectedTime}
        onChange={(e) => setSelectedTime(e.target.value)}
        fullWidth
        margin="normal"
        InputLabelProps={{
          shrink: true,
        }}
      />
      <Box sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          {[1, 2, 3, 4, 5, 6].map((courtNumber) => (
            <Grid item xs={4} key={courtNumber}>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  height: 100,
                  backgroundColor: isCourtBooked(courtNumber) ? 'error.main' : 'success.main',
                }}
                onClick={() => {
                  if (!isCourtBooked(courtNumber)) {
                    setSelectedCourt(courtNumber);
                  }
                }}
              >
                Court {courtNumber}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default CourtAvailability;
