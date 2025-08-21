import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import ConstructionIcon from '@mui/icons-material/Construction';

const Analytics = () => {
  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <ConstructionIcon sx={{ fontSize: 60, color: 'text.secondary' }} />
      <Typography variant="h5" color="text.secondary" sx={{ mt: 2 }}>
        Analytics Section Under Construction
      </Typography>
    </Box>
  );
};

export default Analytics;
