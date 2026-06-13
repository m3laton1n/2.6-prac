import React from 'react';
import { Box, Typography } from '@mui/material';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#f0f0f0',
        py: 2.5,
        px: 2,
        textAlign: 'center',
        mt: 5,
      }}
    >
      <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '14px' }}>
        2025 | Группа: Б9123-09.03.04(3) | Разработчик: Коряковцев М. В.
      </Typography>
    </Box>
  );
}

export default Footer;