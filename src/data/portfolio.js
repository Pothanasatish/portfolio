import profilePhoto from "../assets/profile.jpg";

const portfolio = {
  initials: "PS",
  name: "Jonnala Pothana Satish",
  greeting: "Hello, I'm",
  roles: ["Full-Stack Developer", "Software Developer", "AI/ML Enthusiast"],
  tagline:
    "Building practical solutions through code, creativity, and continuous learning.",
  location: "Bhimavaram, Andhra Pradesh, India",
  availability:
    "Open to internship opportunities, software development roles, and collaborative projects.",
  currentlyLearning: [
    "Advanced Data Structures and Algorithms",
    "MERN Stack Development",
    "Backend Development and REST APIs",
    "Artificial Intelligence and Machine Learning",
    "System Design Fundamentals",
  ],
  email: "jonnalasatish24@gmail.com",
  phone: "+91 6309738059",
  photo: profilePhoto,
  resumeLink: `${import.meta.env.BASE_URL}resume.pdf`,
  socials: [
    {
      name: "GitHub (satish344)",
      shortName: "GitHub 1",
      type: "github",
      url: "https://github.com/satish344",
      handle: "@satish344",
    },
    {
      name: "GitHub (Pothanasatish)",
      shortName: "GitHub 2",
      type: "github",
      url: "https://github.com/Pothanasatish",
      handle: "@Pothanasatish",
    },
    {
      name: "LinkedIn",
      shortName: "LinkedIn",
      type: "linkedin",
      url: "https://www.linkedin.com/in/pothana-satish-jonnala/",
      handle: "in/pothana-satish-jonnala",
    },
    {
      name: "Email",
      shortName: "Email",
      type: "email",
      url: "mailto:jonnalasatish24@gmail.com",
      handle: "jonnalasatish24@gmail.com",
    },
  ],
  bio: [
    "I'm Jonnala Pothana Satish, a Computer Science and Engineering undergraduate at Vishnu Institute of Technology, passionate about software development and emerging technologies.",
    "I enjoy building full-stack applications, solving Data Structures and Algorithms problems, and exploring Artificial Intelligence and Machine Learning. I have hands-on experience with Java, Python, JavaScript, React, Node.js, Express.js, and MongoDB.",
    "My focus is on developing practical, scalable applications while continuously improving my problem-solving and development skills. I believe in learning by building real-world projects and turning technical knowledge into meaningful solutions.",
  ],
  stats: [
    { label: "B.Tech CGPA", value: "9.2 / 10" },
    { label: "AP EAMCET Rank", value: "3,620" },
    { label: "SSC Score", value: "86.83%" },
    { label: "Expected Graduation", value: "2028" },
  ],
  skills: [
    {
      category: "Programming Languages",
      accent: "#8b5cf6",
      items: ["Java", "Python", "C", "JavaScript", "SQL"],
    },
    {
      category: "Frontend Development",
      accent: "#22d3ee",
      items: ["HTML5", "CSS3", "JavaScript", "React.js"],
    },
    {
      category: "Backend Development",
      accent: "#f472b6",
      items: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      category: "Databases",
      accent: "#a78bfa",
      items: ["MongoDB", "Firebase"],
    },
    {
      category: "AI / Machine Learning",
      accent: "#38bdf8",
      items: [
        "NumPy",
        "Pandas",
        "Machine Learning Fundamentals",
      ],
    },
    {
      category: "Tools & Platforms",
      accent: "#fb7185",
      items: [
        "Git",
        "GitHub",
        "VS Code",
        "Google Colab",
        "Postman",
      ],
    },
  ],
  projects: [
    {
      id: "campus-ride",
      title: "CampusRide",
      description:
        "MERN web platform for verified college students to coordinate recurring daily commutes with deterministic schedule matching, concurrency-safe seat reservations, peer ratings, and an admin moderation portal.",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
      category: "Full-Stack",
      github: "https://github.com/Pothanasatish/campus-ride",
      demo: "https://campus-ride-murex.vercel.app",
      gradient: ["#8b5cf6", "#22d3ee"],
    },
    {
      id: "event-hub",
      title: "EventHub",
      description:
        "Full-stack event discovery, 1-click RSVP, dynamic QR ticketing & live camera check-in platform with automated waitlist promotion, a 5-step event creation wizard, and Recharts analytics.",
      tags: ["React 18", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      category: "Full-Stack",
      github: "https://github.com/Pothanasatish/Event_Management",
      demo: "https://event-management-2-s4te.onrender.com",
      gradient: ["#22d3ee", "#f472b6"],
    },
    {
      id: "focustrack-ai",
      title: "FocusTrack AI",
      description:
        "AI-powered productivity and digital attention management system featuring Python desktop activity monitoring (PyWin32, psutil), Chrome extension tracking, focus analytics, FastAPI + SQLite backend, and Groq API insights.",
      tags: ["Python", "FastAPI", "SQLite", "React", "Chrome Extension", "Groq API"],
      category: "AI",
      github: "https://github.com/Pothanasatish/Focus_Track_AI",
      demo: "https://focus-track-ai.onrender.com",
      gradient: ["#f472b6", "#8b5cf6"],
    },
    {
      id: "notes-api",
      title: "Notes REST API",
      description:
        "Modular Node.js and Express.js backend service featuring structured routes, controllers, middleware, MongoDB/Mongoose data models, bcryptjs password hashing, and JWT authentication.",
      tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
      category: "Backend",
      github: "https://github.com/satish344/notes-api",
      demo: "",
      gradient: ["#6366f1", "#22d3ee"],
    },
  ],
  experience: [
    {
      id: "exp-1",
      type: "work",
      role: "System Team Intern — FocusTrack AI",
      organization: "Infosys Virtual Internship 7.0",
      period: "Virtual Internship",
      location: "Remote",
      description:
        "Worked independently on FocusTrack AI, an AI-powered productivity and digital attention management system. Developed desktop activity monitoring using Python, PyWin32 and psutil, along with a Chrome extension for browser activity tracking. Implemented focus analytics, distraction detection and a FastAPI + SQLite backend. Integrated the Groq API to generate AI-powered productivity insights and personalized recommendations.",
      highlights: [
        "Python",
        "PyWin32",
        "psutil",
        "FastAPI",
        "SQLite",
        "React",
        "Chrome Extension",
        "Groq API",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      type: "education",
      role: "B.Tech – Computer Science and Engineering",
      organization: "Vishnu Institute of Technology",
      period: "Expected 2028",
      location: "Bhimavaram, AP",
      description:
        "Pursuing undergraduate studies in Computer Science & Engineering with a CGPA of 9.2/10. Secured AP EAMCET Rank: 3,620.",
      highlights: ["CGPA: 9.2/10", "AP EAMCET Rank: 3,620", "DSA & Systems"],
    },
    {
      id: "edu-2",
      type: "education",
      role: "Intermediate – MPC",
      organization: "Inter-R K Junior College",
      period: "Higher Secondary",
      location: "Machilipatnam, AP",
      description:
        "Completed Intermediate education in Mathematics, Physics, and Chemistry with 979 marks.",
      highlights: ["Marks: 979", "MPC"],
    },
    {
      id: "edu-3",
      type: "education",
      role: "SSC – 10th Grade",
      organization: "Z P High School",
      period: "Secondary School",
      location: "Tallapalem, AP",
      description:
        "Completed Secondary School Certificate with 521/600 marks (86.83%).",
      highlights: ["Marks: 521/600", "86.83%"],
    },
  ],
  certifications: [
    {
      id: "cert-1",
      title: "Infosys Python Programming Certificate",
      issuer: "Infosys",
      year: "2025",
      credentialId: "Python Programming",
    },
    {
      id: "cert-2",
      title: "Kaggle Python — 3 Completed Skill Badges",
      issuer: "Kaggle",
      year: "Verified",
      credentialId: "3 Skill Badges",
    },
    {
      id: "cert-3",
      title: "Google / EduSkills AI-ML Virtual Internship",
      issuer: "Google / EduSkills",
      year: "Completed",
      credentialId: "AI-ML Virtual Internship",
    },
  ],
};

export default portfolio;
