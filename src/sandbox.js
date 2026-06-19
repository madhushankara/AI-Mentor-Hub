import { subscribe } from './state.js';

const mockTransactions = [
  { id: "tx_101", user: "Ravi K.", age: 24, amount: 12000, baseFraudScore: 0.88, cat: "Electronics" },
  { id: "tx_102", user: "Meera S.", age: 17, amount: 6500, baseFraudScore: 0.45, cat: "Apparel" },
  { id: "tx_103", user: "Anil M.", age: 45, amount: 150, baseFraudScore: 0.05, cat: "Grocery" },
  { id: "tx_104", user: "Sneha P.", age: 29, amount: 9800, baseFraudScore: 0.72, cat: "Travel" },
  { id: "tx_105", user: "Vijay D.", age: 16, amount: 11000, baseFraudScore: 0.95, cat: "Gaming" },
  { id: "tx_106", user: "Priya R.", age: 35, amount: 450, baseFraudScore: 0.12, cat: "Dining" },
  { id: "tx_107", user: "Karan B.", age: 22, amount: 18000, baseFraudScore: 0.82, cat: "Electronics" },
  { id: "tx_108", user: "Deepa N.", age: 50, amount: 200, baseFraudScore: 0.08, cat: "Grocery" },
  { id: "tx_109", user: "Arjun A.", age: 19, amount: 5500, baseFraudScore: 0.61, cat: "Entertainment" },
  { id: "tx_110", user: "Zara T.", age: 31, amount: 14000, baseFraudScore: 0.79, cat: "Jewelry" }
];

export class Sandbox {
  constructor(container) {
    this.container = container;
    this.deterministicFilter = { ageLimit: 18, amountLimit: 5000 };
    this.probabilisticConfig = { threshold: 0.7, temp: 0.2, drift: false };
    this.init();
  }

  init() {
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <div class="sandbox-wrapper">
        <div class="sandbox-intro glass-panel">
          <h3>Deterministic vs. Probabilistic Logic Sandbox</h3>
          <p>
            Traditional software engineering is <strong>deterministic</strong>: it relies on static logic branches. 
            AI engineering is <strong>probabilistic</strong>: it evaluates confidence scores and manages dynamic, shifting data distributions (drift). 
            Tweak the variables below to see the divergence in action.
          </p>
        </div>

        <div class="sandbox-split">
          <!-- Left: Deterministic -->
          <div class="sandbox-panel deterministic-side glass-panel">
            <div class="panel-header">
              <span class="panel-badge badge-deterministic">Deterministic Logic</span>
              <h4>Boolean Rules Engine</h4>
            </div>
            
            <div class="sandbox-controls">
              <div class="control-group">
                <label>SQL Filter Rules:</label>
                <div style="display: flex; gap: 10px; margin-top: 6px;">
                  <select id="det-age-select" class="sandbox-select">
                    <option value="0">All Ages</option>
                    <option value="18" selected>Age > 18</option>
                    <option value="25">Age > 25</option>
                    <option value="30">Age > 30</option>
                  </select>
                  <select id="det-amount-select" class="sandbox-select">
                    <option value="0">All Amounts</option>
                    <option value="1000">Amount > ₹1,000</option>
                    <option value="5000" selected>Amount > ₹5,000</option>
                    <option value="10000">Amount > ₹10,000</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="code-view">
              <pre><code><span class="code-keyword">SELECT</span> * <span class="code-keyword">FROM</span> transactions 
<span class="code-keyword">WHERE</span> age > <span class="code-number" id="code-age-val">${this.deterministicFilter.ageLimit}</span> 
  <span class="code-keyword">AND</span> amount > <span class="code-number" id="code-amount-val">${this.deterministicFilter.amountLimit}</span>;</code></pre>
            </div>

            <div class="table-container">
              <table class="sandbox-table">
                <thead>
                  <tr>
                    <th>Tx ID</th>
                    <th>User</th>
                    <th>Age</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody id="det-table-body">
                  <!-- Rendered dynamically -->
                </tbody>
              </table>
            </div>
          </div>

          <!-- Right: Probabilistic -->
          <div class="sandbox-panel probabilistic-side glass-panel">
            <div class="panel-header">
              <span class="panel-badge badge-probabilistic">Probabilistic Model</span>
              <h4>ML Inference Classifier</h4>
            </div>

            <div class="sandbox-controls">
              <div class="control-group">
                <label>Confidence Threshold: <span class="slider-val" id="val-threshold">${this.probabilisticConfig.threshold}</span></label>
                <input type="range" id="prob-threshold-range" min="0.3" max="0.95" step="0.05" value="${this.probabilisticConfig.threshold}" />
              </div>
              <div class="control-group">
                <label>Temperature (Variance): <span class="slider-val" id="val-temp">${this.probabilisticConfig.temp}</span></label>
                <input type="range" id="prob-temp-range" min="0.0" max="1.0" step="0.1" value="${this.probabilisticConfig.temp}" />
              </div>
              <div style="display: flex; gap: 20px; align-items: center; margin-top: 10px;">
                <label class="checkbox-label">
                  <input type="checkbox" id="prob-drift-checkbox" ${this.probabilisticConfig.drift ? "checked" : ""} />
                  <span class="checkbox-custom"></span>
                  <span>Simulate Data Drift (Shift distribution)</span>
                </label>
              </div>
            </div>

            <div class="code-view">
              <pre><code><span class="code-comment"># ML inference loop</span>
pred_fraud = model.predict(tx)
is_flagged = pred_fraud.score >= <span class="code-number" id="code-threshold-val">${this.probabilisticConfig.threshold}</span>
<span class="code-keyword">if</span> is_flagged:
    flag_transaction(tx)</code></pre>
            </div>

            <div class="table-container">
              <table class="sandbox-table">
                <thead>
                  <tr>
                    <th>Tx ID</th>
                    <th>Prob Score</th>
                    <th>Prediction</th>
                    <th>Confidence Status</th>
                  </tr>
                </thead>
                <tbody id="prob-table-body">
                  <!-- Rendered dynamically -->
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents();
    this.updateTables();
  }

