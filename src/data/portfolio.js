// ============================================================
//  PORTFOLIO DATA  —  Edit all [[FILL]] fields with your info
// ============================================================
import heroImg from "../assets/hero.png";

export const personal = {
  name: "SURYA VIJAYAKUMAR",
  nameShort: "SURYA",
  initials: "SV",
  role: "Full-Stack Developer",
  headline: "Building Clean, Scalable Web Applications",
  subheadline: "Passionate about crafting elegant solutions with modern web technologies.",
  email: "suryavijaykumar46@gmail.com", // [[FILL]]
  resumePath: "/resume.pdf",
  heroImage: heroImg, // swap import with ./assets/hero.jpg when ready
  aboutImage: heroImg, // swap import with ./assets/about.jpg when ready
};

export const socials = {
  github: "https://github.com/Surya21-art",
  linkedin: "https://www.linkedin.com/in/surya-vijayakumar2006/",
  leetcode: "https://leetcode.com/u/surya6360/",
};

export const stats = [
  { label: "CGPA", value: "8.3" },            // e.g. "8.5 / 10"
  { label: "INTERNSHIPS", value: "1" },     // e.g. "2"
  // Add or remove entries freely
];

// ============================================================
//  SKILLS
// ============================================================
export const skills = [
  {
    category: "PROGRAMMING",
    items: ["Java", "JavaScript","C++"],
    highlight: "Java", // shown prominently
  },
  {
    category: "FRONTEND",
    items: ["React", "HTML5", "CSS3"],
  },
  {
    category: "BACKEND",
    items: ["Spring Boot"],
  },
  {
    category: "DATABASES",
    items: ["MySQL", "MongoDB", "Firebase"],
  },
  {
    category: "AUTHENTICATION",
    items: ["JWT", "OAuth 2.0", "Firebase Auth"],
  },
  {
    category: "TOOLS",
    items: ["Git", "GitHub", "VS Code", "Swagger", "Maven"],
  },
  {
    category: "CORE CS",
    items: ["Data Structures", "Algorithms", "OOP", "DBMS", "OS"],
  },
];

// ============================================================
//  WHAT I BUILD  (Services)
// ============================================================
export const services = [
  {
    id: "01",
    title: "Problem Solving",
    description:
      "Practicing Data Structures and Algorithms consistently to strengthen analytical thinking.",
    icon: "Brain",
  },
  {
    id: "02",
    title: "Frontend Development",
    description:
      "Building responsive, clean, and accessible web interfaces with React.",
    icon: "Monitor",
  },
  {
    id: "03",
    title: "Backend Development",
    description:
      "Designing RESTful APIs and server-side applications with Spring Boot.",
    icon: "Server",
  },
  {
    id: "04",
    title: "Full-Stack Applications",
    description:
      "Connecting frontend interfaces, backend services, and databases end-to-end.",
    icon: "Layers",
  },
  {
    id: "05",
    title: "Cloud Computing",
    description:
      "Exploring cloud-native architectures, deployment workflows, and scalable web hosting.",
    icon: "Cloud",
  },
  {
    id: "06",
    title: "Databases & Security",
    description:
      "Managing MySQL, MongoDB, and Firebase with secure JWT and OAuth 2.0 auth.",
    icon: "Shield",
  },
];

// ============================================================
//  PROJECTS
// ============================================================
// Replace placeholder values with your real project data.
// Set liveUrl to null if there is no live deployment.
export const projects = [
  {
    id: 1,
    title: "Project One",           // [[FILL]]
    description: "Short description of what this project does and the problem it solves.", // [[FILL]]
    github: "https://github.com/Surya21-art/PROJECT_1_REPO", // [[FILL exact repo URL]]
    liveUrl: null,                  // [[FILL or leave null]]
    tags: [],                       // [[FILL tech used, optional]]
    image: null,
  },
  {
    id: 2,
    title: "Project Two",           // [[FILL]]
    description: "Short description of what this project does and the problem it solves.", // [[FILL]]
    github: "https://github.com/Surya21-art/PROJECT_2_REPO", // [[FILL exact repo URL]]
    liveUrl: null,
    tags: [],
    image: null,
  },
  {
    id: 3,
    title: "Project Three",         // [[FILL]]
    description: "Short description of what this project does and the problem it solves.", // [[FILL]]
    github: "https://github.com/Surya21-art/PROJECT_3_REPO", // [[FILL exact repo URL]]
    liveUrl: null,
    tags: [],
    image: null,
  },
  // Add more projects as needed
];

// ============================================================
//  EXPERIENCE / INTERNSHIPS
// ============================================================
// Remove items or the entire array if you have no experience yet.
export const experience = [
  // {
  //   id: "01",
  //   company: "Company Name",        // [[FILL]]
  //   role: "Role Title",             // [[FILL]]
  //   duration: "MMM YYYY – MMM YYYY",// [[FILL]]
  //   mode: "Remote / Hybrid / On-site", // [[FILL or remove]]
  //   description: "Short, factual description of what you did.", // [[FILL]]
  // },
];

// ============================================================
//  EDUCATION
// ============================================================
export const education = [
  {
    degree: "B.E",
    department: "ComputerScience And Engineering",
    institution: "Sri Krishna College of Engineering And Technolgy",
    location: "Coimbatore",
    duration: "2024-2028",
    cgpa: "8.3",
  },
];

// ============================================================
//  LEETCODE
// ============================================================
export const leetcode = {
  username: "surya6360",
  profileUrl: "https://leetcode.com/u/surya6360/",
  // Public CORS-friendly proxy endpoint
  apiEndpoint: "https://leetcode-api-faisalshohag.vercel.app/", // {username} appended
  // Fallback if above is unavailable
  fallbackEndpoint: "https://alfa-leetcode-api.onrender.com/", // {username}/solved appended
};

// ============================================================
//  CERTIFICATIONS
// ============================================================
// Add as many as you like. certificateUrl is optional (set to null if unavailable).
export const certifications = [
  // {
  //   title: "Certificate Title",    // [[FILL]]
  //   issuer: "Issuing Body",        // [[FILL]]
  //   date: "MMM YYYY",              // [[FILL]]
  //   grade: null,                   // [[FILL or null]]
  //   certificateUrl: null,          // [[FILL or null]]
  //   category: "CATEGORY",          // [[FILL e.g. "CLOUD", "WEB", "DSA"]]
  // },
];

// ============================================================
//  EMAILJS CONTACT FORM
// ============================================================
// Copy .env.example → .env.local and fill in your real values.
export const emailConfig = {
  serviceId: import.meta.env?.VITE_EMAILJS_SERVICE_ID || "",
  templateId: import.meta.env?.VITE_EMAILJS_TEMPLATE_ID || "",
  publicKey: import.meta.env?.VITE_EMAILJS_PUBLIC_KEY || "",
};

// ============================================================
//  NAV LINKS
// ============================================================
export const navLinks = [
  { label: "HOME", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "EDUCATION", href: "#education" },
  { label: "CERTIFICATIONS", href: "#certifications" },
  { label: "CONTACT", href: "#contact" },
];

