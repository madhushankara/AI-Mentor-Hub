# AI Mentor Hub 🧠🚀

AI Mentor Hub is a premium, high-fidelity career mentor web application designed for experienced software engineers who want to transition into AI and Data Science roles (e.g., AI Agent Engineer, Data Scientist). 

Instead of presenting generic study guides, this application acts as an interactive recommendation engine that evaluates your background, generates a time-structured roadmap divided into 2-hour micro-tasks, and dynamically matches you with progress-locked opportunities from Naukri and LinkedIn.

---

## 🛠️ Key Architectural Patterns

1. **Zero Framework Bloat**: Built using pure **Vite + Vanilla JS (ES Modules)** and custom **Vanilla CSS**. There are no heavy third-party framework dependencies, ensuring sub-10ms response times and complete styling freedom.
2. **Centralized Proxy-Based State (`src/state.js`)**: Encapsulates a reactive state machine using JavaScript `Proxy` traps. Toggling a learning checkbox, answering quiz MCQs, or uploading portfolio pages triggers UI state updates to the progress rings and job feeds automatically without manual DOM selectors cluttering the source code.
3. **Advanced AI Sandboxes & Graders**:
   - **Logic Sandbox**: Visual split-screen demonstrating standard deterministic filter rules (SQL/Python queries) side-by-side with probabilistic machine learning classification limits and Data Drift curves.
   - **System Design Evaluator**: A mock interview terminal evaluating typed RAG architectures against target keyword vectors like BM25 query translation, cross-encoders, and vector indices.
   - **Proof of Work Check**: Employs regex URL filters to check live portfolio links before unlocking senior-level job listings.

---

## 📂 Codebase Structure

```
ai-mentor-hub/
├── index.html                  # Core HTML structure, onboarding wizard, and modals
├── package.json                # Bundler configurations & dev dependencies
├── README.md                   # This instruction guide
├── src/
│   ├── main.js                 # Central orchestrator & modal wizard event bindings
│   ├── state.js                # Centralized Proxy-based state manager
│   ├── style.css               # Design tokens, Obsidian dark theme, and grid layouts
│   ├── roadmap.js              # 2-hour granular micro-tasks (Applied AI / Agent track)
│   ├── jobs.js                 # Dynamic job listings carrying Boolean search queries
│   ├── sandbox.js              # Deterministic vs. Probabilistic Sandbox component
│   ├── simulator.js            # MCQ quiz & System Design grader component
│   ├── proof-of-work.js        # GitHub pages repository verification component
│   └── components/
│       ├── ProgressRing.js     # Global SVG circular progress ring component
│       ├── RoadmapPhase.js     # Interactive checklist & timeline manager component
│       ├── JobFeed.js          # Dynamic lock overlay & boolean link builder component
│       └── AgentDialogue.js    # Contextual chat log & sidebar mini-speech component
```

---

## 🚀 Getting Started

### 📋 Prerequisites
Make sure you have **Node.js** (v18+) and **npm** installed on your system.

### 💻 Local Development
1. Clone the repository:
   ```bash
   git clone https://github.com/madhushankara/AI-Mentor-Hub.git
   cd AI-Mentor-Hub
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open your browser to: **http://localhost:5173/**

### 📦 Production Build
To bundle the assets for static production hosting (e.g., GitHub Pages, Netlify):
```bash
npm run build
```
Vite will compile and output static files into the `dist/` directory.
