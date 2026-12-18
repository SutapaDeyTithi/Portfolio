import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import SectionTitle from './SectionTitle';

const BulletList = ({ items }) => (
  <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
    {items.map((item, i) => (
      <Box
        component="li"
        key={i}
        sx={{
          display: 'flex',
          gap: 1,
          mb: i < items.length - 1 ? 0.8 : 0,
          fontSize: '0.95rem',
          lineHeight: 1.55,
          color: 'text.primary',
        }}
      >
        <Box component="span" sx={{ color: 'secondary.main', flexShrink: 0 }}>
          •
        </Box>
        <Box component="span" dangerouslySetInnerHTML={{ __html: item }} />
      </Box>
    ))}
  </Box>
);

const Leadership = ({ leadership, academicServices }) => {
  if ((!leadership || leadership.length === 0) && (!academicServices || academicServices.length === 0)) {
    return null;
  }

  return (
    <Box id="leadership" sx={{ py: { xs: 4, md: 6 }, backgroundColor: 'background.default' }}>
      <Container maxWidth="md">
        <SectionTitle>Leadership & Service</SectionTitle>

        {leadership && leadership.length > 0 && (
          <Box sx={{ mb: academicServices && academicServices.length ? 2.5 : 0 }}>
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
              Leadership & Awards
            </Typography>
            <BulletList items={leadership} />
          </Box>
        )}

        {academicServices && academicServices.length > 0 && (
          <Box>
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
              Academic Services
            </Typography>
            <BulletList items={academicServices} />
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Leadership;
