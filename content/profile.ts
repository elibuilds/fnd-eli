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

export type Role = {
  title: string;
  period: string;
  highlights: string[];
  tags: string[];
};

/** One frame per company; a company you've worked at more than once lists
 *  every role, newest first. Add `href` to link the company name. */
export type Experience = {
  company: string;
  href?: string;
  roles: Role[];
};

export const experience: Experience[] = [
  {
    company: "Comm Errands",
    href: undefined, // TODO: Comm Errands link
    roles: [
      {
        title: "Website Manager",
        period: "10/2026 – Present",
        highlights: [
          "Manage the agency's WordPress site, covering responsive design, technical optimization and ongoing maintenance.",
          "Improve search visibility and site health through SEO updates, web analytics tracking and troubleshooting with the wider team.",
        ],
        tags: ["WordPress", "SEO", "Web analytics"],
      },
      {
        title: "Software Engineer Intern",
        period: "10/2025 – 12/2025",
        highlights: [
          "Built a Shopify storefront end to end, including Liquid theme customization, app integrations and payment gateway setup.",
          "Implemented a FastAPI server handling authentication and session tracking for an insights reporting dashboard.",
          "Developed a Python pipeline that retrieves performance metrics from the Meta Insights Graph API and transforms them into structured JSON.",
        ],
        tags: ["Shopify", "Liquid", "FastAPI", "Python", "Meta Graph API"],
      },
    ],
  },
  {
    company: "Zentrio Solutions",
    href: undefined, // TODO: Zentrio Solutions link
    roles: [
      {
        title: "Software Development Intern",
        period: "09/2026 – 11/2026",
        highlights: [
          "Built and integrated frontend features for a startup CRM application as part of a cross-functional remote team.",
          "Supported teammates with Git and GitHub workflows, pull request reviews and version control troubleshooting.",
        ],
        tags: ["Frontend", "Git", "GitHub"],
      },
    ],
  },
  {
    company: "Roveb",
    href: undefined, // TODO: Roveb link
    roles: [
      {
        title: "Freelance Full-Stack Developer",
        period: "01/2026 – Present",
        highlights: [
          "Architected and deployed a high-performance portfolio website, fully responsive across mobile, tablet and desktop.",
          "Manage the full project lifecycle, from wireframes and stakeholder requirements through deployment and ongoing maintenance.",
        ],
        tags: ["Full-stack", "Responsive design", "Client delivery"],
      },
    ],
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
