// AI Mentor Hub Centralized State Manager (Proxy-based)

// Default settings
const defaultState = {
  userSettings: {
    background: "backend",
    skillLevel: "beginner",
    weeklyHours: 15,
    location: "Coimbatore" // Default location target as requested
  },
  checkedTasks: {},
  proofOfWorkSubmitted: false,
  proofOfWorkUrl: "",
  simulatorCompleted: false,
  simulatorScore: 0,
  activeTab: "roadmap",
  chatHistory: [
    {
      sender: "agent",
      text: "Greetings! I'm AI Mentor, your Career Mentor. I've designed a specialized path mapping out the core math, PyTorch foundations, and advanced RAG/Agent frameworks you need to build future-proof systems. Check off completed items in your roadmap, use the Sandbox, complete the Simulator, and verify your Proof of Work to unlock top-tier jobs!"
    }
  ]
};

// Internal state storage
let internalState = { ...defaultState };

// Registered listeners: { [property]: Array<Callback> }
const listeners = {};

// Helper to load state from LocalStorage
function loadStateFromStorage() {
  try {
    const savedSettings = localStorage.getItem("ai_mentor_hub_v2_settings");
    const savedTasks = localStorage.getItem("ai_mentor_hub_v2_tasks");
    const savedPOW = localStorage.getItem("ai_mentor_hub_v2_pow");
    const savedSim = localStorage.getItem("ai_mentor_hub_v2_sim");
    const savedTab = localStorage.getItem("ai_mentor_hub_v2_tab");
    const savedChat = localStorage.getItem("ai_mentor_hub_v2_chat");

    if (savedSettings) internalState.userSettings = JSON.parse(savedSettings);
    if (savedTasks) internalState.checkedTasks = JSON.parse(savedTasks);
    if (savedPOW) {
      const pow = JSON.parse(savedPOW);
      internalState.proofOfWorkSubmitted = pow.submitted;
      internalState.proofOfWorkUrl = pow.url;
    }
    if (savedSim) {
      const sim = JSON.parse(savedSim);
      internalState.simulatorCompleted = sim.completed;
      internalState.simulatorScore = sim.score;
    }
    if (savedTab) internalState.activeTab = savedTab;
    if (savedChat) internalState.chatHistory = JSON.parse(savedChat);
  } catch (error) {
    console.error("Failed to load state from localStorage:", error);
  }
}

// Helper to save specific state portions to LocalStorage
function saveStateToStorage(prop, value) {
  try {
    switch (prop) {
      case "userSettings":
        localStorage.setItem("ai_mentor_hub_v2_settings", JSON.stringify(value));
        break;
      case "checkedTasks":
        localStorage.setItem("ai_mentor_hub_v2_tasks", JSON.stringify(value));
        break;
      case "proofOfWorkSubmitted":
      case "proofOfWorkUrl":
        localStorage.setItem("ai_mentor_hub_v2_pow", JSON.stringify({
          submitted: internalState.proofOfWorkSubmitted,
          url: internalState.proofOfWorkUrl
        }));
        break;
      case "simulatorCompleted":
      case "simulatorScore":
        localStorage.setItem("ai_mentor_hub_v2_sim", JSON.stringify({
          completed: internalState.simulatorCompleted,
          score: internalState.simulatorScore
        }));
        break;
      case "activeTab":
        localStorage.setItem("ai_mentor_hub_v2_tab", value);
        break;
      case "chatHistory":
        localStorage.setItem("ai_mentor_hub_v2_chat", JSON.stringify(value));
        break;
    }
  } catch (error) {
    console.error("Failed to save state to localStorage:", error);
  }
}

// Initialize state from storage before wrapping in proxy
loadStateFromStorage();

// Create reactive proxy
export const state = new Proxy(internalState, {
  get(target, prop) {
    return target[prop];
  },
  set(target, prop, value) {
    if (JSON.stringify(target[prop]) === JSON.stringify(value)) {
      return true; // No change
    }

    target[prop] = value;
    saveStateToStorage(prop, value);

    // Trigger listeners registered for this property
    if (listeners[prop]) {
      listeners[prop].forEach(callback => {
        try {
          callback(value);
        } catch (e) {
          console.error(`Error in state listener for "${prop}":`, e);
        }
      });
    }

    // Trigger universal state update listener if registered
    if (listeners["*"]) {
      listeners["*"].forEach(callback => {
        try {
          callback(prop, value);
        } catch (e) {
          console.error("Error in universal state listener:", e);
        }
      });
    }

    return true;
  }
});

/**
 * Subscribe to changes on a specific state property
 * @param {string} prop - The property name (or "*" for all changes)
 * @param {Function} callback - The callback function to run when updated
 */
export function subscribe(prop, callback) {
  if (!listeners[prop]) {
    listeners[prop] = [];
  }
  listeners[prop].push(callback);
  
  // Return an unsubscribe function
  return () => {
    listeners[prop] = listeners[prop].filter(cb => cb !== callback);
  };
}

/**
 * Resets the state back to default values
 */
export function resetState() {
  localStorage.clear();
  Object.keys(defaultState).forEach(key => {
    state[key] = Array.isArray(defaultState[key]) 
      ? [...defaultState[key]] 
      : typeof defaultState[key] === "object" 
        ? { ...defaultState[key] } 
        : defaultState[key];
  });
}
