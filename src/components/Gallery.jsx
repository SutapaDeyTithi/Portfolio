import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Dialog,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const postcardRotations = [-2.5, 1.8, -1.2, 2.1, -1.8, 1.4, -2.2, 1.6];

const Gallery = ({ gallery }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [selectedImage, setSelectedImage] = useState(null);
  const [hovered, setHovered] = useState(null);

  if (!gallery || gallery.length === 0) return null;

  return (
    <Box id="gallery" sx={{ py: { xs: 4, md: 5 }, backgroundColor: 'background.default' }}>
      <Container maxWidth="lg">
        <Box sx={{ borderBottom: '2px solid', borderColor: 'secondary.main', pb: 2, mb: 3 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 500,
              color: 'secondary.main',
              fontSize: '1.1rem',
              fontFamily: '"Courier New", monospace',
              letterSpacing: '0.05em',
            }}
          >
            &gt;&gt; people
          </Typography>
        </Box>

        {/* Postcard grid */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: { xs: 2.5, md: 3.5 },
            justifyContent: 'flex-start',
            py: 2,
          }}
        >
          {gallery.map((item, index) => {
            const rotation = postcardRotations[index % postcardRotations.length];
            const isHovered = hovered === index;
            return (
              <Box
                key={index}
                onClick={() => setSelectedImage(item)}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                sx={{
                  width: { xs: 130, sm: 155, md: 175 },
                  cursor: 'pointer',
                  transform: isHovered ? 'rotate(0deg) scale(1.06)' : `rotate(${rotation}deg)`,
                  transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
                  boxShadow: isHovered
                    ? '0 14px 30px rgba(0,0,0,0.25)'
                    : '0 3px 10px rgba(0,0,0,0.15)',
                  zIndex: isHovered ? 10 : 1,
                  position: 'relative',
                  flexShrink: 0,
                }}
              >
                {/* Postcard white border frame */}
                <Box
                  sx={{
                    backgroundColor: theme.palette.mode === 'light' ? '#fafaf8' : '#e8e4de',
                    p: '7px 7px 26px 7px',
                    borderRadius: '1px',
                  }}
                >
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    sx={{
                      width: '100%',
                      aspectRatio: '4/3',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  {item.caption && (
                    <Typography
                      sx={{
                        mt: 0.75,
                        fontSize: '0.62rem',
                        color: '#666',
                        fontFamily: '"Courier New", monospace',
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
      </Container>
    </Box>
  );
};

export default Gallery;
