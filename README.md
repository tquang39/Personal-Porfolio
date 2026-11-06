# Personal Portfolio & Engineering Showcase 🚀

A high-performance, modern personal portfolio website built for **Luong Quang Tung**, highlighting expertise in Java backend engineering, relational database architecture, and applied mathematical optimization.

🎯 **Live Demo:** [https://tquang39.github.io/Personal-Porfolio/](https://tquang39.github.io/Personal-Porfolio/)

---

## 💎 Design & UX Architecture

Engineered following industry design principles adapted from **Impeccable**, **Hallmark**, **Taste-Skill**, and **GSAP**:
- **Anti-AI-Slop & High Craft (Impeccable & Hallmark):** Distinct typography hierarchy (Plus Jakarta Sans + JetBrains Mono), intentional contrast, elimination of generic decorative clutter, and job-first layout designed for recruiters and engineering peers.
- **Modern Developer Aesthetic (Taste-Skill):** Floating command dock navigation, left telemetry scroll spine, radial cursor-tracked spotlight cards, and interactive system architecture diagrams.
- **Interactive Engineering Workbench:**
  - **Multi-Endpoint REST API Console:** Test 3 live backend endpoints (`01 Quiz API`, `02 Warning ML`, `03 Optimizer`) with simulated latency, SQL schema inspection, and snapshot previews.
  - **Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-driven quick actions to run API tests, copy contact info, switch themes, or download the CV.
  - **Live SVG System Topology & Stack Inspector:** Interactive pipeline diagrams in the Hero and Services sections with GSAP-animated data packet pulses.
- **Fluid Micro-interactions (GSAP & ScrollTrigger):** Magnetic CTAs (`gsap.quickTo`), multi-layer 3D portrait parallax, staggered card reveals, and strict respect for `prefers-reduced-motion`.
- **Resilient Contact Form:** Integrated with **Google Apps Script** with real-time submit feedback (loading spinner, disabled states to prevent double submission, and toast status notifications).
- **SEO & Social Sharing:** Rich Open Graph meta tags, Twitter cards, `robots.txt`, and `sitemap.xml`.

---

## 🧰 Tech Stack

- **Frontend:** HTML5, Semantic CSS3 (CSS Variables, Flexbox, CSS Grid)
- **Scripting & Animation:** Vanilla JavaScript (ES6+), [GSAP 3.12](https://greensock.com/gsap/) & ScrollTrigger
- **Typography & Icons:** Plus Jakarta Sans, JetBrains Mono, [FontAwesome 6](https://fontawesome.com/)
- **Backend / Integration:** Google Apps Script (Serverless form handling)

---

## 📂 Project Structure

```text
├── .gitignore              # Ignores OS, IDE, and temporary cache artifacts
├── index.html              # Semantic HTML5 core with SEO & Open Graph meta
├── 404.html                # Branded 404 error page for GitHub Pages
├── robots.txt              # Search engine crawler instructions
├── sitemap.xml             # XML sitemap for SEO discovery
├── styles.css              # Custom design system (dark/light themes, Bento grids)
├── assets/
│   └── cv/                 # Curriculum Vitae (PDF download)
├── js/
│   └── main.js             # GSAP timeline animations, theme toggle, form & tabs, REST API console
├── image/                  # Optimized media assets & previews
└── README.md               # Technical project documentation
```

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
