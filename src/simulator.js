import { state, subscribe } from './state.js';

const mcqQuestions = [
  {
    id: "q1",
    question: "1. What is the query search time complexity for a flat vector index vs. an HNSW (Hierarchical Navigable Small World) index?",
    options: [
      { text: "Flat is O(1) search time; HNSW is O(log N)", isCorrect: false },
      { text: "Flat is O(N) search time; HNSW is O(log N)", isCorrect: true },
      { text: "Flat is O(N log N) search time; HNSW is O(N)", isCorrect: false },
      { text: "Flat is O(log N) search time; HNSW is O(N)", isCorrect: false }
    ],
    explanation: "Flat indexing performs exhaustive search, scanning every single vector, making search time O(N). HNSW builds a multi-layer graph search index, reducing average search time to logarithmic O(log N) complexity at the cost of memory."
  },
  {
    id: "q2",
    question: "2. How does a database's Full-Text Search (FTS) index compare to a standard B-Tree index for text retrieval?",
    options: [
      { text: "B-Tree is optimized for lexical searches; FTS is only for floats.", isCorrect: false },
      { text: "FTS uses inverted indices for word lookup; B-Tree is for range/equality checks.", isCorrect: true },
      { text: "FTS is deterministic; B-Tree relies on vector embeddings.", isCorrect: false },
      { text: "They behave identically for wildcard characters.", isCorrect: false }
    ],
    explanation: "Standard B-Tree indexes search for prefixes or exact matches, slowing down dramatically for wildcards or middle-of-text searches. FTS splits text into lexemes and builds an inverted index, allowing instant document search based on keywords."
  },
  {
    id: "q3",
    question: "3. If your production model is suffering from 'Data Drift' in a live deployment, what is the best immediate response?",
    options: [
      { text: "Increase model temperature to bypass strict rules.", isCorrect: false },
      { text: "Re-evaluate prompt templates and inject dummy context.", isCorrect: false },
      { text: "Collect fresh inference queries, label them, and re-train/fine-tune the model.", isCorrect: true },
      { text: "Scale up vector index dimensions.", isCorrect: false }
    ],
    explanation: "Data drift represents a shift in the statistical distribution of input data. The correct solution is collecting current user logs, labeling them to match the drifted patterns, and retraining or fine-tuning the model to align with new distributions."
  }
];

const targetKeywords = [
  { term: "vector database", match: /vector\s*(database|db|store)/i, label: "Vector Database Strategy" },
  { term: "hybrid search", match: /hybrid\s*search/i, label: "Hybrid Search (BM25 + Dense)" },
  { term: "reranker", match: /re-?rank/i, label: "Retrieval Re-ranking (Cohere/BGE)" },
  { term: "chunking", match: /chunk(ing|size)?/i, label: "Document Chunking/Overlap Strategy" },
  { term: "caching", match: /cach(e|ing|es)/i, label: "Response Caching (Redis/GPTCache)" },
  { term: "evaluation", match: /eval(uate|uation|as)/i, label: "RAG Evaluation (Ragas/TruLens)" }
];

export class Simulator {
  constructor(container) {
    this.container = container;
    this.userAnswers = {}; // { q1: index, q2: index }
    this.mcqSubmitted = false;
    this.systemDesignText = "";
    this.systemDesignScore = null;
    this.evaluationReport = null;
    this.init();
  }

  init() {
    this.render();
    subscribe('simulatorCompleted', () => this.render());
  }

