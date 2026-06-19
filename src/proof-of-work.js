import { state, subscribe } from './state.js';

export class ProofOfWork {
  constructor(container) {
    this.container = container;
    this.init();
  }

  init() {
    this.render();
    // Re-render when state changes
    subscribe('proofOfWorkSubmitted', () => this.render());
  }

  render() {
    const isSubmitted = state.proofOfWorkSubmitted;
    const currentUrl = state.proofOfWorkUrl;

    this.container.innerHTML = `
      <div class="proof-of-work-card glass-panel">
        <div class="pow-header">
          <div class="pow-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span>Verification Track</span>
          </div>
          <h2>Proof of Work Deployment</h2>
        </div>
        
        <p class="pow-instructions">
          To qualify for the final <strong>Senior AI & Data Science Roles</strong>, you must build and deploy a tangible, production-ready portfolio application. 
          Static tutorial clones do not demonstrate transition competence.
        </p>

        <div class="pow-ideas-grid">
          <div class="pow-idea-card">
            <h4>🔒 Private Finance Tracker</h4>
            <p>Deploy a privacy-centric tracking backend utilizing local embedding encryption overlays.</p>
            <span class="pow-repo-suggestion">E.g., finance-tracker-privacy</span>
          </div>
          <div class="pow-idea-card">
            <h4>🏥 Medical Appointment Scheduler</h4>
            <p>Deploy an appointment manager backed by simple constraint satisfaction solvers or predictive queue modeling.</p>
            <span class="pow-repo-suggestion">E.g., medical-appointment-scheduler</span>
          </div>
        </div>

        ${isSubmitted ? `
          <div class="pow-success-box">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
              <div class="success-dot"></div>
              <h4 style="color: var(--success); font-family: var(--font-title); font-size: 1.1rem;">Verification Successful</h4>
            </div>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px;">
              Your repository deployment has been validated. The final <strong>Senior AI Job Tier</strong> is now unlocked in the Job Market.
            </p>
            <div class="pow-submitted-link-container">
              <span style="font-family: var(--font-mono); font-size: 0.8rem; word-break: break-all; color: var(--secondary);">${currentUrl}</span>
              <button class="btn btn-secondary" id="btn-reset-pow" style="padding: 6px 12px; font-size: 0.75rem; margin-left: 12px;">Change Link</button>
            </div>
          </div>
        ` : `
          <form class="pow-form" id="pow-submit-form">
            <div class="input-group">
              <label for="pow-url-input">GitHub Repository or Pages Deployment URL</label>
              <input 
                type="text" 
                id="pow-url-input" 
                placeholder="https://github.com/yourusername/medical-appointment-scheduler" 
                required 
              />
              <div class="pow-error-msg" id="pow-error"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;">
              <span>Submit for Verification</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </form>
        `}
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const form = this.container.querySelector('#pow-submit-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = this.container.querySelector('#pow-url-input');
        const errorDiv = this.container.querySelector('#pow-error');
        const url = input.value.trim();

        // Validation regex: matches github.com/user/repo or user.github.io/repo
        const githubRepoRegex = /^https:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(\/)?$/;
        const githubPagesRegex = /^https:\/\/[A-Za-z0-9_.-]+\.github\.io\/[A-Za-z0-9_.-]+(\/)?$/;

        if (githubRepoRegex.test(url) || githubPagesRegex.test(url)) {
          errorDiv.textContent = "";
          errorDiv.style.display = "none";
          
          // Update global proxy state!
          state.proofOfWorkUrl = url;
          state.proofOfWorkSubmitted = true;
          
          // Push notification to system dialogue
          state.chatHistory.push({
            sender: "agent",
            text: `System update: Deployed Proof of Work URL successfully validated: ${url}. The final job tier has been unlocked in your Job Market!`
          });
          state.chatHistory = [...state.chatHistory]; // Trigger proxy update
        } else {
          errorDiv.textContent = "Please enter a valid GitHub repository link (e.g., https://github.com/user/repo) or GitHub Pages link (e.g., https://user.github.io/repo).";
          errorDiv.style.display = "block";
          input.classList.add("input-error");
        }
      });
    }

    const resetBtn = this.container.querySelector('#btn-reset-pow');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.proofOfWorkSubmitted = false;
        state.proofOfWorkUrl = "";
      });
    }
  }
}
