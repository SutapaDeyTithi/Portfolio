import React from 'react';
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  Link,
  Grid,
  useTheme,
} from '@mui/material';
import SectionTitle from './SectionTitle';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import ArticleIcon from '@mui/icons-material/Article';

const Projects = ({ projects }) => {
  const theme = useTheme();

  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 4, md: 6 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="md">
        <SectionTitle>Projects</SectionTitle>

        {[['research', 'Research Projects'], ['course', 'Course Projects']].map(([category, heading]) => (
          <Box key={category} sx={{ mb: 5, '&:last-child': { mb: 0 } }}>
            <Typography variant="h6" component="h3" sx={{ mb: 2 }}>
              {heading}
            </Typography>

        {/* Projects Grid */}
        <Grid container spacing={2.5}>
          {projects.filter((project) => project.category === category).map((project, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 1.75 }}>
                  {/* Thumbnail + Title */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        flexShrink: 0,
                        borderRadius: '4px',
                        overflow: 'hidden',
                        backgroundColor: theme.palette.mode === 'dark'
                          ? 'rgba(52, 152, 219, 0.1)'
                          : 'rgba(44, 62, 80, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      {project.image ? (
                        <Box
                          component="img"
                          src={project.image}
                          alt={project.title}
                          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            color: 'secondary.main',
                            opacity: 0.6,
                            fontSize: '1.1rem',
                          }}
                        >
                          {project.title.charAt(0)}
                        </Typography>
                      )}
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        color: 'text.primary',
                        lineHeight: 1.25,
                        fontSize: '1rem',
                      }}
                    >
                      {project.title}
                    </Typography>
                  </Box>

                  {/* Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.5,
                      mb: 1,
                      fontSize: '0.9rem',
                    }}
                  >
                    {project.description}
                  </Typography>

                  {/* Tags */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
                    {project.tags.map((tag, idx) => (
                      <Chip
                        key={idx}
                        label={tag}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.75rem',
                        }}
                      />
                    ))}
                  </Box>

                  {/* Links */}
                  <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 'auto' }}>
                    {project.links?.github && (
                      <Link
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.5,
                          fontSize: '0.875rem',
                          color: 'secondary.main',
                          textDecoration: 'none',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        <GitHubIcon sx={{ fontSize: 16 }} />
                        code
                      </Link>
                    )}

                    {project.links?.demo && (
                      <Link
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.5,
                          fontSize: '0.875rem',
                          color: 'secondary.main',
                          textDecoration: 'none',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        <LaunchIcon sx={{ fontSize: 16 }} />
                        demo
                      </Link>
                    )}

                    {project.links?.website && (
                      <Link
                        href={project.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.5,
                          fontSize: '0.875rem',
                          color: 'secondary.main',
                          textDecoration: 'none',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        <LaunchIcon sx={{ fontSize: 16 }} />
                        site
                      </Link>
                    )}

                    {project.links?.paper && (
                      <Link
                        href={project.links.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.5,
                          fontSize: '0.875rem',
                          color: 'secondary.main',
                          textDecoration: 'none',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        <ArticleIcon sx={{ fontSize: 16 }} />
                        paper
                      </Link>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
          </Box>
        ))}
      </Container>
    </Box>
  );
};

export default Projects;
