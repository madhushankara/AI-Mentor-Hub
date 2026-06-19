import './style.css';
import { state, subscribe } from './state.js';
import { ProgressRing } from './components/ProgressRing.js';
import { RoadmapPhase } from './components/RoadmapPhase.js';
import { JobFeed } from './components/JobFeed.js';
import { AgentDialogue } from './components/AgentDialogue.js';
import { Sandbox } from './sandbox.js';
import { Simulator } from './simulator.js';
import { ProofOfWork } from './proof-of-work.js';

// DOM References
const onboardingModal = document.getElementById("onboarding-modal");
const btnWizardPrev = document.getElementById("btn-wizard-prev");
const btnWizardNext = document.getElementById("btn-wizard-next");
const wizardSteps = document.querySelectorAll(".wizard-step");
const hoursRangeInput = document.getElementById("input-weekly-hours");
const hoursDisplayVal = document.getElementById("hours-display-val");

// Navigation items
const navButtons = {
  roadmap: document.getElementById("btn-roadmap"),
  sandbox: document.getElementById("btn-sandbox"),
  simulator: document.getElementById("btn-simulator"),
  "proof-of-work": document.getElementById("btn-proof-of-work"),
  jobs: document.getElementById("btn-jobs"),
  chat: document.getElementById("btn-chat")
};

// Pages
const pages = {
  roadmap: document.getElementById("page-roadmap"),
  sandbox: document.getElementById("page-sandbox"),
  simulator: document.getElementById("page-simulator"),
  "proof-of-work": document.getElementById("page-proof-of-work"),
  jobs: document.getElementById("page-jobs"),
  chat: document.getElementById("page-chat")
};

// Onboarding selections
let currentStep = 1;
let selectedBackground = "backend";
let selectedSkillLevel = "beginner";
let selectedLocation = "Coimbatore"; // Default Coimbatore

// Initialize application components
function init() {
  setupOnboardingWizard();
  setupNavigation();

  // Instantiate Components
  const percentText = document.getElementById("global-progress-percent");
  const progressCircle = document.getElementById("progress-circle-indicator");
  new ProgressRing(percentText, progressCircle);

  const phaseList = document.getElementById("phases-list-container");
  const phaseDetail = document.getElementById("phase-detail-panel");
  new RoadmapPhase(phaseList, phaseDetail);

  const jobsGrid = document.getElementById("jobs-grid-container");
  const jobFeedInstance = new JobFeed(jobsGrid, null);

  // Bind filter buttons to JobFeed
  document.querySelectorAll(".jobs-sidebar .filter-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".jobs-sidebar .filter-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      jobFeedInstance.setFilter(e.target.dataset.filter);
    });
  });

  const miniSpeech = document.getElementById("agent-mini-speech");
  const chatMsgs = document.getElementById("chat-messages-container");
  const chatInput = document.getElementById("chat-input-field");
  const chatSendBtn = document.getElementById("btn-send-chat");
  const chatMetaEls = {
    profile: document.getElementById("chat-meta-profile"),
    proficiency: document.getElementById("chat-meta-proficiency"),
    hours: document.getElementById("chat-meta-hours"),
    jobs: document.getElementById("chat-meta-jobs")
  };
  new AgentDialogue(miniSpeech, chatMsgs, chatInput, chatSendBtn, chatMetaEls);

  // Instantiate Sandbox
  const sandboxRoot = document.getElementById("sandbox-component-root");
  new Sandbox(sandboxRoot);

  // Instantiate Simulator
  const simulatorRoot = document.getElementById("simulator-component-root");
  new Simulator(simulatorRoot);

  // Instantiate Proof of Work
  const powRoot = document.getElementById("pow-component-root");
  new ProofOfWork(powRoot);

  // Handle Initial State & Modal visibility
  const savedSettings = localStorage.getItem("ai_mentor_hub_v2_settings");
  if (!savedSettings) {
    showOnboarding();
  } else {
    onboardingModal.classList.remove("active");
    updateDashboardHeadline();
  }

  // Bind profile reopen button
  document.getElementById("btn-reopen-profile").addEventListener("click", () => {
    currentStep = 1;
    showOnboarding();
  });
}

