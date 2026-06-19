import { state, subscribe } from '../state.js';
import { jobsData } from '../jobs.js';
import { roadmapData } from '../roadmap.js';

export class JobFeed {
  constructor(gridContainer, filterContainer) {
    this.gridContainer = gridContainer;
    this.filterContainer = filterContainer;
    this.activeFilter = "all";
    this.init();
  }

  init() {
    this.render();
    subscribe('checkedTasks', () => this.render());
    subscribe('proofOfWorkSubmitted', () => this.render());
    subscribe('userSettings', () => this.render());
  }

  getPhasePercent(phaseId) {
    const phase = roadmapData.find(p => p.id === phaseId);
    if (!phase) return 0;

    let total = 0;
    let checked = 0;

    phase.topics.forEach(topic => {
      topic.tasks.forEach((_, idx) => {
        total++;
        if (state.checkedTasks[`${topic.id}_${idx}`]) checked++;
      });
    });

    return total === 0 ? 0 : Math.round((checked / total) * 100);
  }

  setFilter(filterValue) {
    this.activeFilter = filterValue;
    this.render();
  }

  render() {
    if (!this.gridContainer) return;

    this.gridContainer.innerHTML = "";

    const userLoc = state.userSettings.location || "Coimbatore";

    const filtered = jobsData.filter(job => {
      // Basic Unlock Checks
      let isUnlocked = false;
      if (job.requiresVerification) {
        // High tier: requires Proof of Work verification
        isUnlocked = state.proofOfWorkSubmitted;
      } else {
        const percent = this.getPhasePercent(job.unlockPhaseId);
        isUnlocked = percent >= job.unlockPercentage;
      }

      if (this.activeFilter === "all") return true;
      if (this.activeFilter === "unlocked") return isUnlocked;
      if (this.activeFilter === "verified") return job.requiresVerification;
      return job.unlockPhaseId === this.activeFilter;
    });

    if (filtered.length === 0) {
      this.gridContainer.innerHTML = `
        <div style="grid-column: span 2; text-align: center; padding: 60px; color: var(--text-muted); border: 1px dashed var(--border-light); border-radius: 16px; width: 100%;">
          No job roles match the active filter criteria. Complete milestones or verify Proof of Work to unlock listings.
        </div>
      `;
      return;
    }

    filtered.forEach(job => {
      let isUnlocked = false;
      let lockReason = "";

      if (job.requiresVerification) {
        isUnlocked = state.proofOfWorkSubmitted;
        lockReason = "Requires successful GitHub Proof of Work validation";
      } else {
        const percent = this.getPhasePercent(job.unlockPhaseId);
        isUnlocked = percent >= job.unlockPercentage;
        lockReason = `Requires ${job.unlockPercentage}% completion of Phase ${job.unlockPhaseId.slice(-1)}`;
      }

      // Generate localized Boolean URLs
      // E.g., Location: Coimbatore AND Query: ("Data Scientist" OR "AI Agent") AND ("Python" OR "SQL")
      const finalQuery = `Location: ${userLoc} AND Query: ${job.booleanQuery}`;
      
      let targetUrl = "";
      if (job.platform === "LinkedIn") {
        targetUrl = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(finalQuery)}`;
      } else {
        // Naukri
        targetUrl = `https://www.naukri.com/jobs-in-${userLoc.toLowerCase()}?k=${encodeURIComponent(job.booleanQuery)}`;
      }

      const card = document.createElement("div");
      card.className = `job-card ${!isUnlocked ? "locked" : ""}`;
      card.innerHTML = `
        <span class="job-platform-badge badge-${job.platform.toLowerCase()}">${job.platform}</span>
        <div class="job-card-header">
          <h3>${job.title}</h3>
          <div class="job-company">${job.company}</div>
        </div>
        <div class="job-meta">
          <span>📍 ${userLoc} (Target Market)</span>
          <span>💼 ${job.salaryRange}</span>
        </div>
        <div class="job-desc">${job.description}</div>
        <div class="job-skills">
          ${job.skillsRequired.map(skill => `<span class="job-skill-tag">${skill}</span>`).join("")}
        </div>
        
        <div class="job-boolean-display" style="font-size: 0.72rem; font-family: var(--font-mono); color: var(--text-muted); background: rgba(0,0,0,0.2); padding: 8px; border-radius: 6px; margin-bottom: 12px; word-break: break-all;">
          <strong>Boolean Query:</strong><br />${finalQuery}
        </div>

        ${isUnlocked 
          ? `<a href="${targetUrl}" target="_blank" class="job-apply-btn">Search and Apply</a>`
          : `
            <div class="job-lock-overlay">
              <div class="job-lock-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
              <div class="job-lock-text" style="font-size: 0.75rem; padding: 4px 10px; max-width: 80%;">${lockReason}</div>
            </div>
          `
        }
      `;

      this.gridContainer.appendChild(card);
    });
  }
}
