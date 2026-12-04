# Surya Vijayakumar — Portfolio

Editorial-dark portfolio built with **React + Vite + Tailwind CSS v4 + Framer Motion**.

---

## Quick Start

```bash
cd portfolio
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build
```

---

## Fill In Your Information

**All content lives in one file: [`src/data/portfolio.js`](src/data/portfolio.js)**

Search for `[[FILL]]` to find every field you need to complete:

| Field | Location | Notes |
|---|---|---|
| Name / role / headline | `personal` object | Already set to Surya Vijayakumar |
| Email | `personal.email` | Used in Contact & Footer |
| About text | `About.jsx` | 2–4 sentences inline |
| Stats (CGPA, internships) | `stats` array | Remove entries you don't want |
| Skills | `skills` array | Add/remove categories freely |
| Projects | `projects` array | Fill `title`, `description`, `github`, `liveUrl` |
| Experience | `experience` array | Uncomment items or leave empty to hide section |
| Education | `education` array | Degree, institution, CGPA |
| Certifications | `certifications` array | Uncomment and fill |
| Services (What I Build) | `services` array | Edit descriptions to match your real work |

---

## Images

Drop your photos into `/src/assets/`:

| File | Used in |
|---|---|
| `hero.jpg` | Hero right panel |
| `about.jpg` | About section left column |

Then update the paths in `src/data/portfolio.js`:
```js
heroImage: "/src/assets/hero.jpg",
aboutImage: "/src/assets/about.jpg",
```

---

## Resume

Place your resume at **`/public/resume.pdf`** — the Download buttons will work automatically.

---

## Font (Random Grotesque)

Drop your font files into **`/public/fonts/`**:

```
public/fonts/
  RandomGrotesque-Standard-Regular.woff2
  RandomGrotesque-Standard-Regular.woff
  RandomGrotesque-Standard-Light.woff2
  RandomGrotesque-Standard-Light.woff
  RandomGrotesque-Standard-Bold.woff2
  RandomGrotesque-Standard-Bold.woff
```

The site falls back to `Space Grotesk → Helvetica Neue → Arial` if files are absent.

---

## EmailJS — Contact Form

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Create a **Service**, **Template**, and note your **Public Key**
3. Copy `.env.example` → `.env.local` and fill in:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> **Never commit `.env.local`.** On Vercel, add these as Environment Variables in the project settings.

The EmailJS template should map these fields: `name`, `email`, `subject`, `message`.

---

## LeetCode Stats

Stats are fetched live from public proxy APIs (no backend needed).  
Username is `surya6360` — configured in `src/data/portfolio.js → leetcode.username`.

If the primary endpoint (`leetcode-stats-api.herokuapp.com`) is down, it automatically falls back to `alfa-leetcode-api.onrender.com`. If both are unavailable, the section displays "Stats unavailable" gracefully.

---

## Deployment (Vercel)

```bash
# Install Vercel CLI (optional)
npm i -g vercel
vercel
```

Or connect the GitHub repo in the Vercel dashboard. Build command: `npm run build`. Output: `dist/`.

Add `VITE_EMAILJS_*` env vars in the Vercel project settings.

---

## Project Structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Services.jsx
    Skills.jsx
    Projects.jsx
    Experience.jsx
    Education.jsx
    LeetCodeStats.jsx
    Certifications.jsx
    Contact.jsx
    Footer.jsx
  data/
    portfolio.js        ← ALL content lives here
  services/
    leetcode.js         ← LeetCode API adapter
  index.css             ← design tokens, global styles, font-face
  main.jsx
  App.jsx
public/
  fonts/               ← drop Random Grotesque files here
  resume.pdf           ← your resume
.env.example           ← copy to .env.local and fill
```
