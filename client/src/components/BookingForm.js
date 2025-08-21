import React, { useState } from 'react';
import {
  TextField,
  Button,
  Alert,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
} from '@mui/material';

const BookingForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    courtNo: '',
    startTime: '',
    endTime: '',
    paymentMode: 'cash',
    amount: 0,
  });

  const [error, setError] = useState('');
  const ratePerHour = 300; // Rate in rupees per hour

  const calculateAmount = (start, end) => {
    if (!start || !end) return 0;
    const startTime = new Date(`2000/01/01 ${start}`);
    const endTime = new Date(`2000/01/01 ${end}`);
    const diffHours = (endTime - startTime) / (1000 * 60 * 60);
    return Math.ceil(diffHours * ratePerHour);
  };

  const handleTimeChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const newData = { ...prev, [name]: value };
      if (newData.startTime && newData.endTime) {
        newData.amount = calculateAmount(newData.startTime, newData.endTime);
      }
      return newData;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.startTime || !formData.endTime) {
      setError('Please select both start and end time');
      return;
    }

    const startTime = new Date(`2000/01/01 ${formData.startTime}`);
    const endTime = new Date(`2000/01/01 ${formData.endTime}`);

    if (endTime <= startTime) {
      setError('End time must be after start time');
      return;
    }

    onSubmit(formData);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
      <Typography variant="h5" component="h3" gutterBottom>
        Book a Court
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label="Name"
        fullWidth
        required
        margin="normal"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />

      <TextField
        label="Phone"
        fullWidth
        required
        margin="normal"
        type="tel"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />

      <TextField
        label="Email (Optional)"
        fullWidth
        margin="normal"
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />

      <FormControl fullWidth required margin="normal">
        <InputLabel>Court Number</InputLabel>
        <Select
          value={formData.courtNo}
          onChange={(e) => setFormData({ ...formData, courtNo: e.target.value })}
          label="Court Number"
        >
          <MenuItem value="">
            <em>Select Court</em>
          </MenuItem>
          <MenuItem value="1">Court 1</MenuItem>
          <MenuItem value="2">Court 2</MenuItem>
          <MenuItem value="3">Court 3</MenuItem>
          <MenuItem value="4">Court 4</MenuItem>
          <MenuItem value="5">Court 5</MenuItem>
          <MenuItem value="6">Court 6</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="Start Time"
        fullWidth
        required
        margin="normal"
        type="time"
        name="startTime"
        value={formData.startTime}
        onChange={handleTimeChange}
        InputLabelProps={{
          shrink: true,
        }}
        inputProps={{
          step: 300, // 5 min
        }}
      />

      <TextField
        label="End Time"
        fullWidth
        required
        margin="normal"
        type="time"
        name="endTime"
        value={formData.endTime}
        onChange={handleTimeChange}
        InputLabelProps={{
          shrink: true,
        }}
        inputProps={{
          step: 300, // 5 min
        }}
      />

      <FormControl fullWidth required margin="normal">
        <InputLabel>Payment Mode</InputLabel>
        <Select
          value={formData.paymentMode}
          onChange={(e) =>
            setFormData({ ...formData, paymentMode: e.target.value })
          }
          label="Payment Mode"
        >
          <MenuItem value="cash">Cash</MenuItem>
          <MenuItem value="online">Online</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="Amount (₹)"
        fullWidth
        margin="normal"
        type="number"
        value={formData.amount}
        InputProps={{
          readOnly: true,
        }}
      />

      <Button variant="contained" type="submit" sx={{ mt: 2 }}>
        Book Court
      </Button>
    </Box>
  );
};

export default BookingForm;
