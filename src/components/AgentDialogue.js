import { state, subscribe } from '../state.js';
import { jobsData } from '../jobs.js';
import { roadmapData } from '../roadmap.js';

export class AgentDialogue {
  constructor(miniSpeechEl, chatContainer, chatInput, chatSendBtn, metadataEls = {}) {
    this.miniSpeechEl = miniSpeechEl;
    this.chatContainer = chatContainer;
    this.chatInput = chatInput;
    this.chatSendBtn = chatSendBtn;
    
    // Metadata sidebar elements
    this.metaProfile = metadataEls.profile;
    this.metaProficiency = metadataEls.proficiency;
    this.metaHours = metadataEls.hours;
    this.metaJobs = metadataEls.jobs;

    this.init();
  }

  init() {
    this.updateSpeechBubble();
    this.updateChatView();
    this.updateMetadata();

    // Subscribe to events
    subscribe('checkedTasks', () => {
      this.updateSpeechBubble();
      this.updateMetadata();
    });
    
    subscribe('proofOfWorkSubmitted', () => {
      this.updateSpeechBubble();
      this.updateMetadata();
    });

    subscribe('simulatorCompleted', () => {
      this.updateSpeechBubble();
      this.updateMetadata();
    });

    subscribe('chatHistory', () => this.updateChatView());
    subscribe('userSettings', () => {
      this.updateSpeechBubble();
      this.updateMetadata();
    });
    
    this.bindEvents();
  }

  bindEvents() {
    if (this.chatSendBtn && this.chatInput) {
      this.chatSendBtn.addEventListener('click', () => this.handleSendMessage());
      this.chatInput.addEventListener('keydown', (e) => {
        if (e.key === "Enter") this.handleSendMessage();
      });
    }
  }

  getPhasePercent(phaseId) {
    const phase = roadmapData.find(p => p.id === phaseId);
    if (!phase) return 0;
    let total = 0, checked = 0;
    phase.topics.forEach(topic => {
      topic.tasks.forEach((_, idx) => {
        total++;
        if (state.checkedTasks[`${topic.id}_${idx}`]) checked++;
      });
    });
    return total === 0 ? 0 : Math.round((checked / total) * 100);
  }

  getContextSpeech() {
    const bg = state.userSettings.background;
    const loc = state.userSettings.location;
    
    const p1 = this.getPhasePercent('phase1');
    const p2 = this.getPhasePercent('phase2');
    const p3 = this.getPhasePercent('phase3');
    
    // Custom context evaluation
    if (state.proofOfWorkSubmitted) {
      return `Phenomenal job validating your Proof of Work repository! You have unlocked the highest tiers of Lead AI & Solutions Architect roles in ${loc}. Start applying now!`;
    }
    
    if (p3 >= 50) {
      return `You are diving deep into Advanced RAG. Make sure you complete your custom tool setups to unlock AI Agent Architect roles in ${loc}. Submit your Proof of Work next!`;
    }

    if (p2 >= 50) {
      return `You've nailed the NLP and Transformer modules. Knock out Gen AI System Design tasks in Phase 3 to unlock RAG Specialist roles in ${loc}.`;
    }

    if (p1 >= 50) {
      return `Your PyTorch tensor training is progressing well. Complete Phase 1 fully to unlock Junior Deep Learning Developer positions in the ${loc} tech market.`;
    }

    // Default welcome based on background
    if (bg === "backend") {
      return `Your backend skills are perfect for LangGraph agent workflows. Focus on filling deep learning foundations in Phase 1 to unlock initial roles in ${loc}.`;
    } else if (bg === "frontend") {
      return `As a frontend developer, you will shine building conversational agent panels. Start by checking off tensor math in Phase 1 to establish baseline AI aptitude.`;
    } else if (bg === "data") {
      return `Your analytical base means statistics is familiar. Focus on writing PyTorch models from scratch in Phase 1 to transition to applied ML engineering.`;
    } else {
      return `Welcome! Establish baseline deep learning math in Phase 1. Let's schedule a dedicated hour today to build a neural net.`;
    }
  }

