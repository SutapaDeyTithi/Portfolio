import React, { useState } from 'react';
import { Box, Typography, Container, Grid, Link, Dialog, IconButton, useTheme } from '@mui/material';
import SectionTitle from './SectionTitle';
import CloseIcon from '@mui/icons-material/Close';

const PersonRow = ({ person, type }) => (
  <Box
    sx={{
      py: 0.6,
      borderBottom: '1px solid',
      borderColor: 'divider',
      transition: 'all 0.2s ease',
      '&:hover': {
        borderColor: type === 'mentor' ? 'secondary.main' : 'primary.main',
        pl: 0.75,
      },
    }}
  >
    <Typography sx={{ fontSize: '0.95rem', color: 'text.primary', lineHeight: 1.4 }}>
      {person.link ? (
        <Link
          href={person.link}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          sx={{ color: 'text.primary', '&:hover': { color: 'secondary.main' } }}
        >
          {person.name}
        </Link>
      ) : (
        person.name
      )}
    </Typography>
    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>
      {person.role}
    </Typography>
  </Box>
);

const Mentorship = ({ mentors, mentees, gallery }) => {
  const theme = useTheme();
  const [selectedImage, setSelectedImage] = useState(null);
  const [hovered, setHovered] = useState(null);

  if ((!mentors || mentors.length === 0) && (!mentees || mentees.length === 0)) return null;

  return (
    <Box id="mentorship" sx={{ py: { xs: 4, md: 6 }, backgroundColor: 'background.default' }}>
      <Container maxWidth="md">
        <SectionTitle>Mentoring</SectionTitle>

        {/* Mentors + Mentees */}
        <Grid container spacing={4} sx={{ mb: gallery && gallery.length ? 4 : 0 }}>
          {mentors && mentors.length > 0 && (
            <Grid item xs={12} md={6}>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.8125rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  display: 'block',
                  mb: 1,
                }}
              >
                Mentors
              </Typography>
              {mentors.map((mentor, i) => (
                <PersonRow key={i} person={mentor} type="mentor" />
              ))}
            </Grid>
          )}

          {mentees && mentees.length > 0 && (
            <Grid item xs={12} md={6}>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.8125rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  display: 'block',
                  mb: 1,
                }}
              >
                Students Mentored
              </Typography>
              {mentees.map((mentee, i) => (
                <PersonRow key={i} person={mentee} type="mentee" />
              ))}
            </Grid>
          )}
        </Grid>

        {/* Gallery postcards — no heading */}
        {gallery && gallery.length > 0 && (
          <>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                gap: 2,
                py: 1,
              }}
            >
              {gallery.map((item, index) => {
                const isHovered = hovered === index;
                return (
                  <Box
                    key={index}
                    onClick={() => setSelectedImage(item)}
                    onMouseEnter={() => setHovered(index)}
                    onMouseLeave={() => setHovered(null)}
                    sx={{
                      cursor: 'pointer',
                      transform: isHovered ? 'translateY(-3px)' : 'none',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                      boxShadow: isHovered ? '0 6px 16px rgba(0,0,0,0.18)' : '0 1px 4px rgba(0,0,0,0.1)',
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: theme.palette.mode === 'light' ? '#fafaf8' : '#e8e4de',
                        p: '6px 6px 20px 6px',
                        borderRadius: '2px',
                      }}
                    >
                      <Box
                        component="img"
                        src={item.image}
                        alt={item.caption}
                        loading="lazy"
                        sx={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }}
                      />
                      {item.caption && (
                        <Typography
                          sx={{
                            mt: 0.6,
                            fontSize: '0.72rem',
                            color: '#666',
                            textAlign: 'center',
                            lineHeight: 1.3,
                            px: 0.5,
                          }}
                        >
                          {item.caption}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                );
              })}
            </Box>

            {/* Lightbox */}
            <Dialog
              open={!!selectedImage}
              onClose={() => setSelectedImage(null)}
              maxWidth="lg"
              PaperProps={{
                sx: { backgroundColor: 'transparent', boxShadow: 'none', overflow: 'visible' },
              }}
            >
              <IconButton
                onClick={() => setSelectedImage(null)}
                sx={{
                  position: 'absolute',
                  top: -40,
                  right: 0,
                  color: '#fff',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                }}
              >
                <CloseIcon />
              </IconButton>
              {selectedImage && (
                <Box sx={{ textAlign: 'center' }}>
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.caption}
                    style={{ maxWidth: '90vw', maxHeight: '80vh', borderRadius: 4 }}
                  />
                  {selectedImage.caption && (
                    <Typography
                      variant="body1"
                      sx={{ color: '#fff', mt: 2, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
                    >
                      {selectedImage.caption}
                    </Typography>
                  )}
                </Box>
              )}
            </Dialog>
          </>
        )}
      </Container>
    </Box>
  );
};

export default Mentorship;
