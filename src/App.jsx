import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import Landing from './components/Landing';
import Education from './components/Education';
import Publications from './components/Publications';
import Projects from './components/Projects';
import Mentorship from './components/Mentorship';
import Leadership from './components/Leadership';
import ReadingList from './components/ReadingList';
import Footer from './components/Footer';
import data from './data';

// Menu items act as pages: only the section named in the URL hash is shown
const PAGES = ['home', 'education', 'publications', 'projects', 'mentorship', 'leadership'];

const getPage = () => {
  const hash = window.location.hash.slice(1);
  return PAGES.includes(hash) ? hash : 'home';
};

const App = () => {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const onHashChange = () => setPage(getPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  // Sections stay mounted (publications load once); inactive ones are hidden
  const show = (name) => ({ display: page === name ? 'block' : 'none' });

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar landingData={data.landingData} page={page} />
      <Box component="main" sx={{ flex: 1 }}>
        <Box sx={show('home')}>
          <Landing landingData={data.landingData} news={data.news} />
        </Box>
        <Box sx={show('education')}>
          <Education education={data.education} />
        </Box>
        <Box sx={show('publications')}>
          <Publications research={data.research} />
        </Box>
        <Box sx={show('projects')}>
          <Projects projects={data.projects} />
        </Box>
        <Box sx={show('mentorship')}>
          <Mentorship mentors={data.mentors} mentees={data.mentees} gallery={data.gallery} />
          <ReadingList readingList={data.readingList} />
        </Box>
        <Box sx={show('leadership')}>
          <Leadership leadership={data.leadership} academicServices={data.academicServices} />
        </Box>
      </Box>
      <Footer landingData={data.landingData} />
    </Box>
  );
};

export default App;
