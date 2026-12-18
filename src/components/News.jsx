import React from 'react';
import { Box, Typography, Container, Link, useTheme } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const News = ({ news }) => {
  const theme = useTheme();

  return (
    <Box
      id="news"
      sx={{
        py: { xs: 4, md: 5 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            mb: 4,
            pb: 2,
            borderBottom: '2px solid',
            borderColor: 'secondary.main',
          }}
        >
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
            &gt;&gt; news
          </Typography>
        </Box>

        {/* News List */}
        <Box
          component="table"
          sx={{
            width: '100%',
            borderCollapse: 'collapse',
          }}
        >
          <tbody>
            {news.map((item, index) => (
              <Box
                component="tr"
                key={index}
                sx={{
                  '&:hover': {
                    backgroundColor: theme.palette.mode === 'dark' 
                      ? 'rgba(255,255,255,0.02)' 
                      : 'rgba(0,0,0,0.01)',
                  },
                }}
              >
                <Box
                  component="td"
                  sx={{
                    py: 1,
                    pr: 2,
                    verticalAlign: 'top',
                    whiteSpace: 'nowrap',
                    color: 'text.secondary',
                    fontWeight: 400,
                    fontSize: '0.8rem',
                    fontFamily: '"Courier New", monospace',
                  }}
                >
                  {item.date}
                </Box>
                <Box
                  component="td"
                  sx={{
                    py: 1,
                    verticalAlign: 'top',
                    color: 'text.primary',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                    '& strong': {
                      fontWeight: 600,
                    },
                  }}
                >
                  <span dangerouslySetInnerHTML={{ __html: item.content }} />
                  {item.link && (
                    <Link
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        ml: 1,
                        color: 'text.secondary',
                        display: 'inline-flex',
                        alignItems: 'center',
                        '&:hover': {
                          color: 'primary.main',
                        },
                      }}
                    >
                      <OpenInNewIcon sx={{ fontSize: 14 }} />
                    </Link>
                  )}
                </Box>
              </Box>
            ))}
          </tbody>
        </Box>
      </Container>
    </Box>
  );
};

export default News;
