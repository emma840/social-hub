// Demo UI only: real account linking must be implemented with each provider's OAuth flow.
const providerInfo = {
  google: { name: "Google", logo: "G", cls: "google-logo" },
  facebook: { name: "Facebook", logo: "f", cls: "facebook-logo" },
  instagram: { name: "Instagram", logo: "◎", cls: "instagram-logo" },
  tiktok: { name: "TikTok", logo: "♪", cls: "tiktok-logo" },
  x: { name: "X", logo: "𝕏", cls: "x-logo" }
};

const connected = new Set();
const buttons = document.querySelectorAll(".connect-btn");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}

function updateSummary() {
  const total = connected.size;
  document.getElementById("connectedTotal").textContent = total;
  document.getElementById("navCount").textContent = total;
  document.getElementById("statusText").textContent = total ? `${total} connected` : "Not connected";
  document.getElementById("statusSub").textContent = total ? "Your demo connections are listed below" : "Connect a platform to get started";
}

function addActivity(provider, action) {
  const item = providerInfo[provider];
  const row = document.createElement("div");
  row.className = "activity-item";
  const logo = document.createElement("div");
  logo.className = `platform-logo ${item.cls}`;
  logo.textContent = item.logo;
  const details = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = `${item.name} ${action}`;
  const time = document.createElement("small");
  time.textContent = "Just now · Demo preview";
  details.append(title, time);
  row.append(logo, details);
  const list = document.getElementById("activityList");
  if (list.querySelector(".empty-activity")) list.innerHTML = "";
  list.prepend(row);
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const provider = button.dataset.provider;
    // No passwords are requested or stored. This starter shows the UI state only.
    if (connected.has(provider)) {
      connected.delete(provider);
      button.classList.remove("connected");
      button.innerHTML = `Connect ${providerInfo[provider].name} <span>↗</span>`;
      addActivity(provider, "disconnected (demo)");
      showToast(`${providerInfo[provider].name} removed from this demo.`);
    } else {
      showToast(`Demo preview: ${providerInfo[provider].name} OAuth is not configured yet. No account was connected.`);
      return;
    }
    updateSummary();
  });
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => document.getElementById("sidebar").classList.remove("open"));
});
updateSummary();