  render() {
    const isCompleted = state.simulatorCompleted;
    const currentScore = state.simulatorScore;

    this.container.innerHTML = `
      <div class="simulator-wrapper">
        <div class="simulator-intro glass-panel">
          <h3>Aptitude & System Design Simulator</h3>
          <p>
            Prove your readiness. Software engineers transitioning to AI must demonstrate logical computational aptitude and understand vector-data pipelines. Complete the MCQs and write a System Design plan to verify proficiency.
          </p>
        </div>

        <div class="simulator-grid">
          <!-- Left: MCQ Quiz -->
          <div class="simulator-panel quiz-section glass-panel">
            <div class="panel-header">
              <span class="panel-badge badge-deterministic">Logical MCQs</span>
              <h4>Vector & Database Aptitude</h4>
            </div>

            <div class="mcq-container" id="mcq-questions-container">
              <!-- Rendered Dynamically -->
            </div>
            
            <div class="quiz-footer" style="margin-top: 20px;">
              <button class="btn btn-primary" id="btn-submit-quiz" style="width: 100%;">Submit Quiz Answers</button>
            </div>
          </div>

          <!-- Right: System Design Mock -->
          <div class="simulator-panel system-design-section glass-panel">
            <div class="panel-header">
              <span class="panel-badge badge-probabilistic">System Design</span>
              <h4>RAG Pipeline Interview</h4>
            </div>

            <div class="sys-design-prompt">
              <strong>Interview Question:</strong><br />
              "Design a scalable RAG pipeline to search proprietary legal documentation. How do you ingest data, query it, prevent hallucinations, and guarantee sub-second latency?"
            </div>

            <div class="sys-design-editor">
              <textarea 
                id="sys-design-textarea" 
                placeholder="Type your system architecture explanation here... (Make sure to mention chunking strategies, vector databases, hybrid searches, re-rankers, caches, and evaluation tools to score well.)"
              ></textarea>
            </div>

            <button class="btn btn-primary" id="btn-submit-sysdesign" style="width: 100%; margin-top: 16px;">
              Evaluate Architecture
            </button>

            <div class="sys-design-report-container" id="sys-design-report" style="display: none;">
              <!-- Rendered Dynamically -->
            </div>
          </div>
        </div>

        <!-- Global Sim Completed Status Overlay -->
        ${isCompleted ? `
          <div class="sim-completed-overlay glass-panel">
            <div style="display: flex; align-items: center; justify-content: center; gap: 12px;">
              <div style="background: var(--success); width: 10px; height: 10px; border-radius: 50%;"></div>
              <h4 style="color: var(--success); font-family: var(--font-title); font-size: 1.15rem;">Profiler Verification Complete: Score ${currentScore}%</h4>
            </div>
          </div>
        ` : ""}
      </div>
    `;

    this.renderMCQ();
    this.bindEvents();
    
    // Pre-fill fields if user already typed
    if (this.systemDesignText) {
      this.container.querySelector('#sys-design-textarea').value = this.systemDesignText;
    }
    if (this.systemDesignScore !== null) {
      this.renderSystemDesignReport();
    }
  }

  renderMCQ() {
    const container = this.container.querySelector('#mcq-questions-container');
    if (!container) return;

    container.innerHTML = "";

    mcqQuestions.forEach((q, qIdx) => {
      const qDiv = document.createElement("div");
      qDiv.className = "mcq-block";
      qDiv.style.marginBottom = "24px";
      
      let optionsHTML = "";
      q.options.forEach((opt, optIdx) => {
        const isSelected = this.userAnswers[q.id] === optIdx;
        const optionClass = isSelected ? "selected" : "";
        
        let validationClass = "";
        if (this.mcqSubmitted) {
          if (opt.isCorrect) validationClass = "option-correct";
          else if (isSelected && !opt.isCorrect) validationClass = "option-incorrect";
        }

        optionsHTML += `
          <div class="mcq-option ${optionClass} ${validationClass}" data-q-id="${q.id}" data-opt-idx="${optIdx}">
            <div class="option-check-circle"></div>
            <span>${opt.text}</span>
          </div>
        `;
      });

      qDiv.innerHTML = `
        <h4 class="mcq-title" style="font-size: 0.95rem; margin-bottom: 12px; line-height: 1.4;">${q.question}</h4>
        <div class="mcq-options-list" style="display: flex; flex-direction: column; gap: 8px;">
          ${optionsHTML}
        </div>
        ${this.mcqSubmitted ? `
          <div class="mcq-explanation" style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 10px; padding: 8px; border-left: 2px solid var(--primary); background: rgba(255,255,255,0.02);">
            <strong>Explanation:</strong> ${q.explanation}
          </div>
        ` : ""}
      `;

      container.appendChild(qDiv);
    });
  }

