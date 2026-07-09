# Premium Developer Portfolio 🧑‍💻✨

A professional, modern, and highly responsive full-stack developer portfolio built for **Dhyey Donga**. Built using pure vanilla HTML5, CSS3, and JavaScript, it features deep integrations for backend details, cloud accomplishments, and AI/LLM experience.

It utilizes a centralized data design system, completely powered by a single configuration file (`config.js`) for rapid customization.

## 🚀 Live Demo Features

1. **Light & Dark Theme Switcher** — Fluid local-storage transitions that remember your styling theme preferences (light slate-grey layout or deep dark Indigo system).
2. **Dynamic Sections & Scroll Anchoring**:
   - **Hero Section:** Centered details displaying Dhyey's current specialization and target links ("Get in Touch", "View My Work") with slide integrations.
   - **About & Skills Block:** High-fidelity information grids outlining biographical history on the left, alongside grouped skills tags (Backend/Cloud, Frontend, and CI/CD Tools) on the right.
   - **Featured Projects Catalog:** Filterable project showcase displaying database cards, custom vector search tools, serverless configurations, and checkout workflows.
   - **Experience Timeline:** Responsive vertical timeline layout tracing roles at Petpooja, Volansys, and interns POS projects.
   - **Dynamic Contact Form:** Sleek card structure with direct mail shortcuts and dynamic form submit handlers.
3. **MIME & Local Server Stability** — Uses inline constraints and custom classes to prevent asset scaling bugs under low network bandwidths.

---

## 🛠️ Customize Your Details

You only need to edit one file to customize this portfolio with your own details: **`config.js`**.

Open `config.js` and modify these keys:

### 1. Profile Block
```javascript
profile: {
  name: "Your Full Name",
  username: "yourusername",
  avatarUrl: "URL to your custom avatar/initials image",
  bio: "Short professional introduction...",
  location: "City, Country",
  email: "your.email@domain.com",
  website: "https://yourwebsite.com",
  linkedin: "in/your-linkedin-slug",
  certification: "Cloud certification strings"
}
```

### 2. Repositories / Projects Array
Add your side projects and systems:
```javascript
repositories: [
  {
    name: "project-name",
    description: "Detailed description of what this does.",
    language: "JavaScript | Python | TypeScript",
    languageColor: "#f1e05a", // Color indicator circle
    stars: 10,
    forks: 2,
    pinned: true
  }
]
```

### 3. Timeline Experience
Add your employment background:
```javascript
experience: [
  {
    role: "Software Engineer",
    company: "Example Systems",
    period: "2026 – Present",
    description: "Brief summary of responsibilities and major wins.",
    tags: ["React", "Express", "DynamoDB", "AWS Lambda"]
  }
]
```

---

## 💻 Running the Application

To run the site locally, you can start a local development server or open the index file directly.

### Running with Python (Already set up on port `3030`)
If running in a terminal inside the project directory:
```bash
python3 -m http.server 3030
```
Then visit: `http://localhost:3030`

### Running with Node/NPX
```bash
npx http-server -p 3030
```
