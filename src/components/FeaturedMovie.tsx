import React from 'react';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import { featuredMovie } from '../data';

function FeaturedMovie() {
  return (
    <Card
      sx={{
        bgcolor: '#cccccc',
        borderRadius: 2,
        height: '100%',
        p: 2,
      }}
    >
      <CardContent>
        <Box
          sx={{
            bgcolor: '#ffffff',
            borderRadius: 3,
            p: 2,
            mb: 2,
            textAlign: 'center',
          }}
        >
          <Box
            component="img"
            src={featuredMovie.src}
            alt={featuredMovie.title}
            sx={{
              width: '100%',
              height: { xs: 200, md: 250 },
              objectFit: 'cover',
              borderRadius: 2,
            }}
          />
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 'bold', textAlign: 'center', mb: 2 }}>
          {featuredMovie.title}
        </Typography>
        <Typography variant="body2" sx={{ textAlign: 'justify', lineHeight: 1.6, mb: 2 }}>
          {featuredMovie.description}
        </Typography>
        <Button
          variant="contained"
          sx={{
            bgcolor: '#337ab7',
            '&:hover': { bgcolor: '#286090' },
            borderRadius: 1,
          }}
        >
          Подробнее »
        </Button>
      </CardContent>
    </Card>
  );
}

export default FeaturedMovie;