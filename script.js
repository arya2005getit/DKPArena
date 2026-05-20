const DEFAULT_STATE = {
  tokens: 2450,
  subscription: "Free",
  viewerCount: 42815,
  user: {
    name: "Phantom_Ace",
    email: "player@email.com",
    level: "Elite Competitor",
    region: "Asia Pacific",
    team: "Kinetic Reapers"
  },
  registrations: [
    {
      title: "Global Apex Invitationals",
      type: "registration",
      change: -300,
      detail: "Regional qualifier slot reserved",
      at: new Date().toLocaleDateString()
    },
    {
      title: "Practice Lab Reward",
      type: "reward",
      change: 120,
      detail: "Aim training streak bonus",
      at: new Date().toLocaleDateString()
    }
  ],
  chat: [
    { user: "NeonShadow", text: "Final ring is going to be chaos. Kinetic has momentum.", tag: "SUB" },
    { user: "System_Bot", text: "Drops are enabled for Prime and Elite subscribers.", tag: "MOD" },
    { user: "CasterNova", text: "That flank timing was perfect. Textbook execution.", tag: "PRO" }
  ]
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function readState() {
  const stored = localStorage.getItem("ke_state");
  if (!stored) return clone(DEFAULT_STATE);

  try {
    return { ...clone(DEFAULT_STATE), ...JSON.parse(stored) };
  } catch (error) {
    return clone(DEFAULT_STATE);
  }
}

let appState = readState();

function saveState() {
  localStorage.setItem("ke_state", JSON.stringify(appState));
}

function isAuthPage() {
  return /login|signup/.test(location.pathname);
}

function isLoggedIn() {
  return localStorage.getItem("user") === "yes";
}

function protectPages() {
  if (!isLoggedIn() && !isAuthPage()) {
    window.location.href = "login.html";
  }
}

function text(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function addActivity(title, type, change, detail) {
  appState.registrations.unshift({
    title,
    type,
    change,
    detail,
    at: new Date().toLocaleString()
  });
  appState.registrations = appState.registrations.slice(0, 8);
}

function syncChrome() {
  text("[data-user-name]", appState.user.name);
  text("[data-user-email]", appState.user.email);
  text("[data-user-level]", appState.user.level);
  text("[data-user-region]", appState.user.region);
  text("[data-user-team]", appState.user.team);
  text("[data-subscription]", appState.subscription);
  text("[data-token-count]", formatNumber(appState.tokens));
  text("[data-viewers]", `${formatNumber(appState.viewerCount)} watching`);

  document.querySelectorAll("[data-subscription-card]").forEach((card) => {
    card.classList.toggle("active-plan", card.dataset.subscriptionCard === appState.subscription);
  });
}

function renderActivity() {
  const list = document.querySelector("[data-activity-list]");
  if (!list) return;

  list.innerHTML = appState.registrations
    .map((item) => {
      const amountClass = item.change >= 0 ? "positive" : "negative";
      const amountPrefix = item.change >= 0 ? "+" : "";
      return `
        <div class="activity-item">
          <div class="activity-copy">
            <strong>${item.title}</strong>
            <div class="muted small">${item.detail}</div>
          </div>
          <div style="text-align:right">
            <div class="activity-amount ${amountClass}">${amountPrefix}${item.change} perks</div>
            <div class="muted small">${item.at}</div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderChat() {
  const list = document.querySelector("[data-chat-messages]");
  if (!list) return;

  list.innerHTML = appState.chat
    .map(
      (item) => `
        <div class="chat-message">
          <strong>${item.user}${item.tag ? ` - ${item.tag}` : ""}</strong>
          <div class="muted">${item.text}</div>
        </div>
      `
    )
    .join("");

  list.scrollTop = list.scrollHeight;
}

function earnTokens(amount = 20) {
  appState.tokens += amount;
  addActivity("Training Session Complete", "reward", amount, "Mechanical drills finished");
  saveState();
  syncChrome();
  renderActivity();
  alert(`Earned ${amount} perks.`);
}

function buyTokens(amount = 500) {
  appState.tokens += amount;
  addActivity("Wallet Top-Up", "wallet", amount, "Prototype wallet recharge");
  saveState();
  syncChrome();
  renderActivity();
  alert(`Added ${amount} perks to your wallet.`);
}

function joinTournament(name, cost) {
  if (appState.tokens < cost) {
    alert("Not enough perks for this registration.");
    return;
  }

  appState.tokens -= cost;
  addActivity(name, "registration", -cost, "Tournament seat confirmed");
  saveState();
  syncChrome();
  renderActivity();
  alert(`${name} registration confirmed.`);
}

function upgradeSubscription(plan, cost) {
  if (appState.subscription === plan) {
    alert(`${plan} is already active.`);
    return;
  }

  if (cost > 0 && appState.tokens < cost) {
    alert("You need more perks before upgrading.");
    return;
  }

  if (cost > 0) {
    appState.tokens -= cost;
    addActivity(`${plan} subscription`, "subscription", -cost, "Membership upgraded");
  } else {
    addActivity(`${plan} subscription`, "subscription", 0, "Free membership activated");
  }

  appState.subscription = plan;
  saveState();
  syncChrome();
  renderActivity();
  alert(`${plan} plan activated.`);
}

function toggleStream() {
  const button = document.querySelector("[data-stream-toggle]");
  const label = document.querySelector("[data-stream-status]");
  if (!button || !label) return;

  const paused = button.dataset.paused === "true";
  button.dataset.paused = String(!paused);
  button.textContent = paused ? "Pause Stream" : "Resume Stream";
  label.textContent = paused ? "Broadcast live" : "Stream paused";

  if (paused) {
    appState.viewerCount += 87;
  } else {
    appState.viewerCount = Math.max(18000, appState.viewerCount - 61);
  }

  saveState();
  syncChrome();
}

function submitChat(event) {
  event.preventDefault();
  const input = document.querySelector("[data-chat-input]");
  if (!input) return;

  const message = input.value.trim();
  if (!message) return;

  appState.chat.push({
    user: appState.user.name,
    text: message,
    tag: appState.subscription === "Elite" ? "ELITE" : ""
  });

  appState.chat = appState.chat.slice(-12);
  input.value = "";
  saveState();
  renderChat();
}

function goBack() {
  window.history.back();
}

function login() {
  localStorage.setItem("user", "yes");
  window.location.href = "index.html";
}

function signup() {
  localStorage.setItem("user", "yes");
  saveState();
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

function bindForms() {
  const loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      login();
    });
  }

  const signupForm = document.querySelector("[data-signup-form]");
  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.querySelector("[data-signup-name]");
      const emailInput = document.querySelector("[data-signup-email]");

      if (nameInput && nameInput.value.trim()) {
        appState.user.name = nameInput.value.trim();
      }

      if (emailInput && emailInput.value.trim()) {
        appState.user.email = emailInput.value.trim();
      }

      saveState();
      signup();
    });
  }

  const chatForm = document.querySelector("[data-chat-form]");
  if (chatForm) {
    chatForm.addEventListener("submit", submitChat);
  }
}

protectPages();
saveState();
document.addEventListener("DOMContentLoaded", () => {
  syncChrome();
  renderActivity();
  renderChat();
  bindForms();
});

