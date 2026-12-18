import React from 'react';
import { Box, Typography, Container, Link, useTheme } from '@mui/material';
import SectionTitle from './SectionTitle';
import SchoolIcon from '@mui/icons-material/School';

const Education = ({ education }) => {
  const theme = useTheme();

  return (
    <Box
      id="education"
      sx={{
        py: { xs: 4, md: 6 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="md">
        <SectionTitle>Education</SectionTitle>

        {/* Education Items */}
        <Box>
          {education.map((edu, index) => (
            <Box
              key={index}
              sx={{
                mb: index < education.length - 1 ? 2 : 0,
                pb: index < education.length - 1 ? 2 : 0,
                borderBottom: index < education.length - 1 ? '1px solid' : 'none',
                borderColor: 'divider',
              }}
            >
              {/* University & Date */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 1,
                  flexWrap: 'wrap',
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 500,
                    color: 'text.primary',
                    fontSize: '1rem',
                  }}
                >
                  {edu.university}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: 'text.secondary', fontSize: '0.875rem' }}
                >
                  {edu.fromDate} — {edu.toDate}
                </Typography>
              </Box>

              {/* Degree · GPA */}
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.95rem',
                  mb: 0.3,
                }}
              >
                {edu.degree} · GPA: {edu.gpa}
              </Typography>

              {/* Research · Advisor */}
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.875rem',
                  lineHeight: 1.5,
                }}
              >
                {edu.researchArea} · Advisor:{' '}
                <Link
                  href={edu.advisorLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: 'text.primary',
                    textDecoration: 'underline',
                    '&:hover': {
                      opacity: 0.7,
                    },
                  }}
                >
                  {edu.advisor}
                </Link>
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Education;
