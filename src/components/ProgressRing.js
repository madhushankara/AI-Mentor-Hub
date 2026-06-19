import { state, subscribe } from '../state.js';
import { roadmapData } from '../roadmap.js';

export class ProgressRing {
  constructor(percentElement, svgCircleElement) {
    this.percentElement = percentElement;
    this.svgCircleElement = svgCircleElement;
    this.init();
  }

  init() {
    this.update();
    // Subscribe to task state changes
    subscribe('checkedTasks', () => this.update());
  }

  update() {
    const stats = this.getGlobalStats();
    
    // Update text
    if (this.percentElement) {
      this.percentElement.textContent = `${stats.percent}%`;
    }

    // Update Circle stroke offset (Circumference: 2 * pi * 20 = ~125.6)
    if (this.svgCircleElement) {
      const circ = 125.6;
      const offset = circ - (stats.percent / 100) * circ;
      this.svgCircleElement.style.strokeDashoffset = offset;
    }
  }

  getGlobalStats() {
    let grandTotal = 0;
    let grandChecked = 0;

    roadmapData.forEach(phase => {
      phase.topics.forEach(topic => {
        topic.tasks.forEach((_, taskIdx) => {
          grandTotal++;
          const taskId = `${topic.id}_${taskIdx}`;
          if (state.checkedTasks[taskId]) {
            grandChecked++;
          }
        });
      });
    });

    const percent = grandTotal === 0 ? 0 : Math.round((grandChecked / grandTotal) * 100);
    return { total: grandTotal, checked: grandChecked, percent };
  }
}
