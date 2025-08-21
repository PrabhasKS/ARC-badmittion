import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Container, Box, Typography } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import CourtBookingSystem from './components/CourtBookingSystem';

function App() {
  return (
    <Router>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Container>
          <Box sx={{ my: 4 }}>
            <Typography variant="h3" component="h1" gutterBottom textAlign="center">
              Badminton Court Booking System
            </Typography>
            <CourtBookingSystem />
          </Box>
        </Container>
      </LocalizationProvider>
    </Router>
  );
}

export default App;
