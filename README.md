# Nishka Priya – Portfolio

React + Vite, plain CSS, Lucide icons. No backend.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Edit content
Everything lives in `src/data/content.js`:
- `profile`: email, LinkedIn, resume path (put your PDF at `public/resume.pdf`)
- `skills`: change a skill's last value between `"working"` and `"learning"`
- `education`: add graduation year and CGPA
- `projects`: uncomment or add an object (name, description, tech, role, github, demo) and a project row appears automatically

## Deploy to Vercel
Push to GitHub, import the repo at vercel.com. Framework preset: Vite (build `npm run build`, output `dist`). No extra config needed.

## Project structure
```
index.html            page title, SEO meta, font links
public/               favicon (put resume.pdf here)
src/main.jsx          entry point
src/App.jsx           page composition
src/styles.css        all styling
src/data/content.js   all editable content
src/components/       Navbar, Hero, Sections, Skills, Projects, Contact
```
