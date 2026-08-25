const EVENT_MS = 12 * 60 * 60 * 1000;
const STORAGE_KEY = "xrp-live-event-end";

function getEndTime() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && !Number.isNaN(Number(saved))) return Number(saved);
  const end = Date.now() + EVENT_MS;
  localStorage.setItem(STORAGE_KEY, String(end));
  return end;
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function renderCountdown() {
  const left = Math.max(0, getEndTime() - Date.now());
  const hours = Math.floor(left / 3_600_000);
  const minutes = Math.floor((left % 3_600_000) / 60_000);
  const seconds = Math.floor((left % 60_000) / 1000);

  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = pad(value);
  };

  set("hours", hours);
  set("minutes", minutes);
  set("seconds", seconds);

  if (left === 0) {
    document.querySelectorAll("[data-live-only]").forEach((el) => {
      el.style.display = "none";
    });
    document.querySelectorAll("[data-ended-only]").forEach((el) => {
      el.style.display = el.classList.contains("live") ? "inline-flex" : "block";
    });
  }
}

function setupCookies() {
  const banner = document.getElementById("cookie-banner");
  if (!banner) return;
  if (!localStorage.getItem("cookie-consent")) banner.classList.add("show");

  banner.querySelectorAll("[data-consent]").forEach((btn) => {
    btn.addEventListener("click", () => {
      localStorage.setItem("cookie-consent", btn.dataset.consent);
      banner.classList.remove("show");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupCookies();
  renderCountdown();
  setInterval(renderCountdown, 1000);
});
