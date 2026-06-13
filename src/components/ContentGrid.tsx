import React from 'react';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import { topMovies, featuredMovie, bottomMovies } from '../data';

function ContentGrid() {
  return (
    <Box sx={{ px: { xs: 2, md: 2.5 }, mt: 4 }}>
      
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr 1fr 1fr' },
          gap: 0,
          mb: 2.5,
        }}
      >
        <Box sx={{ gridColumn: { md: '1 / 2' } }}>
          <Card
            sx={{
              border: '1px solid #cccccc',
              borderRadius: 0,
              boxShadow: 'none',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="img"
              src={topMovies[0].src}
              alt={topMovies[0].title}
              sx={{
                width: '100%',
                height: 150,
                objectFit: 'cover',
              }}
            />
            <CardContent sx={{ flexGrow: 1, p: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, fontSize: '18px' }}>
                {topMovies[0].title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: '14px' }}>
                {topMovies[0].description}
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' }, gridColumn: { md: '2 / 3' } }} />

        <Box sx={{ gridColumn: { md: '3 / 4' } }}>
          <Card
            sx={{
              border: '1px solid #cccccc',
              borderRadius: 0,
              boxShadow: 'none',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="img"
              src={topMovies[1].src}
              alt={topMovies[1].title}
              sx={{
                width: '100%',
                height: 150,
                objectFit: 'cover',
              }}
            />
            <CardContent sx={{ flexGrow: 1, p: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, fontSize: '18px' }}>
                {topMovies[1].title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: '14px' }}>
                {topMovies[1].description}
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' }, gridColumn: { md: '4 / 5' } }} />

        <Box sx={{ gridColumn: { md: '5 / 6' } }}>
          <Card
            sx={{
              border: '1px solid #cccccc',
              borderRadius: 0,
              boxShadow: 'none',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="img"
              src={topMovies[2].src}
              alt={topMovies[2].title}
              sx={{
                width: '100%',
                height: 150,
                objectFit: 'cover',
              }}
            />
            <CardContent sx={{ flexGrow: 1, p: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, fontSize: '18px' }}>
                {topMovies[2].title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: '14px' }}>
                {topMovies[2].description}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 3fr 1fr' },
          mb: 2.5,
        }}
      >
        <Box sx={{ display: { xs: 'none', md: 'block' } }} />
        
        <Box>
          <Card
            sx={{
              bgcolor: '#cccccc',
              borderRadius: '10px',
              boxShadow: 'none',
              p: { xs: 2, md: 3 },
            }}
          >
            <CardContent sx={{ p: 0 }}>
              <Box
                sx={{
                  bgcolor: '#ffffff',
                  borderRadius: '20px',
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
                    borderRadius: '20px',
                  }}
                />
              </Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 'bold',
                  textAlign: 'center',
                  mb: 2,
                  fontSize: { xs: '18px', md: '20px' },
                }}
              >
                {featuredMovie.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textAlign: 'justify',
                  lineHeight: 1.6,
                  mb: 2,
                  fontSize: '14px',
                }}
              >
                {featuredMovie.description}
              </Typography>
              <Button
                variant="contained"
                disableElevation
                sx={{
                  bgcolor: '#337ab7',
                  borderRadius: '5px',
                  textTransform: 'none',
                  px: 2,
                  py: 1,
                  '&:hover': { bgcolor: '#286090' },
                }}
              >
                Подробнее »
              </Button>
            </CardContent>
          </Card>
        </Box>
        
        <Box sx={{ display: { xs: 'none', md: 'block' } }} />
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr 1fr 1fr' },
          gap: 0,
        }}
      >
        <Box sx={{ gridColumn: { md: '1 / 2' } }}>
          <Card
            sx={{
              border: '1px solid #cccccc',
              borderRadius: 0,
              boxShadow: 'none',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="img"
              src={bottomMovies[0].src}
              alt={bottomMovies[0].title}
              sx={{
                width: '100%',
                height: 150,
                objectFit: 'cover',
              }}
            />
            <CardContent sx={{ flexGrow: 1, p: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, fontSize: '18px' }}>
                {bottomMovies[0].title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: '14px' }}>
                {bottomMovies[0].description}
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' }, gridColumn: { md: '2 / 3' } }} />

        <Box sx={{ gridColumn: { md: '3 / 4' } }}>
          <Card
            sx={{
              border: '1px solid #cccccc',
              borderRadius: 0,
              boxShadow: 'none',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="img"
              src={bottomMovies[1].src}
              alt={bottomMovies[1].title}
              sx={{
                width: '100%',
                height: 150,
                objectFit: 'cover',
              }}
            />
            <CardContent sx={{ flexGrow: 1, p: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, fontSize: '18px' }}>
                {bottomMovies[1].title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: '14px' }}>
                {bottomMovies[1].description}
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' }, gridColumn: { md: '4 / 5' } }} />

        <Box sx={{ gridColumn: { md: '5 / 6' } }}>
          <Card
            sx={{
              border: '1px solid #cccccc',
              borderRadius: 0,
              boxShadow: 'none',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="img"
              src={bottomMovies[2].src}
              alt={bottomMovies[2].title}
              sx={{
                width: '100%',
                height: 150,
                objectFit: 'cover',
              }}
            />
            <CardContent sx={{ flexGrow: 1, p: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, fontSize: '18px' }}>
                {bottomMovies[2].title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: '14px' }}>
                {bottomMovies[2].description}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}

export default ContentGrid;