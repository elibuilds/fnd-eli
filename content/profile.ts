// Single source of truth for all site copy. Edit text here, not in components.

export const site = {
  name: "buildwitheli",
  url: "https://buildwitheli.com", // TODO: confirm final domain
};

export const profile = {
  name: "Prince Elikplim Amuzu",
  shortName: "Eli",
  role: "Software Engineer",
  tagline:
    "I build fast, reliable web applications and AI agents, from the interface people use to the APIs, data and automation behind it.",
  openToWork: true,
  email: "elik.amuzu@gmail.com",
  resume: "/Prince-Elikplim-Amuzu-CV.pdf",
  location: "Accra, Ghana",
  socials: [
    { label: "GitHub", href: "https://github.com/elibuilds" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/prince-elikplim-amuzu",
    },
  ],
};

export const education = {
  degree: "BSc. Computer Science, Minor in Mathematics",
  school: "University of Ghana",
  period: "02/2024 – Present",
  location: "Accra, Ghana",
  coursework: [
    "Software Engineering",
    "Data Structures and Algorithms",
    "Linear Algebra",
    "Introductory Computational Mathematics",
    "Discrete Mathematics",
    "Intro to Artificial Intelligence",
  ],
};

export const about = {
  heading: " ",
  body: "I'm a software engineer and Computer Science student at the University of Ghana, with a minor in Mathematics. I work across the stack, from React and Next.js on the front end to FastAPI and Node.js on the back end, and I've been building autonomous AI agents with the AWS Strands Agents SDK. I currently manage the web presence of Comm Errands, a digital marketing agency, where I handle site performance, SEO and analytics.",
};

export const stack = [
  { group: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "React Native"] },
  { group: "Backend", items: ["FastAPI", "Node.js", "Supabase", "MongoDB"] },
  { group: "AI", items: ["AWS Strands Agents SDK"] },
  {
    group: "Tools & platforms",
    items: [
      "Git",
      "Docker",
      "Vercel",
      "Render",
      "Figma",
      "Shopify",
      "WordPress",
      "cPanel",
    ],
  },
];

export const services = [
  {
    title: "AI agents",
    description:
      "Autonomous agents built with the AWS Strands Agents SDK, with workflows that handle discovery, matching and task coordination on their own.",
  },
  {
    title: "Web development",
    description:
      "Responsive websites and storefronts built with Next.js, React and Shopify, designed to load fast on every device.",
  },
  {
    title: "Backend & data",
    description:
      "FastAPI and Node.js services for authentication and session tracking, and Python pipelines that turn API data, like Meta's Graph API, into structured data for reporting.",
  },
  {
    title: "Site management & SEO",
    description:
      "Ongoing maintenance, technical SEO and analytics tracking that keep sites healthy and visible.",
  },
];

export const contact = {
  heading: "Got a project in mind?",
  availability: "I'm currently open to new roles and freelance work.",
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  href?: string;
  highlights: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "Comm Errands",
    role: "Website Manager",
    period: "10/2026 – Present",
    highlights: [
      "Oversee WordPress site management, responsive web design, and ongoing technical optimization for a digital marketing agency.",
      "Drive search visibility and site health through SEO updates, web analytics tracking, and collaborative troubleshooting.",
    ],
    tags: ["WordPress", "SEO", "Analytics"],
  },
  {
    company: "Zentrio Solutions",
    role: "Software Development Intern",
    period: "09/2026 – 11/2026",
    highlights: [
      "Built and integrated frontend features for a startup CRM application in a cross-functional remote team.",
      "Supported teammates with Git/GitHub practices, PR reviews, and version control troubleshooting.",
    ],
    tags: ["Frontend", "CRM", "Git"],
  },
  {
    company: "Roveb",
    role: "Freelance Full-Stack Developer",
    period: "01/2026 – Present",
    href: undefined, // TODO: Roveb link
    highlights: [
      "Architecting and deploying a high-performance portfolio website with fully responsive design across mobile, tablet, and desktop.",
      "Managing the full project lifecycle, from wireframing and stakeholder requirement gathering to deployment and ongoing maintenance.",
    ],
    tags: ["Full-Stack", "Responsive Design", "Client Work"],
  },
  {
    company: "Comm Errands",
    role: "Software Engineer Intern",
    period: "10/2025 – 12/2025",
    highlights: [
      "Engineered a fully functional Shopify storefront, including Liquid theme customization, app integrations, and payment gateway setup.",
      "Implemented a FastAPI server to handle authentication and session tracking for an insights reporting dashboard.",
      "Developed a Python data pipeline to retrieve and transform performance metrics from the Meta Insights Graph API into actionable JSON.",
    ],
    tags: ["Shopify", "Liquid", "FastAPI", "Python"],
  },
];

export type Project = {
  title: string;
  context: string;
  period?: string;
  href?: string;
  description: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Autonomous Food Rescue AI Agent",
    context: "Agents for Humans Hackathon · Good Neighbor Track",
    href: undefined, // TODO: repo link if public
    description: [
      "Engineered an autonomous, hyper-local food rescue agent using the AWS Strands Agents SDK to streamline coordination and reduce food waste.",
      "Designed agentic workflows to automate discovery, matching, and task orchestration for community-focused food rescue operations.",
    ],
    tags: ["AWS Strands Agents SDK", "AI Agents", "Agentic Workflows"],
  },
  {
    title: "Hospital Resource Allocation",
    context: "Linear Algebra Coursework",
    period: "02/2026 – 04/2026",
    description: [
      "Developed a Python optimization model using linear programming and matrices (Ax ≤ b) to streamline departmental resource allocation such as beds and staff, applying linear algebra to a real-world operations research problem.",
    ],
    tags: ["Python", "Linear Programming", "Linear Algebra"],
  },
];

export const sections = [
  { id: "about", label: "About", scene: "Scene 01" },
  { id: "services", label: "What I Do", scene: "Scene 02" },
  { id: "experience", label: "Filmography", scene: "Scene 03" },
  { id: "projects", label: "Now Showing", scene: "Scene 04" },
  { id: "contact", label: "Post-Credits", scene: "Scene 05" },
] as const;
