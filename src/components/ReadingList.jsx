import React from 'react';
import { Box, Typography, Container, Link } from '@mui/material';
import SectionTitle from './SectionTitle';

const ReadingList = ({ readingList }) => {
  if (!readingList || readingList.length === 0) return null;

  return (
    <Box id="reading" sx={{ py: { xs: 4, md: 6 }, backgroundColor: 'background.default' }}>
      <Container maxWidth="md">
        <SectionTitle>Links</SectionTitle>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {readingList.map((item, i) => (
            <Typography
              key={i}
              sx={{
                fontSize: '0.95rem',
                color: 'text.secondary',
                lineHeight: 1.6,
              }}
            >
              <Link
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: 'text.primary',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  textDecorationColor: 'currentColor',
                  '&:hover': { color: 'secondary.main' },
                }}
              >
                {item.label}
              </Link>
              {item.date && <>   {item.date}</>}
            </Typography>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default ReadingList;
