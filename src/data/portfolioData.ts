// ============================================
// PORTFOLIO DATA - EDIT YOUR DETAILS HERE
// ============================================

export const personalInfo = {
  name: "Sabari Krishnan P",
  title: "Web Developer",
  tagline: "Full-stack developer with expertise in frontend and backend development",
  email: "psabarikrishnan@gmail.com",
  phone: "+91 8667785437",
  location: "Chennai, India",
  bio: "Results-oriented web developer with expertise in both frontend and backend development. Proficient in Python, Java, and JavaScript with a strong problem-solving ability. Currently expanding skills in machine learning and artificial intelligence.",
  resumeUrl: "/sabari resume final 3.docx", // Updated resume URL
  socialLinks: {
    github: "https://github.com/sabari-krishnan-2004",
    linkedin: "https://www.linkedin.com/in/sabari-krishnan-p-218b69274/",
  },
};

export const skills = [
  "React", "Next.js", "JavaScript", "TypeScript", "Python", "Java", "SQL",
  "Node.js", "Express.js", "Firebase", "MongoDB", "MySQL", "phpMyAdmin",
  "HTML", "CSS", "Git", "GitHub", "Postman", "Figma"
];

export const experiences = [
  {
    id: 1,
    role: "Product Intern",
    company: "Indira Gandhi Centre for Atomic Research",
    location: "Chennai, India",
    duration: "Jun 2024 - Jul 2024",
    description: "Developed a secure web-based application using PHP and MySQL for managing temporary admin access to office thin clients. Implemented a backend workflow where approved requests dynamically generated temporary admin passwords, with automated password reversion to maintain network security.",
    technologies: ["PHP", "MySQL", "phpMyAdmin", "Web Security"],
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "VIT-AP University",
    location: "Amaravati, India",
    duration: "Sep 2022 - Present",
    gpa: "8.17/10",
    highlights: ["Computer Science and Engineering"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Buzz News",
    description: "A dynamic website to view daily news worldwide. Developed a dynamic news website using React.js integrated with the News API to fetch real-time articles with a responsive, user-friendly interface featuring categorized news sections, live updates, and optimized rendering.",
    technologies: ["React.js", "News API", "JavaScript", "CSS"],
    liveUrl: null,
    githubUrl: "https://github.com/sabari-krishnan-2004/buzzNews",
    image: "/buzz_news_image.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Movie Land",
    description: "An interactive movie application to display titles, ratings, release years, and posters via Movie API integration. Features real-time search functionality with efficient API handling and a clean, responsive UI with optimized component-based design.",
    technologies: ["React.js", "Movie API", "JavaScript", "CSS"],
    liveUrl: null,
    githubUrl: "https://github.com/sabari-krishnan-2004/movie_land",
    image: "/movie_land_image.jpg",
    featured: true,
  },
  {
    id: 3,
    title: "Money Manager",
    description: "A full-stack budget tracking application for managing expenses and savings efficiently. Implemented MongoDB for secure data storage and React.js for intuitive visualization of spending trends with features for expense categorization and monthly summaries.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "CSS"],
    liveUrl: null,
    githubUrl: "https://github.com/sabari-krishnan-2004/money_manager",
    image: "/money_manager_image.jpg",
    featured: true,
  },
  {
    id: 4,
    title: "Birthday Rem",
    description: "A full-stack birthday reminder web application that automatically notifies users of upcoming birthdays via SMS. Implemented a NodeCron scheduler to check MongoDB daily and integrated the Twilio API for personalized reminder messages.",
    technologies: ["Node.js", "Express.js", "React.js", "MongoDB", "NodeCron", "Twilio", "JavaScript", "CSS"],
    liveUrl: null,
    githubUrl: "https://github.com/sabari-krishnan-2004/birthday-remainder",
    image: "/birthday_image.jpg",
    featured: true,
  },
  {
    id: 5,
    title: "Bubbly Talks",
    description: "A chat messenger app supporting personal, group, and community chats with hero animations to enhance user experience. Efficiently managed 15-20 user chats simultaneously with smooth transitions and synchronized display.",
    technologies: ["Flutter", "Firebase Cloud Firestore", "Firebase Authentication"],
    liveUrl: null,
    githubUrl: "https://github.com",
    featured: false,
  },
];

export const achievements = [
  "Built secure web applications with PHP and MySQL",
  "Developed full-stack applications using MERN stack",
  "Expertise in React.js and Next.js frontend development",
  "Experience with Firebase and real-time databases",
];
