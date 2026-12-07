import type { Race, SkillGroup, WorkExperience } from "./types";
import type { Dictionary } from "./content.vi";

// ============================================================
// 📝 ENGLISH CONTENT — must match the structure of content.vi.ts
// ============================================================
export const en: Dictionary = {
  profile: {
    name: "Don Phuoc",
    nickname: "Don Phuoc",
    verticalName: "DON.PHUOC",
    email: "nguyendonphuochusc@gmail.com",
    cvUrl: "#",
    logo: "/assets/logo.png",
  },

  socials: [
    { label: "Follow me on Facebook", href: "https://facebook.com/phuocdon25", icon: "facebook" },
    { label: "Here is my Github", href: "https://github.com/phuocdon25", icon: "github" },
    { label: "I'm also on LinkedIn", href: "https://www.linkedin.com/in/phuocdon25/", icon: "linkedin" },
  ],

  navItems: [
    { label: "About", href: "/about" },
    { label: "Experience", href: "/experience" },
    { label: "Skills", href: "/skills" },
    { label: "Blog", href: "/blog" },
    { label: "Hobbies", href: "/hobbies" },
    { label: "Contact", href: "/contact" },
  ],

  editorial: {
    home: "Home", journal: "Personal portfolio", signature: "Don Phuoc",
    tagline: "Personal portfolio",
    headline: "I’m", highlight: "Don Phuoc.",
    introduction: "I’m a Fullstack Developer with over 3 years of experience, starting in September 2023. Here you can learn about my work, experience, and interests.",
    read: "About me", meet: "Contact", illustration: "A little space of my own.",
    contents: "Explore", latest: "Recent posts", allPosts: "All posts", newest: "Latest post", readPost: "Keep reading",
    chapters: [
      { title: "Experience", text: "The companies I’ve worked at and the roles I’ve held.", href: "/experience" },
      { title: "Blog", text: "Posts about programming and technology.", href: "/blog" },
      { title: "Interests", text: "Things I enjoy outside of work.", href: "/hobbies" },
    ],
    footerHeading: "Get in touch", footerText: "You can reach me by email or through the social links below.",
    formNotice: "This form is a preview and does not send email yet. You can reach me directly at the address alongside it.",
    formPreview: "Form preview complete. This message has not been sent — please use email to get in touch.",
    contact: "Contact me", backTop: "Back to top", aboutNote: "Introduction", hobbyNote: "Outside of work", experienceNote: "Career", contactNote: "Contact information",
  },

  hero: {
    greetingLine1: "Hello,",
    greetingLine2: "a Fullstack Developer",
    subLines: ["I'll share", "knowledge and all the", "random little stories here"],
    hopeLines: ["Hope it brings", "everyone 'a little something'", "when you drop by"],
    ctaContact: "Contact me",
    ctaAbout: "About me",
    banners: ["/assets/banner.png", "/assets/banner1.png", "/assets/banner2.png", "/assets/banner3.png"],
  },

  about: {
    title: "A little about Phuoc",
    greeting: "Hi, I’m Don Phuoc",
    currentRole: "Fullstack Developer",
    introTemplate:
      "I’m a {current} with over 3 years of experience building web applications, starting in September 2023.",
    paragraphs: [
      "I studied at HUSC. My work covers both the frontend and backend of web applications.",
      "This website is where I share information about myself, my work, and my interests outside of work. I also share things I learn along the way.",
    ],
  },

  experience: {
    title: "Work Experience",
    intro: "The companies I’ve worked at, with my role and responsibilities at each one.",
    cvLabel: "View CV",
    workTitle: "Companies I’ve worked at",
    emptyTitle: "Company details coming soon",
    emptyText: "I’ll add details about each company and my work here.",
    skillsLabel: "Explore my skills",
    skillsText: "You can find the technologies I use on the Skills page.",
    work: [
      {
        company: "Kozocom VietNam",
        period: "09/2023 – Present",
        roles: [
          {
            title: "Fullstack Developer",
            period: "01/2024 – Present",
            description: "",
          },
          {
            title: "Fullstack Developer Intern",
            period: "09/2023 – 12/2023",
            description: "",
          },
        ],
      },
    ] as WorkExperience[],
  },

  skills: {
    title: "Skills",
    eyebrow: "Tech stack & Engineering skills",
    intro: "Tech stack and engineering skills for Fullstack Development: Frontend, Backend, Database, Security, DevOps, System Design, and AI Engineering.",
    draftNotice: "Skills draft · Suggested technologies under review",
    emptyTitle: "Skills coming soon",
    emptyText: "Technologies will be organized by category here.",
    indexLabel: "Skill categories",
    experienceLabel: "View work experience",
    groups: [
      {
        title: "Languages & Web Standards",
        description: "Programming languages, markup, stylesheets, and data formats.",
        technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python", "SQL", "Bash", "JSON"],
      },
      {
        title: "Frontend Frameworks & Libraries",
        description: "Component architecture, routing, state management, and form handling.",
        technologies: ["ReactJS", "Next.js", "Redux Toolkit", "Zustand", "TanStack Query", "React Hook Form"],
      },
      {
        title: "UI & UX Engineering",
        description: "Design systems, responsive layouts, accessibility, and frontend performance.",
        technologies: ["Tailwind CSS", "Sass", "Bootstrap", "Material UI", "Ant Design", "shadcn/ui", "Responsive Design", "Web Accessibility", "Core Web Vitals"],
      },
      {
        title: "Backend Engineering",
        description: "Backend frameworks, server runtimes, business logic, and coding principles.",
        technologies: ["Laravel", "Node.js", "Express.js", "NestJS", "FastAPI", "Django", "OOP", "SOLID"],
      },
      {
        title: "API & Integration",
        description: "API design, real-time communication, and third-party service integration.",
        technologies: ["REST API", "GraphQL", "WebSockets", "Server-Sent Events", "Webhooks", "OpenAPI", "Swagger", "gRPC", "API Versioning", "Rate Limiting"],
      },
      {
        title: "Database & ORM",
        description: "Relational and NoSQL databases, caching, schema design, and query optimization.",
        technologies: ["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Redis", "Elasticsearch", "Prisma", "Eloquent ORM", "Drizzle ORM", "Database Indexing", "Query Optimization", "Transactions"],
      },
      {
        title: "Authentication & Security",
        description: "Authentication, authorization, application security, and secret management.",
        technologies: ["OAuth 2.0", "OpenID Connect", "JWT", "RBAC", "Session Management", "CORS", "Content Security Policy", "CSRF Protection", "XSS Prevention", "SQL Injection Prevention", "Password Hashing", "Secrets Management"],
      },
      {
        title: "Testing & QA",
        description: "Unit, integration, and end-to-end testing with automated quality checks.",
        technologies: ["Unit Testing", "Integration Testing", "E2E Testing", "Vitest", "Jest", "PHPUnit", "Pest", "React Testing Library", "Playwright", "Cypress", "ESLint"],
      },
      {
        title: "Developer Tooling",
        description: "Version control, IDEs, package managers, build tools, and API clients.",
        technologies: ["Git", "GitHub", "GitLab", "VS Code", "PhpStorm", "Postman", "Insomnia", "Vite", "Webpack", "npm", "pnpm", "Composer"],
      },
      {
        title: "DevOps & CI/CD",
        description: "Containerization, orchestration, infrastructure as code, and deployment pipelines.",
        technologies: ["Docker", "Docker Compose", "Kubernetes", "Linux", "Nginx", "GitHub Actions", "GitLab CI/CD", "Terraform", "CI/CD Pipelines"],
      },
      {
        title: "Cloud & Observability",
        description: "Cloud platforms, application hosting, tracing, metrics, and monitoring.",
        technologies: ["AWS", "Vercel", "Cloudflare", "Supabase", "Firebase", "Sentry", "OpenTelemetry", "Grafana", "Prometheus", "Logging & Monitoring"],
      },
      {
        title: "Architecture & System Design",
        description: "Software architecture, distributed systems, messaging, and scalability.",
        technologies: ["Design Patterns", "Clean Architecture", "Domain-Driven Design", "System Design", "Microservices", "Event-Driven Architecture", "Caching Strategies", "Message Queues", "RabbitMQ", "Apache Kafka", "BullMQ"],
      },
      {
        title: "AI Coding & Automation",
        description: "AI coding assistants, agent workflows, and workflow automation.",
        technologies: ["Claude Code", "Cursor", "GitHub Copilot", "Windsurf", "Aider", "n8n"],
      },
      {
        title: "AI Engineering",
        description: "LLM integration, context engineering, agent orchestration, and streaming.",
        technologies: ["LLM APIs", "Vercel AI SDK", "LangChain", "LangGraph", "Prompt Engineering", "Context Engineering", "Structured Outputs", "Tool Calling", "Agent Workflows", "MCP", "Streaming Responses"],
      },
      {
        title: "RAG & AI Evaluation",
        description: "Retrieval pipelines, vector databases, evaluation, and AI security.",
        technologies: ["RAG", "Embeddings", "Vector Search", "pgvector", "Qdrant", "Pinecone", "Reranking", "AI Evaluation", "Prompt Injection Defense", "AI Guardrails"],
      },
      {
        title: "Engineering Practices",
        description: "Code quality, collaboration, technical communication, and delivery processes.",
        technologies: ["Code Review", "Refactoring", "Debugging", "Technical Documentation", "Agile / Scrum", "Requirements Analysis", "Problem Solving", "Technical Communication"],
      }
    ] as SkillGroup[],
  },

  blog: {
    publishedLabel: "Published",
    updatedLabel: "Updated",
    title: "Blog",
    subtitle: "Posts about programming, technology, and things I’ve learned.",
    headingLines: ["Everything I write", "is right here !"],
    emptyText: "No matching posts found, or nothing has been published yet.",
    backLabel: "Back",
  },

  hobbiesTitle: "Hobbies",
  hobbies: {
    description: "My interests and everyday moments outside of work.",
    emptyTitle: "Personal album coming soon",
    emptyText: "Photos of the activities I enjoy will appear here.",
    photoLabel: "Personal photo",
    openLabel: "View photo",
    closeLabel: "Close photo",
    previousLabel: "Previous photo",
    nextLabel: "Next photo",
  },
  guitar: {
    title: "Guitar",
    icon: "guitar",
    headingLines: ["The music nights", "I've taken part in"],
    description:
      "I'm passionate about playing guitar. Here are some photos from the music nights I've taken part in.",
    images: ["/assets/banner.png", "/assets/banner1.png", "/assets/banner2.png", "/assets/banner3.png"],
  },
  running: {
    title: "Running",
    icon: "run",
    headingLines: ["The races", "I've taken part in"],
    description:
      "Besides guitar, I'm also a runner. Below is a timeline of the races I've taken part in.",
    races: [
      { date: "2025-01-12", name: "Race name", distance: "21K", location: "Da Nang", result: "PR 1:55:00", images: ["/assets/banner.png", "/assets/banner1.png"] },
      { date: "2024-09-15", name: "Race name", distance: "10K", location: "Ho Chi Minh City", result: "52:30", images: ["/assets/banner2.png"] },
      { date: "2024-04-21", name: "Race name", distance: "5K", location: "Da Nang", result: "Finished" },
    ] as Race[],
  },

  contact: {
    title: "Contact me",
    bubbleLines: ["If there's anything you", "want to say, just ask here"],
    thanks: "Thank you everyone <3",
    formTitle: "Drop it here !",
    fields: {
      name: { label: "Your name", placeholder: "Enter your name here..." },
      email: { label: "Email", placeholder: "Enter your email here..." },
      phone: { label: "Phone number", placeholder: "Enter your phone number here..." },
      message: { label: "Message", placeholder: "Enter your message here..." },
    },
    submitLabel: "Send",
    successText: "Your message has been sent successfully. Thank you!",
  },

  footer: { text: "Don Phuoc’s personal portfolio" },
};
