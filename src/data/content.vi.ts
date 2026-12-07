import type { Race, SkillGroup, WorkExperience } from "./types";

// ============================================================
// 📝 NỘI DUNG TIẾNG VIỆT
// Cấu trúc này = "khuôn" (Dictionary). File content.en.ts phải
// có đúng cùng cấu trúc (chỉ khác chữ).
// ============================================================
export const vi = {
  // ---------- Thông tin cá nhân ----------
  profile: {
    name: "Đôn Phước",
    nickname: "Đôn Phước",
    verticalName: "ĐÔN.PHƯỚC",
    email: "nguyendonphuochusc@gmail.com",
    cvUrl: "#",
    logo: "/assets/logo.png",
  },

  // ---------- Mạng xã hội ----------
  socials: [
    { label: "Theo dõi tui trên Facebook", href: "https://facebook.com/phuocdon25", icon: "facebook" },
    { label: "Còn đây là Github của tui", href: "https://github.com/phuocdon25", icon: "github" },
    { label: "Ngoài ra tui còn có LinkedIn", href: "https://www.linkedin.com/in/phuocdon25/", icon: "linkedin" },
  ],

  // ---------- Menu (href KHÔNG kèm locale — sẽ tự thêm) ----------
  navItems: [
    { label: "Về mình", href: "/about" },
    { label: "Kinh nghiệm", href: "/experience" },
    { label: "Kỹ năng", href: "/skills" },
    { label: "Bài viết", href: "/blog" },
    { label: "Sở thích", href: "/hobbies" },
    { label: "Kết nối", href: "/contact" },
  ],

  editorial: {
    home: "Trang chủ", journal: "Portfolio cá nhân", signature: "Đôn Phước",
    tagline: "Portfolio cá nhân",
    headline: "Mình là", highlight: "Đôn Phước.",
    introduction: "Mình là Fullstack Developer với hơn 3 năm kinh nghiệm, bắt đầu từ tháng 9/2023. Đây là nơi mình giới thiệu về công việc, kinh nghiệm và sở thích của mình.",
    read: "Tìm hiểu về mình", meet: "Liên hệ", illustration: "Một góc riêng của mình.",
    contents: "Tìm hiểu thêm", latest: "Bài viết mới", allPosts: "Tất cả bài viết", newest: "Bài mới nhất", readPost: "Đọc tiếp",
    chapters: [
      { title: "Kinh nghiệm", text: "Các công ty và công việc mình đã đảm nhận.", href: "/experience" },
      { title: "Bài viết", text: "Chia sẻ về lập trình và công nghệ.", href: "/blog" },
      { title: "Sở thích", text: "Những hoạt động mình yêu thích ngoài công việc.", href: "/hobbies" },
    ],
    footerHeading: "Kết nối với mình", footerText: "Bạn có thể liên hệ với mình qua email hoặc các mạng xã hội bên dưới.",
    formNotice: "Form này đang ở chế độ xem thử và chưa gửi email. Bạn có thể liên hệ trực tiếp qua địa chỉ bên cạnh.",
    formPreview: "Bạn đã xem thử form thành công. Tin nhắn này chưa được gửi — hãy dùng email để liên hệ với mình nhé.",
    contact: "Liên hệ", backTop: "Về đầu trang", aboutNote: "Giới thiệu", hobbyNote: "Ngoài công việc", experienceNote: "Hành trình làm việc", contactNote: "Thông tin liên hệ",
  },

  // ---------- Hero ----------
  hero: {
    greetingLine1: "Chào bạn,",
    greetingLine2: "một Fullstack Developer",
    subLines: ["Tui sẽ chia sẻ", "kiến thức và những câu", "chuyện linh tinh ở đây"],
    hopeLines: ["Hi vọng sẽ giúp", "mọi người 'một chút gì đó'", "khi đến đây"],
    ctaContact: "Kết nối",
    ctaAbout: "Về mình",
    banners: ["/assets/banner.png", "/assets/banner1.png", "/assets/banner2.png", "/assets/banner3.png"],
  },

  // ---------- Về mình ----------
  about: {
    title: "Một chút về Phước",
    greeting: "Chào, mình là Đôn Phước",
    currentRole: "Fullstack Developer",
    introTemplate:
      "Mình là {current} với hơn 3 năm kinh nghiệm phát triển ứng dụng web, bắt đầu từ tháng 9/2023.",
    paragraphs: [
      "Mình học tại HUSC. Công việc của mình bao gồm cả frontend và backend trong quá trình phát triển ứng dụng web.",
      "Website này là nơi mình giới thiệu về bản thân, công việc và những sở thích ngoài giờ làm. Mình cũng chia sẻ thêm về những điều học được trong quá trình làm việc.",
    ],
  },

  // ---------- Kinh nghiệm ----------
  experience: {
    title: "Kinh nghiệm làm việc",
    intro: "Các công ty mình đã làm việc, cùng vai trò và công việc tại mỗi nơi.",
    cvLabel: "Xem CV",
    workTitle: "Các công ty đã làm việc",
    emptyTitle: "Thông tin công ty đang được cập nhật",
    emptyText: "Mình sẽ bổ sung chi tiết về từng công ty và công việc tại đây.",
    skillsLabel: "Xem kỹ năng",
    skillsText: "Các công nghệ mình sử dụng được tổng hợp trong trang Kỹ năng.",
    work: [
      {
        company: "Kozocom VietNam",
        period: "09/2023 – Hiện tại",
        roles: [
          {
            title: "Fullstack Developer",
            period: "01/2024 – Hiện tại",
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
    title: "Kỹ năng",
    eyebrow: "Tech stack & Engineering skills",
    intro: "Tech stack và engineering skills cho Fullstack Development: Frontend, Backend, Database, Security, DevOps, System Design và AI Engineering.",
    draftNotice: "Bản nháp kỹ năng · Danh sách gợi ý đang chọn lọc",
    emptyTitle: "Danh sách kỹ năng đang được cập nhật",
    emptyText: "Các công nghệ sẽ được sắp xếp theo từng nhóm tại đây.",
    indexLabel: "Danh m\u1ee5c k\u1ef9 n\u0103ng",
    experienceLabel: "Xem kinh nghiệm làm việc",
    groups: [
      {
        title: "Languages & Web Standards",
        description: "Programming languages, markup, stylesheet và data format.",
        technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python", "SQL", "Bash", "JSON"],
      },
      {
        title: "Frontend Frameworks & Libraries",
        description: "Component architecture, routing, state management và form handling.",
        technologies: ["ReactJS", "Next.js", "Redux Toolkit", "Zustand", "TanStack Query", "React Hook Form"],
      },
      {
        title: "UI & UX Engineering",
        description: "Design system, responsive layout, accessibility và frontend performance.",
        technologies: ["Tailwind CSS", "Sass", "Bootstrap", "Material UI", "Ant Design", "shadcn/ui", "Responsive Design", "Web Accessibility", "Core Web Vitals"],
      },
      {
        title: "Backend Engineering",
        description: "Backend framework, server runtime, business logic và coding principles.",
        technologies: ["Laravel", "Node.js", "Express.js", "NestJS", "FastAPI", "Django", "OOP", "SOLID"],
      },
      {
        title: "API & Integration",
        description: "API design, real-time communication và tích hợp third-party service.",
        technologies: ["REST API", "GraphQL", "WebSockets", "Server-Sent Events", "Webhooks", "OpenAPI", "Swagger", "gRPC", "API Versioning", "Rate Limiting"],
      },
      {
        title: "Database & ORM",
        description: "Relational/NoSQL database, caching, schema design và query optimization.",
        technologies: ["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Redis", "Elasticsearch", "Prisma", "Eloquent ORM", "Drizzle ORM", "Database Indexing", "Query Optimization", "Transactions"],
      },
      {
        title: "Authentication & Security",
        description: "Authentication, authorization, application security và secret management.",
        technologies: ["OAuth 2.0", "OpenID Connect", "JWT", "RBAC", "Session Management", "CORS", "Content Security Policy", "CSRF Protection", "XSS Prevention", "SQL Injection Prevention", "Password Hashing", "Secrets Management"],
      },
      {
        title: "Testing & QA",
        description: "Unit, integration và end-to-end testing với automated quality checks.",
        technologies: ["Unit Testing", "Integration Testing", "E2E Testing", "Vitest", "Jest", "PHPUnit", "Pest", "React Testing Library", "Playwright", "Cypress", "ESLint"],
      },
      {
        title: "Developer Tooling",
        description: "Version control, IDE, package manager, build tool và API client.",
        technologies: ["Git", "GitHub", "GitLab", "VS Code", "PhpStorm", "Postman", "Insomnia", "Vite", "Webpack", "npm", "pnpm", "Composer"],
      },
      {
        title: "DevOps & CI/CD",
        description: "Containerization, orchestration, infrastructure as code và deployment pipeline.",
        technologies: ["Docker", "Docker Compose", "Kubernetes", "Linux", "Nginx", "GitHub Actions", "GitLab CI/CD", "Terraform", "CI/CD Pipelines"],
      },
      {
        title: "Cloud & Observability",
        description: "Cloud platform, application hosting, tracing, metrics và monitoring.",
        technologies: ["AWS", "Vercel", "Cloudflare", "Supabase", "Firebase", "Sentry", "OpenTelemetry", "Grafana", "Prometheus", "Logging & Monitoring"],
      },
      {
        title: "Architecture & System Design",
        description: "Software architecture, distributed systems, messaging và scalability.",
        technologies: ["Design Patterns", "Clean Architecture", "Domain-Driven Design", "System Design", "Microservices", "Event-Driven Architecture", "Caching Strategies", "Message Queues", "RabbitMQ", "Apache Kafka", "BullMQ"],
      },
      {
        title: "AI Coding & Automation",
        description: "AI coding assistant, agent workflow và workflow automation.",
        technologies: ["Claude Code", "Cursor", "GitHub Copilot", "Windsurf", "Aider", "n8n"],
      },
      {
        title: "AI Engineering",
        description: "LLM integration, context engineering, agent orchestration và streaming.",
        technologies: ["LLM APIs", "Vercel AI SDK", "LangChain", "LangGraph", "Prompt Engineering", "Context Engineering", "Structured Outputs", "Tool Calling", "Agent Workflows", "MCP", "Streaming Responses"],
      },
      {
        title: "RAG & AI Evaluation",
        description: "Retrieval pipeline, vector database, evaluation và AI security.",
        technologies: ["RAG", "Embeddings", "Vector Search", "pgvector", "Qdrant", "Pinecone", "Reranking", "AI Evaluation", "Prompt Injection Defense", "AI Guardrails"],
      },
      {
        title: "Engineering Practices",
        description: "Code quality, collaboration, technical communication và delivery process.",
        technologies: ["Code Review", "Refactoring", "Debugging", "Technical Documentation", "Agile / Scrum", "Requirements Analysis", "Problem Solving", "Technical Communication"],
      }
    ] as SkillGroup[],
  },

  // ---------- Blog ----------
  blog: {
    publishedLabel: "Đăng ngày",
    updatedLabel: "Cập nhật",
    title: "Bài viết",
    subtitle: "Chia sẻ về lập trình, công nghệ và những điều mình học được.",
    headingLines: ["Những gì tui viết", "đều ở đây !"],
    emptyText: "Không tìm thấy bài viết nào phù hợp hoặc chưa được đăng tải.",
    backLabel: "Quay lại",
  },

  // ---------- Sở thích ----------
  hobbiesTitle: "Sở thích",
  hobbies: {
    description: "Những sở thích và khoảnh khắc đời thường của mình ngoài công việc.",
    emptyTitle: "Album cá nhân đang được cập nhật",
    emptyText: "Một vài hình ảnh về những hoạt động mình yêu thích sẽ xuất hiện ở đây.",
    photoLabel: "Ảnh cá nhân",
    openLabel: "Xem ảnh",
    closeLabel: "Đóng ảnh",
    previousLabel: "Ảnh trước",
    nextLabel: "Ảnh tiếp theo",
  },
  guitar: {
    title: "Guitar",
    icon: "guitar",
    headingLines: ["Những đêm nhạc", "tui đã tham gia"],
    description:
      "Tui là một người đam mê chơi guitar. Đây là những hình ảnh của các đêm nhạc mà tui đã tham gia.",
    images: ["/assets/banner.png", "/assets/banner1.png", "/assets/banner2.png", "/assets/banner3.png"],
  },
  running: {
    title: "Running",
    icon: "run",
    headingLines: ["Các cuộc đua", "tui đã tham gia"],
    description:
      "Bên cạnh guitar, tui còn là một runner. Dưới đây là mốc thời gian các cuộc đua mà tui đã tham gia.",
    races: [
      { date: "2025-01-12", name: "Tên giải chạy", distance: "21K", location: "Đà Nẵng", result: "PR 1:55:00", images: ["/assets/banner.png", "/assets/banner1.png"] },
      { date: "2024-09-15", name: "Tên giải chạy", distance: "10K", location: "Hồ Chí Minh", result: "52:30", images: ["/assets/banner2.png"] },
      { date: "2024-04-21", name: "Tên giải chạy", distance: "5K", location: "Đà Nẵng", result: "Hoàn thành" },
    ] as Race[],
  },

  // ---------- Liên hệ ----------
  contact: {
    title: "Kết nối",
    bubbleLines: ["Có gì muốn nói với", "tui thì cứ hỏi ở đây nhe"],
    thanks: "Cảm ơn mọi người <3",
    formTitle: "Gửi ở đây nè !",
    fields: {
      name: { label: "Tên của bạn", placeholder: "Hãy nhập tên của bạn ở đây..." },
      email: { label: "Email", placeholder: "Hãy nhập email của bạn ở đây..." },
      phone: { label: "Số điện thoại", placeholder: "Hãy nhập số điện thoại của bạn ở đây..." },
      message: { label: "Nội dung", placeholder: "Hãy nhập tin nhắn của bạn ở đây..." },
    },
    submitLabel: "Gửi",
    successText: "Tin nhắn đã được gửi thành công, Cảm ơn bạn nhen.",
  },

  // ---------- Footer ----------
  footer: { text: "Portfolio cá nhân của Đôn Phước" },
};

// Kiểu "khuôn" dùng chung — content.en.ts phải khớp cấu trúc này
export type Dictionary = typeof vi;
