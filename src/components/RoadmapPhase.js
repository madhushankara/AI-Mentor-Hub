import { state, subscribe } from '../state.js';
import { roadmapData } from '../roadmap.js';

export class RoadmapPhase {
  constructor(listContainer, detailContainer) {
    this.listContainer = listContainer;
    this.detailContainer = detailContainer;
    this.currentActivePhaseId = "phase1";
    this.init();
  }

  init() {
    this.render();
    // Re-render components when checking tasks or modifying core settings
    subscribe('checkedTasks', () => this.render());
    subscribe('userSettings', () => this.render());
  }

  getPhaseStats(phaseId) {
    const phase = roadmapData.find(p => p.id === phaseId);
    if (!phase) return { total: 0, checked: 0, percent: 0 };

    let totalTasks = 0;
    let checkedTasks = 0;

    phase.topics.forEach(topic => {
      topic.tasks.forEach((_, taskIdx) => {
        totalTasks++;
        const taskId = `${topic.id}_${taskIdx}`;
        if (state.checkedTasks[taskId]) {
          checkedTasks++;
        }
      });
    });

    const percent = totalTasks === 0 ? 0 : Math.round((checkedTasks / totalTasks) * 100);
    return { total: totalTasks, checked: checkedTasks, percent };
  }

  render() {
    if (!this.listContainer || !this.detailContainer) return;

    this.renderPhasesList();
    this.renderActivePhaseDetail();
  }

  renderPhasesList() {
    this.listContainer.innerHTML = "";

    roadmapData.forEach(phase => {
      const stats = this.getPhaseStats(phase.id);
      const isActive = phase.id === this.currentActivePhaseId;

      const card = document.createElement("div");
      card.className = `phase-card ${isActive ? "active" : ""}`;
      card.innerHTML = `
        <div class="phase-card-header">
          <h3>${phase.shortTitle}</h3>
          <span class="phase-time">${phase.duration} hrs</span>
        </div>
        <p class="phase-card-desc">${phase.description}</p>
        <div class="phase-progress-bar">
          <div class="phase-progress-fill" style="width: ${stats.percent}%"></div>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--text-muted); margin-top: 8px;">
          <span>Verification Completion</span>
          <span style="font-family: var(--font-mono); font-weight: bold; color: ${stats.percent === 100 ? "var(--success)" : "var(--text-secondary)"};">
            ${stats.percent}%
          </span>
        </div>
      `;

      card.addEventListener("click", () => {
        this.currentActivePhaseId = phase.id;
        this.render();
      });

      this.listContainer.appendChild(card);
    });
  }

  renderActivePhaseDetail() {
    const phase = roadmapData.find(p => p.id === this.currentActivePhaseId);
    if (!phase) return;

    // Calculate weekly completion estimates
    const weeklyHours = state.userSettings.weeklyHours || 15;
    const estWeeks = Math.ceil(phase.duration / weeklyHours);

    this.detailContainer.innerHTML = `
      <div class="phase-detail-header">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
          <h2>${phase.title}</h2>
          <span class="phase-time" style="font-size: 0.85rem; padding: 4px 10px;">Est: ${estWeeks} Weeks (${phase.duration} hrs)</span>
        </div>
        <p>${phase.description}</p>
      </div>
      <div class="topics-timeline" id="timeline-topics-root"></div>
    `;

    const topicsRoot = this.detailContainer.querySelector('#timeline-topics-root');
    
    phase.topics.forEach(topic => {
      const topicItem = document.createElement("div");
      
      // Calculate topic states
      let checkedCount = 0;
      topic.tasks.forEach((_, tIdx) => {
        if (state.checkedTasks[`${topic.id}_${tIdx}`]) checkedCount++;
      });
      const isCompleted = checkedCount === topic.tasks.length && topic.tasks.length > 0;
      const isStarted = checkedCount > 0 && !isCompleted;

      topicItem.className = `topic-item ${isCompleted ? "completed" : isStarted ? "active-topic" : ""}`;

      let tasksHTML = "";
      topic.tasks.forEach((task, taskIdx) => {
        const taskId = `${topic.id}_${taskIdx}`;
        const isChecked = !!state.checkedTasks[taskId];
        tasksHTML += `
          <label class="checklist-item" data-task-id="${taskId}">
            <input type="checkbox" ${isChecked ? "checked" : ""} />
            <span style="font-size: 0.82rem;">${task}</span>
          </label>
        `;
      });

      let resourcesHTML = "";
      topic.resources.forEach(res => {
        resourcesHTML += `
          <a href="${res.link}" target="_blank" class="resource-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            ${res.name}
          </a>
        `;
      });

      topicItem.innerHTML = `
        <div class="topic-header">
          <span class="topic-title">${topic.title}</span>
          <span class="topic-duration">${topic.duration} hrs</span>
        </div>
        <div class="topic-desc">${topic.description}</div>
        
        <div class="checklist-container">
          <div class="checklist-title">2-Hour Modular Actions</div>
          ${tasksHTML}
        </div>

        <div class="checklist-title" style="margin-bottom: 8px;">Technical Resources</div>
        <div class="resources-list">
          ${resourcesHTML}
        </div>
      `;

      // Event listener bindings
      topicItem.querySelectorAll('.checklist-item input').forEach(box => {
        box.addEventListener('change', (e) => {
          const label = e.target.closest('.checklist-item');
          const taskId = label.dataset.taskId;
          
          // Deep clone the checkedTasks to trigger Proxy setter properly
          const newChecked = { ...state.checkedTasks };
          if (e.target.checked) {
            newChecked[taskId] = true;
          } else {
            delete newChecked[taskId];
          }
          state.checkedTasks = newChecked;
        });
      });

      topicsRoot.appendChild(topicItem);
    });
  }
}
