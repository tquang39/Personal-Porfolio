# Personal Portfolio & Engineering Showcase 🚀

A high-performance, modern personal portfolio website built for **Luong Quang Tung**, highlighting expertise in Java backend engineering, relational database architecture, and applied mathematical optimization.

🎯 **Live Demo:** [https://tquang39.github.io/Personal-Porfolio/](https://tquang39.github.io/Personal-Porfolio/)

---

## 💎 Design & UX Architecture

Engineered following industry design principles adapted from **Impeccable**, **Hallmark**, **Taste-Skill**, and **GSAP**:
- **Anti-AI-Slop & High Craft (Impeccable & Hallmark):** Distinct typography hierarchy (Albert Sans + Figtree + JetBrains Mono), intentional contrast, elimination of generic decorative clutter, and job-first layout designed for recruiters and engineering peers.
- **Modern Developer Aesthetic (Taste-Skill):** Floating command dock navigation, left telemetry scroll spine, radial cursor-tracked spotlight cards, and interactive system architecture diagrams.
- **Interactive Engineering Workbench:**
  - **Multi-Endpoint REST API Console:** Test 4 live backend endpoints (`01 Quiz API`, `02 Warning ML`, `03 Optimizer`, `04 Blog API`) with simulated latency, SQL schema inspection, snapshot previews, and a rendered DOM preview for the blog endpoint.
  - **Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-driven quick actions to run API tests, search & open Dev Log entries, copy contact info, switch themes, or download the CV.
  - **Live SVG System Topology & Stack Inspector:** Interactive pipeline diagrams in the Hero and Services sections with GSAP-animated data packet pulses.
- **Dev Log / Blog System:**
  - **`js/posts-data.js` registry as single source of truth** — the Dev Log section on the landing page, the paginated `blog.html` archive, post prev/next pagers, the `04 Blog API` console preset, and the Ctrl+K post items all read from `POSTS_REGISTRY`.
  - **Paginated archive** (`blog.html`): terminal-style pager, `?page=N` shareable URLs, `POSTS_PER_PAGE` configurable.
  - **Individual post pages** (`posts/*.html`): reading progress bar, article prose styled with the same Sapphire token system, prev/next entry navigation.
  - **"Now" status card** in the Dev Log section and a **site changelog strip** in the footer, so the site reads as something actively maintained.
- **Fluid Micro-interactions (GSAP & ScrollTrigger):** Magnetic CTAs (`gsap.quickTo`), multi-layer 3D portrait parallax, staggered card reveals, and strict respect for `prefers-reduced-motion`.
- **Resilient Contact Form:** Integrated with **Google Apps Script** with real-time submit feedback (loading spinner, disabled states to prevent double submission, and toast status notifications).
- **SEO & Social Sharing:** Rich Open Graph meta tags, Twitter cards, `robots.txt`, and `sitemap.xml`.

---

## 🧰 Tech Stack

- **Frontend:** HTML5, Semantic CSS3 (CSS Variables, Flexbox, CSS Grid)
- **Scripting & Animation:** Vanilla JavaScript (ES6+), [GSAP 3.12](https://greensock.com/gsap/) & ScrollTrigger
- **Typography & Icons:** Albert Sans (display), Figtree (body), JetBrains Mono (code/telemetry), [FontAwesome 6](https://fontawesome.com/)
- **Backend / Integration:** Google Apps Script (Serverless form handling)

---

## 📂 Project Structure

```text
├── .gitignore              # Ignores OS, IDE, and temporary cache artifacts
├── index.html              # Semantic HTML5 core with SEO & Open Graph meta
├── blog.html               # Dev Log archive with terminal-style pagination
├── posts/                  # Individual blog entries (one HTML file each)
├── 404.html                # Branded 404 error page for GitHub Pages
├── robots.txt              # Search engine crawler instructions
├── sitemap.xml             # XML sitemap for SEO discovery
├── styles.css              # Custom design system (dark/light themes, Bento grids)
├── assets/
│   └── cv/                 # Curriculum Vitae (PDF download)
├── js/
│   ├── posts-data.js       # POSTS_REGISTRY — single source of truth for the Dev Log
│   └── main.js             # GSAP timeline animations, theme toggle, form & tabs, REST API console, blog renderers
├── image/                  # Optimized media assets & previews
└── README.md               # Technical project documentation
```

---

## ✍️ Adding a New Dev Log Entry

1. Copy an existing file in `posts/` as the template, save it as `posts/<slug>.html`, and write the article.
2. **Prepend** a new object to `window.POSTS_REGISTRY` in `js/posts-data.js` (newest first — entry number follows reverse-chronological order).
3. Nothing else needs editing: the landing Dev Log section, `blog.html` pagination, post pagers, the `04 Blog API` console preset, and Ctrl+K items all update automatically.
4. Adjust `POSTS_PER_PAGE` in `js/posts-data.js` if you want a different page size, and add a `SITE CHANGELOG` row in the footers when the release is meaningful.

---

## 🛠️ Local Development

To run or modify this project locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/tquang39/Personal-Porfolio.git
   cd Personal-Porfolio
   ```

2. **Run locally:**
   Double-click `index.html` or open it with any local server (e.g., Live Server in VS Code):
   ```bash
   npx serve .
   ```

---

## 📄 License

Developed with ❤️ by **Luong Quang Tung**. Feel free to use this architecture as an inspiration for your own developer portfolio.