  updateSpeechBubble() {
    if (!this.miniSpeechEl) return;
    const speech = this.getContextSpeech();
    this.miniSpeechEl.innerHTML = `<strong>AI Mentor Agent:</strong> ${speech}`;
  }

  updateChatView() {
    if (!this.chatContainer) return;
    this.chatContainer.innerHTML = "";
    state.chatHistory.forEach(msg => {
      const msgDiv = document.createElement("div");
      msgDiv.className = `chat-message ${msg.sender}`;
      msgDiv.innerHTML = `
        <div class="msg-avatar">${msg.sender === "agent" ? "A" : "U"}</div>
        <div class="msg-bubble">${msg.text}</div>
      `;
      this.chatContainer.appendChild(msgDiv);
    });
    this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
  }

  updateMetadata() {
    const bgLabels = { backend: "Backend", frontend: "Frontend", data: "Data Analyst", freshgrad: "Student" };
    const profLabels = { beginner: "Beginner", intermediate: "Intermediate", applied: "GenAI Dev", advanced: "Expert" };

    if (this.metaProfile) this.metaProfile.textContent = bgLabels[state.userSettings.background] || "-";
    if (this.metaProficiency) this.metaProficiency.textContent = profLabels[state.userSettings.skillLevel] || "-";
    if (this.metaHours) this.metaHours.textContent = `${state.userSettings.weeklyHours} hrs / wk`;

    if (this.metaJobs) {
      let unlocked = 0;
      jobsData.forEach(job => {
        if (job.requiresVerification) {
          if (state.proofOfWorkSubmitted) unlocked++;
        } else {
          const percent = this.getPhasePercent(job.unlockPhaseId);
          if (percent >= job.unlockPercentage) unlocked++;
        }
      });
      this.metaJobs.textContent = `${unlocked} / ${jobsData.length} unlocked`;
    }
  }

  handleSendMessage() {
    const text = this.chatInput.value.trim();
    if (!text) return;

    // Push user message
    const updatedChat = [...state.chatHistory, { sender: "user", text }];
    state.chatHistory = updatedChat;
    this.chatInput.value = "";

    // Generate responsive advice
    setTimeout(() => {
      const reply = this.getChatReply(text);
      state.chatHistory = [...state.chatHistory, { sender: "agent", text: reply }];
    }, 450);
  }

  getChatReply(userText) {
    const txt = userText.toLowerCase();
    const loc = state.userSettings.location || "Coimbatore";

    if (txt.includes("job") || txt.includes("naukri") || txt.includes("linkedin")) {
      return `I am parsing matches in **${loc}**. Standard roles require Phase 1-3 progress. The high-tier 'Solutions Architect' and 'Lead Data Scientist' positions are locked until your GitHub Proof of Work deployment is verified. Ask me: 'Which jobs are unlocked?' to see live matches.`;
    }

    if (txt.includes("weeks") || txt.includes("hours") || txt.includes("schedule")) {
      // Calculate remaining hours
      let remaining = 0;
      roadmapData.forEach(phase => {
        phase.topics.forEach(topic => {
          topic.tasks.forEach((_, tIdx) => {
            if (!state.checkedTasks[`${topic.id}_${tIdx}`]) {
              remaining += Math.ceil(topic.duration / topic.tasks.length);
            }
          });
        });
      });

      const weekly = state.userSettings.weeklyHours || 15;
      const weeks = Math.ceil(remaining / weekly);
      return `You have approximately **${remaining} hours** left on your curriculum. At your weekly rate of **${weekly} hours/week**, you will complete the path in about **${weeks} weeks**.`;
    }

    if (txt.includes("coimbatore") || txt.includes("bengaluru") || txt.includes("location")) {
      return `Your target job queries are set to: **Location: ${loc}**. I've configured Boolean strings such as \`("AI Agent" OR "RAG Specialist") AND "Python"\` to match local openings. You can modify your location by clicking the AI Profiler button.`;
    }

    return `I am evaluating your progress. Complete milestones in the Roadmap tab, interact with the Logic Sandbox, and check your System Design scores to build your profile. Tell me: what specific area (PyTorch, RAG, scaling, or job searches) should we optimize next?`;
  }
}
