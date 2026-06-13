import React from 'react';
import { Box, Grid } from '@mui/material';
import { heroImages } from '../data';

const zoomBoxSx = {
  overflow: 'hidden',
  borderRadius: 0,
  height: { xs: 200, md: 200 },
  '&:hover img': { transform: 'scale(1.05)' },
};

const imgSx = {
  width: '100%',
  height: '100%',
  objectFit: 'cover' as const,
  transition: 'transform 0.3s ease',
  display: 'block',
};

function HeroSection() {
  return (
    <Box sx={{ px: { xs: 2, md: 2.5 }, mt: 2 }}>
      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        <Grid size={{ xs: 12, md: 4.8 }}>
          <Box sx={zoomBoxSx}>
            <Box component="img" src={heroImages[0].src} alt={heroImages[0].alt} sx={imgSx} />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 7.2 }}>
          <Box sx={zoomBoxSx}>
            <Box component="img" src={heroImages[1].src} alt={heroImages[1].alt} sx={imgSx} />
          </Box>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 7.2 }}>
          <Box sx={zoomBoxSx}>
            <Box component="img" src={heroImages[2].src} alt={heroImages[2].alt} sx={imgSx} />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 4.8 }}>
          <Box sx={zoomBoxSx}>
            <Box component="img" src={heroImages[3].src} alt={heroImages[3].alt} sx={imgSx} />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default HeroSection;