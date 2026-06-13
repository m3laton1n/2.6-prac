import React from 'react';
import { Card, CardContent, Box, Typography } from '@mui/material';

interface MovieCardProps {
  src: string;
  title: string;
  description: string;
}

function MovieCard({ src, title, description }: MovieCardProps) {
  return (
    <Card
      sx={{
        border: '1px solid #cccccc',
        borderRadius: 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        component="img"
        src={src}
        alt={title}
        sx={{
          width: '100%',
          height: 180,
          objectFit: 'cover',
          bgcolor: '#ffe0b3',
        }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default MovieCard;