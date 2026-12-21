const tabs = [...document.querySelectorAll(".tab")];
const panels = [...document.querySelectorAll(".preview-panel")];
const previewUrl = document.getElementById("preview-url");
const urls = {
  "tab-roofing": "summitridge-roofing.example",
  "tab-plumbing": "clearflow-plumbing.example",
  "tab-outdoor": "greenline-outdoor.example",
};

function activateTab(tab) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-selected", String(selected));
  });
  panels.forEach((panel) => {
    const selected = panel.getAttribute("aria-labelledby") === tab.id;
    panel.classList.toggle("is-active", selected);
    panel.hidden = !selected;
  });
  if (previewUrl) previewUrl.textContent = urls[tab.id] || "";
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => activateTab(tab));
});

const form = document.getElementById("demo-form");
const success = document.getElementById("form-success");
const statusEl = document.getElementById("form-status");
const resetBtn = document.getElementById("reset-form");

function setError(name, message) {
  const el = document.querySelector(`[data-error-for="${name}"]`);
  if (el) el.textContent = message || "";
}

function clearErrors() {
  document.querySelectorAll("[data-error-for]").forEach((el) => {
    el.textContent = "";
  });
  if (statusEl) statusEl.textContent = "";
}

function digits(value) {
  return value.replace(/\D/g, "");
}

function validate(data) {
  const errors = {};
  if (data.businessName.trim().length < 2) errors.businessName = "Enter your business name.";
  if (data.trade.trim().length < 2) errors.trade = "Tell us your type of business.";
  if (data.city.trim().length < 2) errors.city = "Enter your city.";
  if (digits(data.phone).length < 10) errors.phone = "Enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = "Enter a valid email address.";
  if (data.currentSite.trim()) {
    try {
      const raw = data.currentSite.trim();
      const url = new URL(raw.includes("://") ? raw : `https://${raw}`);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.currentSite = "Enter a valid website or Facebook link, or leave this blank.";
      }
    } catch {
      errors.currentSite = "Enter a valid website or Facebook link, or leave this blank.";
    }
  }
  return errors;
}

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors();

    const data = Object.fromEntries(new FormData(form).entries());
    const errors = validate(data);
    if (Object.keys(errors).length) {
      Object.entries(errors).forEach(([name, message]) => setError(name, message));
      statusEl.textContent = "Please fix the highlighted fields.";
      return;
    }

    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.textContent = "Sending…";

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          Object.entries(payload.errors).forEach(([name, message]) => setError(name, message));
        }
        throw new Error(payload.error || "Please check the form and try again.");
      }

      form.hidden = true;
      success.hidden = false;
      document.getElementById("success-title").textContent = `We’ll build a free preview for ${payload.businessName}.`;
      document.getElementById("success-copy").textContent =
        "Thanks. We have your details and will follow up with a custom demo site for your business.";
    } catch (error) {
      statusEl.textContent = error.message || "Something went wrong. Please try again.";
    } finally {
      submit.disabled = false;
      submit.textContent = "Get a Free Custom Demo Site";
    }
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    success.hidden = true;
    clearErrors();
  });
}

const mobileCta = document.querySelector(".mobile-cta");
const hero = document.querySelector(".hero");
const demoSection = document.getElementById("demo");
const faqSection = document.getElementById("faq");

function updateMobileCta() {
  if (!mobileCta || !hero || !demoSection) return;
  const heroStillOnScreen = hero.getBoundingClientRect().bottom > 96;
  const demoRect = demoSection.getBoundingClientRect();
  const demoOnScreen = demoRect.top < window.innerHeight - 24 && demoRect.bottom > 80;
  const faqRect = faqSection?.getBoundingClientRect();
  const faqOnScreen = Boolean(faqRect && faqRect.top < window.innerHeight - 24 && faqRect.bottom > 80);
  mobileCta.hidden = heroStillOnScreen || demoOnScreen || faqOnScreen;
}

if (mobileCta) {
  updateMobileCta();
  window.addEventListener("scroll", updateMobileCta, { passive: true });
  window.addEventListener("resize", updateMobileCta);
}
