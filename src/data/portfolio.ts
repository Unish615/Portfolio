export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  badge: string;
  accent: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    iconName: string;
  }[];
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  iconName: string;
  points: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  description: string;
  tags: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  note?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    logoName: string;
    title: string;
    subtitle: string;
    availability: string;
    heroHeading: string;
    heroSubheading: string;
    heroDescription: string;
    intro: string;
    photoUrl: string;
    about: {
      paragraphs: string[];
      details: {
        education: string;
        college: string;
        year: string;
        location: string;
        careerGoal: string;
        phone: string;
      };
    };
    location: string;
    phone: string;
    email: string;
    resumeUrl: string;
    socials: {
      github: string;
      linkedin: string;
      email: string;
      phoneUrl: string;
    };
  };
  skills: SkillCategory[];
  projects: Project[];
  capabilities: Capability[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Unish Gautam",
    logoName: "UNISH.",
    title: "Entry-Level Junior Developer",
    subtitle: "Second-Year BSc (Hons) Computing Student",
    availability: "AVAILABLE FOR FULL-TIME WORK & REMOTE OPPORTUNITIES",
    heroHeading: "Hi, I'm Unish Gautam.",
    heroSubheading: "Entry-Level Junior Developer & Computing Student",
    heroDescription:
      "Second-year BSc (Hons) Computing student seeking an entry-level Junior Developer role. Has foundational knowledge of JavaScript, React.js, Node.js, Python, Java and SQL, with hands-on experience creating and deploying personal web projects. Uses AI-assisted development tools to prototype and build projects, and is keen to contribute to a development team, learn engineering best practices and improve through feedback.",
    intro:
      "Second-year BSc (Hons) Computing student seeking an entry-level Junior Developer role with hands-on experience creating and deploying personal web projects.",
    photoUrl: "/profile.png",
    about: {
      paragraphs: [
        "I'm a second-year BSc (Hons) Computing student at Softwarica College seeking an entry-level Junior Developer role.",
        "I possess foundational knowledge of JavaScript, React.js, Node.js, Python, Java, and SQL, with hands-on experience creating and deploying personal web projects on platforms like Vercel.",
        "I actively use AI-assisted development tools to prototype, iterate, and build projects. I am eager to contribute to an engineering team, adopt development best practices, and continuously improve through feedback. Available for full-time work, including remote opportunities.",
      ],
      details: {
        education: "BSc (Hons) Computing",
        college: "Softwarica College",
        year: "Second Year (2025 – Present)",
        location: "Kathmandu, Nepal",
        careerGoal: "Junior Developer / Full-Stack Engineer",
        phone: "+977 9824015175",
      },
    },
    location: "Kathmandu, Nepal",
    phone: "+977 9824015175",
    email: "unishgautam07@gmail.com",
    resumeUrl: "/Unish_Gautam_CV.pdf",
    socials: {
      github: "https://github.com/Unish615",
      linkedin: "https://linkedin.com/in/unish-gautam-735721375/",
      email: "mailto:unishgautam07@gmail.com",
      phoneUrl: "tel:+9779824015175",
    },
  },

  skills: [
    {
      category: "Programming",
      description: "Core programming languages studied in coursework and personal builds.",
      skills: [
        { name: "JavaScript", iconName: "Sparkles" },
        { name: "Python", iconName: "Code" },
        { name: "Java", iconName: "Cpu" },
      ],
    },
    {
      category: "Frontend",
      description: "Building responsive and accessible component-driven interfaces.",
      skills: [
        { name: "React.js", iconName: "Layers" },
        { name: "HTML", iconName: "Code" },
        { name: "CSS", iconName: "Palette" },
      ],
    },
    {
      category: "Backend & Database",
      description: "Foundational backend knowledge and relational data schemas.",
      skills: [
        { name: "Node.js (Foundational)", iconName: "Server" },
        { name: "MySQL", iconName: "Database" },
        { name: "Basic SQL", iconName: "Database" },
      ],
    },
    {
      category: "Tools & Workflow",
      description: "Version tracking, modern deployment platforms, and AI tooling.",
      skills: [
        { name: "Git", iconName: "GitBranch" },
        { name: "GitHub", iconName: "GitBranch" },
        { name: "Vercel", iconName: "Globe" },
        { name: "AI-Assisted Dev", iconName: "Sparkles" },
      ],
    },
  ],

  projects: [
    {
      id: "report-analyzer",
      title: "Report Analyzer",
      tagline: "AI-Assisted Medical Report Parsing Application",
      description:
        "An AI-assisted project intended to analyze medical reports provided by doctors and help users understand the information in them. Source code is available on GitHub.",
      tech: ["JavaScript", "Node.js", "AI-Assisted Tools", "GitHub"],
      githubUrl: "https://github.com/Unish615/Report_analizer",
      badge: "GitHub Repository",
      accent: "#8B5CF6",
      highlights: [
        "Designed to help patients understand complex medical report documentation",
        "Uses AI-assisted development tools to prototype and parse health information",
        "Open-source repository structured and maintained on GitHub",
      ],
    },
    {
      id: "skincare-nyoria",
      title: "Skincare Nyoria",
      tagline: "E-Commerce & Digital Experience Web Application",
      description:
        "A personal web project built and deployed on Vercel. Demonstrates practical website development and deployment experience.",
      tech: ["React.js", "HTML", "CSS", "Vercel"],
      liveUrl: "https://skincare-nyoria.vercel.app",
      badge: "Live on Vercel",
      accent: "#06B6D4",
      highlights: [
        "A skincare-focused web application with a modern and user-friendly digital experience",
        "Demonstrates practical end-to-end web deployment experience",
        "Responsive interface tested across mobile and desktop viewports",
      ],
    },
    {
      id: "current-web-project",
      title: "Current Web Project",
      tagline: "Frontend Development in Active Progress",
      description:
        "A web project currently in progress, with a live Vercel preview.",
      tech: ["React.js", "JavaScript", "HTML", "CSS", "Vercel"],
      liveUrl: "https://frontend-snowy-ten-20.vercel.app",
      badge: "In Progress Preview",
      accent: "#10B981",
      highlights: [
        "Active software project dedicated to sharpening real-world frontend skills",
        "Continuous iteration and testing on live staging with Vercel",
        "Focus on component reusability, layout consistency, and performance",
      ],
    },
  ],

  capabilities: [
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Building responsive and user-friendly web interfaces.",
      iconName: "Layout",
      points: [
        "React.js component development with clean separation of concerns",
        "Semantic HTML5 & modern responsive CSS styling",
        "Interactive UI prototyping using AI-assisted engineering tools",
      ],
    },
    {
      id: "web-apps",
      title: "Web Application Development",
      description: "Developing functional web applications using modern technologies.",
      iconName: "Code2",
      points: [
        "Translating concepts and wireframes into live deployed websites",
        "Deploying and managing production applications on Vercel",
        "Collaborative version control workflows using Git and GitHub",
      ],
    },
    {
      id: "backend",
      title: "Backend & Database",
      description: "Foundational backend services, SQL queries, and API structures.",
      iconName: "Server",
      points: [
        "Foundational Node.js routing and server-side logic",
        "MySQL and basic SQL relational schema design",
        "Understanding how frontend and backend technologies integrate",
      ],
    },
  ],

  education: [
    {
      period: "2025 – Present",
      degree: "BSc (Hons) Computing",
      institution: "Softwarica College",
      location: "Kathmandu, Nepal",
      description:
        "Second-year Computing student focusing on foundational knowledge of JavaScript, React.js, Node.js, Python, Java, SQL, and modern software engineering practices.",
      tags: ["Second Year", "Computing", "JavaScript", "React.js", "Java", "Python", "SQL"],
    },
    {
      period: "Prior",
      degree: "+2 Science",
      institution: "Higher Secondary Education",
      location: "Nepal",
      description:
        "Comprehensive science curriculum emphasizing mathematics, logic, and analytical problem-solving foundation.",
      tags: ["Science", "Mathematics", "Analytical Skills"],
    },
  ],

  certifications: [
    {
      title: "Web Design Certificate",
      issuer: "Certified Web Design Program",
      note: "Modern web layout principles, HTML/CSS structure, and UI responsiveness",
    },
    {
      title: "Social Media Marketing Certificate",
      issuer: "Broadway Infosys",
      note: "Conducted at Softwarica College",
    },
  ],
};
