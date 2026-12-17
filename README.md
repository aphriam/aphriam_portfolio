# Aphriam C Benoraj — Personal Portfolio

A modern, responsive personal portfolio website built for **Aphriam C Benoraj**, MCA Graduate & Python Full Stack Developer.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS (glassmorphism UI, indigo-to-cyan gradient accent, light & dark modes)
- **Animations:** Motion (`framer-motion`) with `prefers-reduced-motion` support
- **Smooth Scrolling:** Lenis
- **Icons:** `lucide-react` & `react-icons`
- **Tooling:** ESLint + Prettier

## Folder Structure

```text
aphriam-portfolio/
├── public/
│   ├── favicon.svg
│   ├── resume/.gitkeep
│   └── images/.gitkeep
├── src/
│   ├── assets/{images,icons}/
│   ├── components/
│   │   ├── layout/        Navbar.jsx, Footer.jsx, ScrollProgress.jsx
│   │   ├── sections/      Hero.jsx, About.jsx, Skills.jsx, Experience.jsx, Projects.jsx, Education.jsx, CareerObjective.jsx, Contact.jsx
│   │   └── ui/            Button.jsx, SectionHeading.jsx, SkillCard.jsx, ProjectCard.jsx, ProjectModal.jsx, TimelineItem.jsx, Badge.jsx, ThemeToggle.jsx
│   ├── data/              personal.js, skills.js, experience.js, projects.js, education.js, contact.js, navigation.js
│   ├── hooks/             useTheme.js, useScrollSpy.js, useTypewriter.js
│   ├── animations/        variants.js
│   ├── utils/             validators.js, cn.js
│   ├── styles/            index.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── .prettierrc
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Local Setup

```bash
npm install
npm run dev
```

Available scripts:
- `npm run dev` — Start local development server
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint across the codebase

## Editing Portfolio Content

All text, links, skills, experience, education, and project entries live in `src/data/`:
- `src/data/personal.js` — Hero details, typewriter roles, Introduction, Professional Summary, Career Objective, and `resumeUrl`
- `src/data/skills.js` — Categorized technical skills
- `src/data/experience.js` — Internship and training timeline
- `src/data/projects.js` — Projects, features, tech stacks, and `githubUrl` / `liveUrl`
- `src/data/education.js` — Academic qualifications
- `src/data/contact.js` — Email, LinkedIn, GitHub, and form messages
- `src/data/navigation.js` — Navbar and footer links

Replace `[ADD_*]` placeholders with your real URLs/email when ready.

## Adding Your Portrait Image & Resume PDF

1. **Portrait Image:** Place your portrait photo at `public/images/profile.png` (or update `profileImage` in `src/data/personal.js`).
2. **Resume PDF:** Place `Aphriam_Resume.pdf` inside `public/resume/` and update `resumeUrl` in `src/data/personal.js` to:
   ```js
   resumeUrl: '/resume/Aphriam_Resume.pdf',
   ```

## Contact Form Setup (Formspree / EmailJS)

The contact form submits via `VITE_FORM_ENDPOINT` (configured in `.env`):

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set `VITE_FORM_ENDPOINT` to your Formspree endpoint (e.g., `https://formspree.io/f/your_form_id`) or EmailJS/custom webhook URL:
   ```env
   VITE_FORM_ENDPOINT=https://formspree.io/f/your_form_id
   ```
3. Restart `npm run dev` (or configure `VITE_FORM_ENDPOINT` in your hosting provider's environment variables).

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel (framework preset: **Vite**, build command: `npm run build`, output directory: `dist`).
3. Add `VITE_FORM_ENDPOINT` under **Project Settings → Environment Variables** and deploy.

### Netlify
1. Push this repository to GitHub.
2. Create a new site from Git in Netlify (build command: `npm run build`, publish directory: `dist`).
3. Add `VITE_FORM_ENDPOINT` under **Site configuration → Environment variables** and deploy.

### GitHub Pages
1. In `vite.config.js`, set `base: '/<your-repo-name>/'` if deploying to `https://<username>.github.io/<your-repo-name>/`.
2. Run `npm run build` and publish the `dist/` folder (via `gh-pages` or GitHub Actions).