  bindEvents() {
    // MCQ Option Selection
    this.container.querySelectorAll('.mcq-option').forEach(option => {
      option.addEventListener('click', (e) => {
        if (this.mcqSubmitted) return; // Locked after submit

        const target = e.currentTarget;
        const qId = target.dataset.qId;
        const optIdx = parseInt(target.dataset.optIdx);

        this.userAnswers[qId] = optIdx;

        // Re-render only MCQ list to keep things fast
        this.renderMCQ();
        this.bindEvents(); // Re-bind options
      });
    });

    // MCQ Submission
    const submitQuizBtn = this.container.querySelector('#btn-submit-quiz');
    if (submitQuizBtn) {
      submitQuizBtn.addEventListener('click', () => {
        // Verify all answered
        const answeredCount = Object.keys(this.userAnswers).length;
        if (answeredCount < mcqQuestions.length) {
          alert("Please answer all questions before submitting.");
          return;
        }

        this.mcqSubmitted = true;
        this.render(); // Redraw whole panel to show explanations
        this.checkGlobalCompletion();
      });
    }

    // System Design Submission
    const textarea = this.container.querySelector('#sys-design-textarea');
    if (textarea) {
      textarea.addEventListener('input', (e) => {
        this.systemDesignText = e.target.value;
      });
    }

    const submitSysBtn = this.container.querySelector('#btn-submit-sysdesign');
    if (submitSysBtn) {
      submitSysBtn.addEventListener('click', () => {
        const text = this.systemDesignText.trim();
        if (text.length < 50) {
          alert("Please write a more detailed explanation of your RAG architecture (at least 50 characters).");
          return;
        }

        this.evaluateSystemDesign(text);
      });
    }
  }

  evaluateSystemDesign(text) {
    let matchesCount = 0;
    const scoresReport = [];

    targetKeywords.forEach(kw => {
      const isMatched = kw.match.test(text);
      if (isMatched) matchesCount++;
      scoresReport.push({
        label: kw.label,
        matched: isMatched,
        term: kw.term
      });
    });

    // Score out of 100 based on keywords
    const score = Math.round((matchesCount / targetKeywords.length) * 100);

    this.systemDesignScore = score;
    this.evaluationReport = scoresReport;

    this.renderSystemDesignReport();
    this.checkGlobalCompletion();
  }

  renderSystemDesignReport() {
    const reportDiv = this.container.querySelector('#sys-design-report');
    if (!reportDiv) return;

    reportDiv.style.display = "block";

    let itemsHTML = "";
    this.evaluationReport.forEach(item => {
      itemsHTML += `
        <div class="report-row" style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 6px;">
          <span style="color: var(--text-secondary);">${item.label}</span>
          <span style="font-weight: bold; color: ${item.matched ? "var(--success)" : "var(--warning)"};">
            ${item.matched ? "✓ Matched" : "✗ Missing"}
          </span>
        </div>
      `;
    });

    // Custom feedback comments
    let feedback = "";
    if (this.systemDesignScore >= 80) {
      feedback = "Outstanding! You demonstrate a solid grasp of production constraints. You've addressed hybrid indexes, chunk boundaries, caching latencies, and evaluations.";
    } else if (this.systemDesignScore >= 50) {
      feedback = "Good start. Your design covers core mechanics. To make it enterprise-ready, consider detailing cache elements or testing metrics using evaluations (like Ragas).";
    } else {
      feedback = "Insufficient architecture details. An experienced engineer must address scaling parameters. Detail your choice of vector index, chunk dimensions, and caching schemes.";
    }

    reportDiv.innerHTML = `
      <div style="border-top: 1px solid var(--border-light); margin-top: 20px; padding-top: 16px;">
        <h4 style="font-family: var(--font-title); font-size: 1rem; margin-bottom: 12px; display: flex; justify-content: space-between;">
          <span>System Design Score:</span>
          <span style="color: ${this.systemDesignScore >= 70 ? "var(--success)" : "var(--warning)"};">${this.systemDesignScore}%</span>
        </h4>
        <div style="background: rgba(0,0,0,0.2); padding: 12px; border-radius: 8px; margin-bottom: 12px;">
          ${itemsHTML}
        </div>
        <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.45; font-style: italic;">
          ${feedback}
        </p>
      </div>
    `;
  }

  checkGlobalCompletion() {
    // MCQ completed + System Design evaluated
    if (this.mcqSubmitted && this.systemDesignScore !== null) {
      // Calculate MCQ accuracy score
      let mcqCorrect = 0;
      mcqQuestions.forEach(q => {
        const userAns = this.userAnswers[q.id];
        if (userAns !== undefined && q.options[userAns].isCorrect) {
          mcqCorrect++;
        }
      });
      const mcqScore = Math.round((mcqCorrect / mcqQuestions.length) * 100);

      // Average score
      const totalScore = Math.round((mcqScore + this.systemDesignScore) / 2);

      // Check if user passed threshold (e.g. 60%)
      if (totalScore >= 60) {
        state.simulatorScore = totalScore;
        state.simulatorCompleted = true;
        
        // Push notification
        state.chatHistory.push({
          sender: "agent",
          text: `System update: Simulator completed with a score of ${totalScore}%. You have validated your technical aptitude. Check the Job Market portal!`
        });
        state.chatHistory = [...state.chatHistory];
      }
    }
  }
}
