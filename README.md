# Dulashani Prasanthima — Portfolio Website

A dark blue/black, cybersecurity-themed personal portfolio built with plain
HTML, CSS, and JavaScript — no frameworks, no build step.

## What's inside
- `index.html` — page structure and content
- `style.css` — all styling (dark navy/black theme, 3D CSS cube, layout)
- `script.js` — canvas network background, typing effect, 3D card tilt,
  scroll reveals, and the built-in AI chat assistant
- `assets/profile-photo.jpg` — placeholder photo (replace with your own)

## Features
- Dark blue & black theme throughout
- Animated canvas "network" background (cybersecurity vibe), reacts to mouse
- 3D rotating CSS cube in the hero section
- 3D tilt effect on project cards (mouse-follow)
- Typing animation for your name
- Built-in rule-based AI chatbot (bottom-right, fully client-side — no API
  keys or backend needed) that answers questions about your projects,
  education, skills, and contact info
- Downloadable CV button
- Fully responsive (mobile menu included)
- Respects `prefers-reduced-motion` for accessibility

## Before you submit — things to edit
Search the files for `EDIT` (also shown as small orange dashed labels on the
live page) and replace with your real information:

1. **Photo**: replace `assets/profile-photo.jpg` with your own photo (same
   filename, or update the `src` in `index.html`).
2. **About section**: personalize the "Who I Am" paragraph.
3. **Education**: update institute names, dates, and modules.
4. **Projects**: replace the 3 sample project cards with your real projects
   and update the GitHub links (`href="#"` → your repo URLs).
5. **Achievements**: replace with your real certifications/awards, or remove
   the section if not applicable.
6. **Contact**: update the email, GitHub, and LinkedIn links in the Contact
   section.
7. **CV file**: add your actual CV as `assets/Dulashani_Prasanthima_CV.pdf`
   (the download button already points to this path).
8. **Chatbot answers**: open `script.js`, find the `KB` object near the
   bottom, and edit the text so the assistant reflects your real projects,
   skills, and links.

## Running it locally
No build tools needed — just open `index.html` in a browser. For the best
experience (some browsers restrict local file access for certain features),
you can also run a simple local server:

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying (per the assignment brief)
**Option A — GitHub Pages**
1. Create a new GitHub repository and push these files to it.
2. Go to Settings → Pages → Source → select your main branch → Save.
3. Your site will be live at `https://yourusername.github.io/repo-name/`.

**Option B — Vercel**
1. Create a free account at vercel.com and connect your GitHub repo
   (or drag-and-drop this folder into the Vercel dashboard).
2. Deploy — Vercel will give you a live URL instantly.

Once deployed, copy the live link into a Word document, save it as a PDF,
and submit that PDF to the LMS as required.
