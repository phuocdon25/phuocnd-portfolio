import Image from "next/image";

const logos: Record<string, string> = {
  HTML: "html5", CSS: "css3", JavaScript: "javascript", TypeScript: "typescript",
  PHP: "php", Python: "python", ReactJS: "react", "Next.js": "nextjs",
  "Tailwind CSS": "tailwindcss", "TanStack Query": "tanstack", Zustand: "zustand",
  Laravel: "laravel", "Node.js": "nodejs", "Express.js": "express", NestJS: "nestjs",
  GraphQL: "graphql", MySQL: "mysql", PostgreSQL: "postgresql", Redis: "redis",
  Prisma: "prisma", Git: "git", GitHub: "github", GitLab: "gitlab", "VS Code": "vscode",
  Postman: "postman", Vitest: "vitest", PHPUnit: "phpunit", "React Testing Library": "testinglibrary",
  Playwright: "playwright", ESLint: "eslint", Docker: "docker", Linux: "linux",
  Nginx: "nginx", "GitHub Actions": "githubactions", AWS: "amazonwebservices",
  Vercel: "vercel", "Claude Code": "claudecode", Cursor: "cursor",
  "GitHub Copilot": "githubcopilot", "Vercel AI SDK": "aisdk", MCP: "modelcontextprotocol",
  Bash: "bash", JSON: "json", "Vue.js": "vuejs", Nuxt: "nuxtjs", Angular: "angular",
  Svelte: "svelte", "Redux Toolkit": "redux", "React Hook Form": "reacthookform",
  Sass: "sass", Bootstrap: "bootstrap", "Material UI": "materialui", "Ant Design": "antdesign",
  "shadcn/ui": "shadcnui", FastAPI: "fastapi", Django: "django", OpenAPI: "openapi",
  Swagger: "swagger", gRPC: "grpc", SQLite: "sqlite", MongoDB: "mongodb",
  Elasticsearch: "elasticsearch", "Drizzle ORM": "drizzle", "OAuth 2.0": "oauth",
  "OpenID Connect": "openid", JWT: "jwt", Jest: "jest", Cypress: "cypressio",
  PhpStorm: "phpstorm", Insomnia: "insomnia", Vite: "vitejs", Webpack: "webpack",
  npm: "npm", pnpm: "pnpm", Composer: "composer", "Docker Compose": "docker",
  Kubernetes: "kubernetes", "GitLab CI/CD": "gitlab", Terraform: "terraform",
  Cloudflare: "cloudflare", Supabase: "supabase", Firebase: "firebase", Sentry: "sentry",
  OpenTelemetry: "opentelemetry", Grafana: "grafana", Prometheus: "prometheus",
  RabbitMQ: "rabbitmq", "Apache Kafka": "apachekafka", LangChain: "langchain",
  LangGraph: "langgraph", n8n: "n8n", Qdrant: "qdrant", Windsurf: "windsurf",
};

// Concepts without a brand use semantic illustrations rather than invented logos.
function ConceptIcon({ name, category }: { name: string; category: string }) {
  let paths;
  if (["SQL", "Eloquent ORM", "RAG", "Embeddings"].includes(name) || /Database|RAG/.test(category)) {
    paths = <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>;
  } else if (["PHPUnit", "AI Evaluation"].includes(name) || /Security|Testing/.test(category)) {
    paths = <><path d="m12 3 8 3v6c0 5-8 9-8 9S4 17 4 12V6l8-3Z" /><path d="m8 12 3 3 5-6" /></>;
  } else if (["REST API", "LLM APIs", "Structured Outputs"].includes(name) || /Backend|API/.test(category)) {
    paths = <><path d="m8 5-6 7 6 7m8-14 6 7-6 7m-3-16-2 18" /></>;
  } else if (name === "Prompt Engineering" || /Practices/.test(category)) {
    paths = <><path d="M4 4h16v12H9l-5 4V4Z" /><path d="m8 8 3 2-3 2m5 0h3" /></>;
  } else {
    paths = <><path d="M6 7h12M6 17h12M7 6v12m10-12v12" /><circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="18" r="3" /></>;
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths}</svg>;
}

export default function SkillIcon({ name, category }: { name: string; category: string }) {
  const logo = logos[name];
  return (
    <span className={`skill-icon${logo ? " skill-icon-brand" : ""}`} aria-hidden="true">
      {logo ? <Image src={`/assets/skills/${logo}.svg`} width={24} height={24} alt="" /> : <ConceptIcon name={name} category={category} />}
    </span>
  );
}
