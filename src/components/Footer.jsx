import React from 'react';
import { Box, Typography, Container, Link, IconButton } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import OrcidIcon from './OrcidIcon';
import SchoolIcon from '@mui/icons-material/School';

const Footer = ({ landingData }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <EmailIcon />, href: `mailto:${landingData.email}`, label: 'Email' },
    { icon: <SchoolIcon />, href: landingData.scholar, label: 'Google Scholar' },
    { icon: <OrcidIcon />, href: landingData.orcid, label: 'ORCID' },
    { icon: <GitHubIcon />, href: landingData.github, label: 'GitHub' },
    { icon: <LinkedInIcon />, href: landingData.linkedIn, label: 'LinkedIn' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        mt: 'auto',
        backgroundColor: 'background.alternate',
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          {/* Copyright */}
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              textAlign: { xs: 'center', sm: 'left' },
            }}
          >
            © {currentYear} {landingData.firstName}. 
            {/* Powered by{' '}
            <Link
              href="https://react.dev"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: 'primary.main',
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              React
            </Link>
            . Inspired by{' '}
            <Link
              href="https://github.com/alshedivat/al-folio"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: 'primary.main',
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              al-folio
            </Link>
            . */}
          </Typography>

          {/* Social Links */}
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            {socialLinks.map((link, index) => (
              <IconButton
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                size="small"
                sx={{
                  color: 'text.secondary',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                {link.icon}
              </IconButton>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