  bindEvents() {
    // Deterministic Selectors
    const ageSelect = this.container.querySelector('#det-age-select');
    const amountSelect = this.container.querySelector('#det-amount-select');

    if (ageSelect) {
      ageSelect.addEventListener('change', (e) => {
        this.deterministicFilter.ageLimit = parseInt(e.target.value);
        this.container.querySelector('#code-age-val').textContent = this.deterministicFilter.ageLimit;
        this.updateTables();
      });
    }

    if (amountSelect) {
      amountSelect.addEventListener('change', (e) => {
        this.deterministicFilter.amountLimit = parseInt(e.target.value);
        this.container.querySelector('#code-amount-val').textContent = this.deterministicFilter.amountLimit;
        this.updateTables();
      });
    }

    // Probabilistic Sliders
    const thresholdRange = this.container.querySelector('#prob-threshold-range');
    const tempRange = this.container.querySelector('#prob-temp-range');
    const driftCheckbox = this.container.querySelector('#prob-drift-checkbox');

    if (thresholdRange) {
      thresholdRange.addEventListener('input', (e) => {
        this.probabilisticConfig.threshold = parseFloat(e.target.value);
        this.container.querySelector('#val-threshold').textContent = this.probabilisticConfig.threshold.toFixed(2);
        this.container.querySelector('#code-threshold-val').textContent = this.probabilisticConfig.threshold.toFixed(2);
        this.updateTables();
      });
    }

    if (tempRange) {
      tempRange.addEventListener('input', (e) => {
        this.probabilisticConfig.temp = parseFloat(e.target.value);
        this.container.querySelector('#val-temp').textContent = this.probabilisticConfig.temp.toFixed(1);
        this.updateTables();
      });
    }

    if (driftCheckbox) {
      driftCheckbox.addEventListener('change', (e) => {
        this.probabilisticConfig.drift = e.target.checked;
        this.updateTables();
      });
    }
  }

  updateTables() {
    this.updateDeterministicTable();
    this.updateProbabilisticTable();
  }

  updateDeterministicTable() {
    const tbody = this.container.querySelector('#det-table-body');
    if (!tbody) return;

    tbody.innerHTML = "";
    const filtered = mockTransactions.filter(tx => 
      tx.age > this.deterministicFilter.ageLimit && 
      tx.amount > this.deterministicFilter.amountLimit
    );

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">0 records matched.</td></tr>`;
      return;
    }

    filtered.forEach(tx => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="font-family: var(--font-mono); font-size: 0.8rem;">${tx.id}</td>
        <td>${tx.user}</td>
        <td>${tx.age}</td>
        <td style="font-weight: 500;">₹${tx.amount.toLocaleString()}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  updateProbabilisticTable() {
    const tbody = this.container.querySelector('#prob-table-body');
    if (!tbody) return;

    tbody.innerHTML = "";
    const threshold = this.probabilisticConfig.threshold;
    const temp = this.probabilisticConfig.temp;
    const isDrifting = this.probabilisticConfig.drift;

    mockTransactions.forEach(tx => {
      // Calculate probabilistic score with temperature variance and drift shift
      // Data Drift pushes the distribution down (makes fraud harder to detect, or creates false flags)
      const driftShift = isDrifting ? -0.25 : 0;
      
      // Random variance based on temperature
      const noise = (Math.random() - 0.5) * temp * 0.3;
      
      let finalScore = tx.baseFraudScore + driftShift + noise;
      finalScore = Math.max(0, Math.min(1, finalScore)); // clamp between 0 and 1

      const isFlagged = finalScore >= threshold;

      const tr = document.createElement("tr");
      
      // Flash glowing elements if state changes or is active
      const statusClass = isFlagged ? "fraud-flagged" : "fraud-safe";
      const statusLabel = isFlagged ? "🔴 FRAUD" : "🟢 OK";
      
      tr.innerHTML = `
        <td style="font-family: var(--font-mono); font-size: 0.8rem;">${tx.id}</td>
        <td style="font-family: var(--font-mono); font-weight: bold; color: ${isFlagged ? "var(--warning)" : "var(--text-secondary)"};">
          ${Math.round(finalScore * 100)}%
        </td>
        <td><span class="fraud-badge ${statusClass}">${statusLabel}</span></td>
        <td>
          <span style="font-size: 0.75rem; color: var(--text-muted);">
            Confidence: ${Math.round(Math.abs(finalScore - threshold) * 100)}%
          </span>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }
}
