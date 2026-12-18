const data = {
  landingData: {
    firstName: "Sutapa Dey Tithi",
    title: "PhD Candidate",
    affiliation: "North Carolina State University",
    department: "Department of Computer Science",
    bio: `Hey I am Tithi. I'm advised by <a href="https://www.csc.ncsu.edu/people/tmbarnes" target="_blank" rel="noreferrer">Dr. Tiffany Barnes</a> in the <a href="https://eliza.csc.ncsu.edu/" target="_blank" rel="noreferrer">Game2Learn lab</a>. I work on adaptive tutoring techniques to support learners with different prior knowledge and learning objectives across domains such as propositional logic proofs and block-based programming.`,
    //  I investigated designing adaptive instructional forms to maintain optimal cognitive load and productive struggle, and have been working on adaptive controls to better support students' conceptual, procedural, and metacognitive problem-solving skills. If you are interested in working with me, <a href="mailto:stithi@ncsu.edu" style="color: inherit;">feel free to reach out</a>.
    email: "stithi@ncsu.edu",
    location: "Raleigh, NC",
    profileImage: "/Portfolio/profile_pic2.jpg",
    linkedIn: "https://linkedin.com/in/sutapa-dey-tithi-995399157",
    github: "https://github.com/SutapaDeyTithi",
    scholar: "https://scholar.google.com/citations?user=FC3AM-wAAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0007-5815-882X",
    cv: "https://drive.google.com/file/d/1_Zu4OHwDRWmjtJqZGqyFQ2dRWhQDASa4/view?usp=sharing",
  },
  
  news: [
    {
      date: "Nov 2026",
      content: "Conference paper accepted at <strong>the Koli Calling conference on Computing Education Research (Koli26)</strong>.",
      link: null,
    },
    {
      date: "Jan 2026",
      content: "Conference paper accepted at <strong>the ACM CHI conference on Human Factors in Computing Systems (CHI26)</strong>.",
      link: null,
    },
    {
      date: "Dec 2025",
      content: "Poster paper accepted at <strong>the International Conference on Learning Analytics & Knowledge (LAK26)</strong>.",
      // link: "https://doi.org/10.1016/j.caeai.2025.100490",
    },
    {
      date: "Nov 2025",
      content: "Journal paper accepted at <strong>Computers and Education: Artificial Intelligence</strong>.",
      link: "https://doi.org/10.1016/j.caeai.2025.100490",
    },
    {
      date: "July 2025",
      content: "Attended LearnLab Summer School at CMU.",
      // link: "https://ceur-ws.org/Vol-4019/paper_02.pdf",
    },
    {
      date: "June 2025",
      content: "Workshop paper accepted at <strong>9th Educational Data Mining in Computer Science Education (CSEDM)</strong>.",
      link: "https://ceur-ws.org/Vol-4019/paper_02.pdf",
    },
    // {
    //   date: "Aug 2022",
    //   content: "Started my PhD at North Carolina State University!",
    //   link: null,
    // },
  ],

  education: [
    {
      university: "North Carolina State University",
      degree: "PhD in Computer Science",
      gpa: "3.97",
      fromDate: "Aug 2022",
      toDate: "Expected 2027",
      researchArea: "AI in Education, Human-Computer Interaction",
      advisor: "Dr. Tiffany Barnes",
      advisorLink: "https://scholar.google.com/citations?hl=en&user=2hemeGMAAAAJ",
      logo: "🎓",
    },
    {
      university: "North Carolina State University",
      degree: "MS in Computer Science",
      gpa: "3.97",
      fromDate: "Aug 2022",
      toDate: "Dec 2025",
      researchArea: "AI in Education, Human-Computer Interaction",
      advisor: "Dr. Tiffany Barnes",
      advisorLink: "https://scholar.google.com/citations?hl=en&user=2hemeGMAAAAJ",
      logo: "🎓",
    },
    {
      university: "Bangladesh University of Engineering and Technology (BUET)",
      degree: "BSc in Computer Science and Engineering",
      gpa: "3.62",
      fromDate: "2017",
      toDate: "2022",
      researchArea: "Human-Computer Interaction, Health Informatics, Bioinformatics",
      advisor: "Dr. Mohammad Saifur Rahman",
      advisorLink: "https://scholar.google.com/citations?user=9d52x-cAAAAJ&hl=en",
      logo: "🎓",
    }
  ],

  research: [
    {
      title: "Guided Parsons Problems for Learning Logic with Subgoals",
      authors: ["Sutapa Dey Tithi", "Tiffany Barnes"],
      venue: "arXiv preprint",
      year: "2025",
      type: "preprint",
      links: {
        paper: "https://arxiv.org/abs/2505.04712",
        arxiv: "2505.04712",
      },
      abstract: "We present a novel approach to teaching propositional logic using guided Parsons problems with subgoal labels...",
    },
    {
      title: "The Promise and Limits of LLMs in Constructing Proofs and Hints for Logic Problems",
      authors: ["Sutapa Dey Tithi", "Others"],
      venue: "arXiv preprint",
      year: "2025",
      type: "preprint",
      links: {
        paper: "https://ui.adsabs.harvard.edu/abs/2025arXiv250504736D/abstract",
      },
      abstract: "We explore the capabilities and limitations of large language models in generating logical proofs and hints...",
    },
    {
      title: "Strategic Interface Design Can Improve Learning Efficiency",
      authors: ["Sutapa Dey Tithi", "Tiffany Barnes"],
      venue: "Educational Data Mining (EDM)",
      year: "2024",
      type: "conference",
      links: {
        paper: "https://educationaldatamining.org/edm2024/proceedings/2024.EDM-posters.78/",
      },
      abstract: "We investigate how strategic interface design choices in intelligent tutoring systems can improve learning efficiency...",
    },
    {
      title: "Learning Problem Decomposition-Recomposition with Data-Driven Chunky Parsons Problems",
      authors: ["Sutapa Dey Tithi", "Others"],
      venue: "ERIC",
      year: "2023",
      type: "conference",
      links: {
        paper: "https://eric.ed.gov/?id=ED630863",
      },
      abstract: "We present a data-driven approach to creating Parsons problems that help students learn problem decomposition...",
    },
    {
      title: "Reducing Training Time using Deep Reinforcement Learning",
      authors: ["Sutapa Dey Tithi", "Tiffany Barnes"],
      venue: "Educational Data Mining (EDM)",
      year: "2024",
      type: "conference",
      links: {
        paper: "https://educationaldatamining.org/edm2024/proceedings/2024.EDM-long-papers.21/",
      },
      abstract: "We propose a deep reinforcement learning approach to reduce training time in intelligent tutoring systems...",
    },
    {
      title: "It's Too Hot Under the Sun: Unveiling the Impact of Prolonged Heat Exposure on Rickshaw Pullers' Brainwaves",
      authors: ["Others", "Sutapa Dey Tithi", "Others"],
      venue: "ACM COMPASS",
      year: "2025",
      type: "conference",
      links: {
        paper: "https://dl.acm.org/doi/full/10.1145/3704522.3704556",
      },
      abstract: "We study the physiological and psychological impacts of prolonged heat exposure on rickshaw pullers in Bangladesh...",
    },
    {
      title: "AI-Enabled Parkinson's Disease Screening Using Smile Videos",
      authors: ["Sutapa Dey Tithi", "Others"],
      venue: "Conference/Journal",
      year: "2022",
      type: "conference",
      links: {
        paper: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=FC3AM-wAAAAJ&citation_for_view=FC3AM-wAAAAJ:ZeXyd9-uunAC",
      },
      abstract: "We develop an AI-enabled system for screening Parkinson's disease using facial video analysis...",
    },
  ],

  projects: [
    {
      title: "DeepThought Intelligent Tutoring System",
      category: "research",
      description: "Deep Thought is an intelligent tutor for the practice of solving logic proof problems in graphical representation. We have been incrementally augmenting the tutor with data-driven and machine learning methods for adaptive scaffolding, hint generation, learning activity selection to improve student learning of proof solving and reduce tutor dropout. Our long-term goal is an intelligent tutor for logic-proof construction that is fully data-driven and can adapt to students' learning without the need for further expert input.",
      tags: ["Web Development", "Data Mining", "Machine Learning", "Reinforcement Learning"],
      image: "/Portfolio/DT_2.jpg",
      links: {
        demo: null,
        github: null,
        paper: null,
      },
    },
    {
      title: "Classifying Cassava Leaf Diseases",
      category: "course",
      description: "In this project, we will leverage state-of-the-art pre-trained CNN architectures, such as ResNet, EfficientNet, or MobileNet, and adapt them to our specific task through transfer learning. These common leaf diseases can be detected early for effective treatment and boosting crop productivity.",
      tags: ["Python", "scikit-learn", "ResNet50", "EfficientNet-B0", "Data Augmentation"],
      image: "/Portfolio/leaf_disease.png",
      links: {
        demo: "https://drive.google.com/file/d/1wock1LnobHXt6ZtCTGC-EVLVHP6qR6sr/view?usp=sharing",
        // website: "https://parktestbangla.web.app/",
        github: "https://github.com/SutapaDeyTithi/csc542_project",
        paper: null,
      },
    },
    {
      title: "Automated Parkinson’s Disease Assessment System",
      category: "research",
      description: "Web-based application for remote Parkinson's disease (PD) assessment using video and audio analysis.",
      tags: ["React", "Node", "Firebase", "Python", "OpenCV", "scikit-learn"],
      image: "/Portfolio/PD.png",
      links: {
        demo: "youtube.com/watch?v=NqjGiqCN6sM&feature=youtu.be",
        website: "https://parktestbangla.web.app/",
        github: null,
        paper: null,
      },
    },
    {
      title: "Intelligent Team Formation Platform:",
      category: "course",
      description: "A web application enabling project-based team formation with real-time communication features.",
      tags: ["React", "Flask", "Python", "PostgreSQL"],
      image: "/Portfolio/team_formation_project.png",
      links: {
        demo: "https://drive.google.com/file/d/1Y54ibVZFK_Es4I_l4Ns0cG5uRLcpwzpB/view",
        website: null,
        github: "https://github.com/csc510-fall22-p1-g33/csc510-fall22-p1-g33",
        paper: null,
      },
    },
    {
      title: "Line of Action",
      category: "course",
      description: "I have designed a Java-based UI and written move logic using adversarial search with alpha-beta pruning.",
      tags: ["Java", "Alpha-beta Pruning", "Adversarial search"],
      image: "/Portfolio/A_star_search.png",
      links: {
        demo: null,
        website: null,
        github: "https://github.com/SutapaDeyTithi/Line-of-Action.git",
        paper: null,
      },
    },
    {
      title: "Learn Math Educational Platform",
      category: "course",
      description: "It is a Math learning platform where students can practice, watch tutorials and give quizzes. Instructors create Rubric-based written questions, short questions and tutorials as well, and there are moderators to check the quality of the contents.",
      tags: ["React", "Node", "PostgreSQL"],
      image: "/Portfolio/learn_math.png",
      links: {
        demo: null,
        website: null,
        github: "https://github.com/SutapaDeyTithi/Learn-Math",
        paper: null,
      },
    },
    {
      title: "Network Based GRE System Exam",
      category: "course",
      description: "In this project, I have implemented a quiz system based on JavaFX and socket programming.",
      tags: ["Java", "Socket Programming"],
      image: "/Portfolio/socket_prog.png",
      links: {
        demo: null,
        website: null,
        github: "https://github.com/SutapaDeyTithi/Network-based-GRE-system-exam.git",
        paper: null,
      },
    },
    {
      title: "Dino-Run",
      category: "course",
      description: "It is a microcontroller project that covers the features of Google Chrome's offline game, well known as Dinosaur game.",
      tags: ["ATMega-32", "LED matrix", "joystick", "sound sensor"],
      image: "/Portfolio/pin_diagram.png",
      links: {
        demo: "https://youtu.be/247CUA36gF8",
        website: null,
        github: "https://github.com/SutapaDeyTithi/Dino-Run",
        paper: null,
      },
    },
  ],

  // Mentors who guided you
  mentors: [
    {
      name: "Dr. Tiffany Barnes",
      role: "PhD Advisor, NC State University",
      // image: "/Portfolio/images/mentors/tiffany.jpg",
      link: "https://www.csc.ncsu.edu/people/tmbarnes",
      // note: "The best advisor I could ask for!",
    },
    {
      name: "Dr. Min Chi",
      role: "Faculty Collaborator, NC State University",
      // image: "/Portfolio/images/mentors/tiffany.jpg",
      link: "https://csc.ncsu.edu/people/mchi/",
      // note: "The best advisor I could ask for!",
    },
    {
      name: "Dr. Yang Shi",
      role: "Faculty Mentor, Utah State University",
      image: "/Portfolio/images/mentors/tiffany.jpg",
      link: "https://sites.google.com/site/yshicv/",
      // note: "The best advisor I could ask for!",
    },
    {
      name: "Dr. Preya Shabrina",
      role: "Mentor",
      image: "/Portfolio/images/mentors/tiffany.jpg",
      link: "https://scholar.google.com/citations?user=Buaa3QgAAAAJ&hl=en",
      // note: "The best advisor I could ask for!",
    },
    {
      name: "Dr. Mohammad Saifur Rahman",
      role: "Undergrad Thesis Supervisor, BUET",
      // image: "/Portfolio/images/mentors/saifur.jpg",
      link: "https://scholar.google.com/citations?user=9d52x-cAAAAJ&hl=en",
      // note: "Started my research journey",
    },
    {
      name: "Dr. A. B. M. Alim Al Islam",
      role: "Research Mentor, BUET",
      // image: "/Portfolio/images/mentors/alim.jpg",
      link: "https://scholar.google.de/citations?user=DS2xTKMAAAAJ&hl=de",
    },
  ],

  // Students you've mentored
  mentees: [
    // {
    //   name: "Eli Reed",
    //   role: "Undergraduate Researcher, NC State University, 2026 Summer",
    //   image: null,
    //   // note: "Worked on logic tutoring project",
    // },
    {
      name: "Eli Reed",
      role: "Undergraduate Researcher, NC State University, 2026 Summer",
      image: null,
      // note: "Worked on logic tutoring project",
    },
    {
      name: "Dylan Matthews",
      role: "Undergraduate Researcher, NC State University, 2025 Summer - 2026 Spring",
      image: null,
      // note: "Worked on logic tutoring project",
    },
    {
      name: "Ramcharan Reddy Kottam",
      role: "Undergraduate Researcher, NC State University, 2025 Summer - Present",
      image: null,
      // note: "Aspiring CS student",
    },
    // Anant Patel
    {
      name: "Anant Patel",
      role: "Undergraduate Researcher, NC State University, 2025 Summer",
      image: null,
      // note: "Aspiring CS student",
    },
    {
      name: "Clara DiMarco",
      role: "Undergraduate Researcher, NC State University, 2024 Summer",
      image: null,
      // note: "Aspiring CS student",
    },
    {
      name: "Sadia Tabassum",
      role: "Undergraduate Student, BUET, 2022",
      image: null,
      // note: "Aspiring CS student",
    },
  ],

  // Photo gallery - add your fun photos here!
  gallery: [
    {
      image: "/Portfolio/gallery/CHI26_0.jpg",
      caption: "Paper Presentation @CHI26!",
    },
    {
      image: "/Portfolio/gallery/CHI26_1.jpeg",
      caption: "CHI26 @Barcelona",
    },
    {
      image: "/Portfolio/gallery/CHI26_2.jpeg",
      caption: "CHI26 @Barcelona",
    },
    {
      image: "/Portfolio/gallery/ms_graduation.jpeg",
      caption: "En-route MS @NCSU",
    },
    
   
    {
      image: "/Portfolio/gallery/nc_pack.jpg",
      caption: "Packapalooza 2022 @NCSU",
    },
    {
      image: "/Portfolio/gallery/cmu.jpg",
      caption: "Summer School @CMU",
    },
    {
      image: "/Portfolio/gallery/learnlab.jpg",
      caption: "Summer School Teammates @CMU",
    },
    {
      image: "/Portfolio/gallery/panelists.jpg",
      caption: "Panelists @STARS NCSU",
    },
    {
      image: "/Portfolio/gallery/stars_girls.jpg",
      caption: "Girls STEM Outreac @STARS NCSUh",
    },
    {
      image: "/Portfolio/gallery/boardgames_22.JPG",
      caption: "Board games @Dr. Barnes",
    },
    {
      image: "/Portfolio/gallery/christmas_23.JPG",
      caption: "Christmas party @Dr. Barnes",
    },
    // {
    //   image: "/Portfolio/images/gallery/hackathon.jpg",
    //   caption: "Hackathon winners! 🏆",
    // },
  ],

  skills: {
    Languages: ["Python", "JavaScript", "C++", "Java", "SQL"],
    "ML/AI": ["TensorFlow", "PyTorch", "scikit-learn", "Reinforcement Learning"],
    "Web Development": ["React.js", "Node.js", "Django", "HTML/CSS"],
    Tools: ["Git/GitHub", "Docker", "Linux", "VS Code", "LaTeX"],
  },

  leadership: [
    "<strong>President & Volunteer, STARS Computing Corps, NC State</strong> — led chapter outreach and taught programming to middle school students",
    "<strong>Conference Travel Grant ($1000)</strong> (2026), awarded by the College of Engineering to present research at ACM CHI 2026, Barcelona",
    "<strong>CMU Summer School Registration Scholarship ($500)</strong> (2025), courtesy of the NSF SPLICE program",
    "<strong>Conference Travel Scholarship ($1400)</strong> (2023) to the 2023 ACM Richard Tapia Celebration of Diversity in Computing Conference and STARS Celebration",
  ],

  academicServices: [
    "<strong>Member of Program Committee:</strong> International Conference on Artificial Intelligence in Education (AIED 2026, 2027)",
    "<strong>Reviewer:</strong> Computers & Education: Artificial Intelligence Journal, Educational Data Mining Conference (2026)",
  ],

  readingList: [
    
    // {
    //   label: "Nice Sayings",
    //   url: "https://sites.google.com/site/iguvenc/blog/nicesayings?authuser=0",
    //   date: "Jun 16, 2026",
    // },
    {
      label: "PhD Comics",
      url: "https://phdcomics.com/comics/most_popular.php",
      date: "Jun 16, 2026",
    },
    {
      label: "The PhD Experience by Mihir Bellare",
      url: "https://sites.google.com/site/iguvenc/blog/thephdexperiencebymihirbellareucsd?authuser=0",
      date: "Jun 16, 2026",
    }
  ],
};

export default data;
