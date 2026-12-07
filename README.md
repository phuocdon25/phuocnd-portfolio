# Don Phuoc — Personal Portfolio

Bilingual personal portfolio for Nguyen Don Phuoc, a Fullstack Developer. Built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Local development

Use Node.js 24+ to run both the app and the TypeScript-backed test scripts.

```bash
npm ci
npm run dev -- --port 3001 --webpack
```

Open `http://localhost:3001/vi` or `http://localhost:3001/en`. Choose another available port if 3001 is occupied. The Webpack option avoids a Turbopack resolution issue observed in the local development environment.

## Validation

```bash
npm run lint
npx tsc --noEmit
node tests/blog.test.mjs
node tests/blog-examples.test.mjs
node tests/hobbies.test.mjs
npm run build
```

The build uses Google Fonts through `next/font` and needs network access when its font cache is empty.

## Content

- Personal information, skills, navigation, and contact links: `src/data/content.vi.ts` and `src/data/content.en.ts`.
- Blog articles: `content/blog/vi/` and `content/blog/en/`, using matching filenames for translations.
- Blog frontmatter: `title`, `excerpt`, `date`, optional `updated`, and `category`. Preserve the original publication date when revising an article; set `updated` to the revision date. Listings prioritize the most recent publication or revision.
- Articles are original technical walkthroughs with worked examples, expected outcomes, troubleshooting, and primary-source references. Demonstrations are distinguished from measured production results or personal project experience.
- Skill suggestions remain draft content until confirmed by the owner.

## Personal hobby photos

Add JPG, JPEG, PNG, WebP, or AVIF files to `public/assets/hobbies/`, then refresh the Hobbies page. Numeric filename prefixes such as `01-beach.jpg` control the order. Hidden files and subfolders are ignored.

The gallery reads the folder on each request. Production photos must be included in the deployment or placed in its persistent public folder. There is no browser upload form or external photo storage service.

## Contact form

The contact form is a preview and does not send messages. The email link opens the visitor's mail client. A mail provider or backend integration is needed to enable submissions.

## Deployment

```bash
npm run build
npm run start -- --port 3001
```

Use a Node.js server or a hosting service that supports the Next.js runtime. The filesystem-backed Hobbies page is dynamically rendered, so a static-only export is not sufficient.

Brand SVG sources and license notices are in `public/assets/skills/`. Local agent settings, credentials, generated files, and downloaded reference material are excluded from Git.
