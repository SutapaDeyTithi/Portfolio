import React from 'react';
import { Box, Typography, Avatar, IconButton, Container, Link, Button, Chip } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import OrcidIcon from './OrcidIcon';
import SchoolIcon from '@mui/icons-material/School';
import DescriptionIcon from '@mui/icons-material/Description';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const Landing = ({ landingData, news }) => {

  const socialLinks = [
    { icon: <EmailIcon />, href: `mailto:${landingData.email}`, label: 'Email' },
    { icon: <OrcidIcon />, href: landingData.orcid, label: 'ORCID' },
    { icon: <GitHubIcon />, href: landingData.github, label: 'GitHub' },
    { icon: <LinkedInIcon />, href: landingData.linkedIn, label: 'LinkedIn' },
  ];

  return (
    <Box id="home" sx={{ py: { xs: 4, md: 6 }, backgroundColor: 'background.default' }}>
      <Container maxWidth="md">
        {/* Hero */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column-reverse', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 4,
            mb: 4,
          }}
        >
          <Box>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3rem' }, lineHeight: 1.1, mb: 1.5 }}>
              {landingData.firstName}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', mb: 2.5 }}>
              {landingData.title} · {landingData.department}
              <br />
              {landingData.affiliation}
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 1.5 }}>
              <Button variant="contained" disableElevation startIcon={<DescriptionIcon />}
                href={landingData.cv} target="_blank" rel="noopener noreferrer">
                CV
              </Button>
              <Button variant="outlined" startIcon={<SchoolIcon />}
                href={landingData.scholar} target="_blank" rel="noopener noreferrer">
                Google Scholar
              </Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 0.5, ml: -1 }}>
              {socialLinks.map((link) => (
                <IconButton
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                >
                  {link.icon}
                </IconButton>
              ))}
            </Box>
          </Box>

          <Avatar
            src={landingData.profileImage}
            alt={landingData.firstName}
            sx={{ width: { xs: 140, md: 200 }, height: { xs: 140, md: 200 }, flexShrink: 0 }}
          />
        </Box>

        {/* Bio */}
        <Typography
          variant="body1"
          sx={{
            mb: 1.5,
            '& a': { color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } },
          }}
          dangerouslySetInnerHTML={{ __html: landingData.bio }}
        />

        {/* Contact */}
        <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', mb: 3 }}>
          {landingData.email} · {landingData.location}
        </Typography>

        {/* Research interests */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 5 }}>
          {['AI in Education', 'Data Mining', 'Reinforcement Learning', 'Human-Computer Interaction'].map((interest) => (
            <Chip key={interest} label={interest} />
          ))}
        </Box>

            {/* News — inline, no separate section */}
            {news && news.length > 0 && (
              <Box>
                <Typography variant="h4" component="h2" sx={{ fontSize: '1.5rem', mb: 2 }}>
                  Recent news
                </Typography>
                <Box
                  tabIndex={0}
                  role="region"
                  aria-label="Recent news"
                  sx={{ maxHeight: 180, overflowY: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 1, px: 2, py: 1 }}
                >
                <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {news.map((item, index) => (
                      <Box component="tr" key={index}>
                        <Box
                          component="td"
                          sx={{
                            py: 0.6,
                            pr: 2,
                            verticalAlign: 'top',
                            whiteSpace: 'nowrap',
                            color: 'text.secondary',
                            fontSize: '0.85rem',
                          }}
                        >
                          {item.date}
                        </Box>
                        <Box
                          component="td"
                          sx={{
                            py: 0.6,
                            verticalAlign: 'top',
                            color: 'text.primary',
                            fontSize: '0.95rem',
                            lineHeight: 1.5,
                            '& strong': { fontWeight: 600 },
                          }}
                        >
                          <span dangerouslySetInnerHTML={{ __html: item.content }} />
                          {item.link && (
                            <Link
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              sx={{
                                ml: 0.75,
                                color: 'text.secondary',
                                display: 'inline-flex',
                                alignItems: 'center',
                                '&:hover': { color: 'secondary.main' },
                              }}
                            >
                              <OpenInNewIcon sx={{ fontSize: 13 }} />
                            </Link>
                          )}
                        </Box>
                      </Box>
                    ))}
                  </tbody>
                </Box>
                </Box>
              </Box>
            )}
      </Container>
    </Box>
  );
};

export default Landing;