// Onboarding Wizard Logic
function setupOnboardingWizard() {
  hoursRangeInput.addEventListener("input", (e) => {
    hoursDisplayVal.textContent = `${e.target.value} hrs/wk`;
  });

  // Selector cards
  bindCardSelections("onboarding-backgrounds", val => selectedBackground = val);
  bindCardSelections("onboarding-skills", val => selectedSkillLevel = val);
  bindCardSelections("onboarding-location", val => selectedLocation = val);

  btnWizardNext.addEventListener("click", () => {
    if (currentStep < 3) {
      currentStep++;
      renderWizardStep();
    } else {
      // Save settings using proxy state
      state.userSettings = {
        background: selectedBackground,
        skillLevel: selectedSkillLevel,
        weeklyHours: parseInt(hoursRangeInput.value),
        location: selectedLocation
      };
      
      onboardingModal.classList.remove("active");
      updateDashboardHeadline();
    }
  });

  btnWizardPrev.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      renderWizardStep();
    }
  });
}

function bindCardSelections(containerId, callback) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.addEventListener("click", (e) => {
    const card = e.target.closest(".select-card");
    if (!card) return;

    container.querySelectorAll(".select-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    callback(card.dataset.value);
  });
}

function showOnboarding() {
  if (state.userSettings) {
    selectedBackground = state.userSettings.background;
    selectedSkillLevel = state.userSettings.skillLevel;
    selectedLocation = state.userSettings.location;
    hoursRangeInput.value = state.userSettings.weeklyHours;
    hoursDisplayVal.textContent = `${state.userSettings.weeklyHours} hrs/wk`;

    preselectCard("onboarding-backgrounds", selectedBackground);
    preselectCard("onboarding-skills", selectedSkillLevel);
    preselectCard("onboarding-location", selectedLocation);
  }

  onboardingModal.classList.add("active");
  renderWizardStep();
}

function preselectCard(containerId, value) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll(".select-card").forEach(card => {
    if (card.dataset.value === value) card.classList.add("selected");
    else card.classList.remove("selected");
  });
}

function renderWizardStep() {
  wizardSteps.forEach((step, idx) => {
    step.classList.toggle("active", idx + 1 === currentStep);
  });

  btnWizardPrev.style.visibility = currentStep === 1 ? "hidden" : "visible";
  btnWizardNext.textContent = currentStep === 3 ? "Generate AI Career Path" : "Next";
}

function updateDashboardHeadline() {
  const headline = document.getElementById("dashboard-headline");
  if (!headline || !state.userSettings) return;

  const bgNames = {
    backend: "Backend Architect",
    frontend: "Frontend Specialist",
    data: "Data Architect",
    freshgrad: "Engineering Graduate"
  };

  headline.textContent = `AI Mentor Hub Plan: ${bgNames[state.userSettings.background]} ➔ AI Specialist (${state.userSettings.location})`;
}

// Navigation & Tab Switching
function setupNavigation() {
  Object.keys(navButtons).forEach(tabKey => {
    const btn = navButtons[tabKey];
    if (btn) {
      btn.addEventListener("click", () => {
        state.activeTab = tabKey;
      });
    }
  });

  // React to proxy state activeTab changes
  subscribe("activeTab", (tabValue) => {
    Object.keys(navButtons).forEach(key => {
      const btn = navButtons[key];
      if (btn) btn.classList.toggle("active", key === tabValue);
    });

    Object.keys(pages).forEach(key => {
      const page = pages[key];
      if (page) page.classList.toggle("active", key === tabValue);
    });
  });

  // Ensure initial active tab matches state
  const initialTab = state.activeTab || "roadmap";
  Object.keys(navButtons).forEach(key => {
    if (navButtons[key]) navButtons[key].classList.toggle("active", key === initialTab);
  });
  Object.keys(pages).forEach(key => {
    if (pages[key]) pages[key].classList.toggle("active", key === initialTab);
  });
}

// Fire initial build hooks
init();
