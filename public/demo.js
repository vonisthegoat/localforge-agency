const form = document.getElementById("preview-form");
const setup = document.getElementById("demo-setup");
const live = document.getElementById("preview-live");
const root = document.getElementById("preview-root");
const statusEl = document.getElementById("preview-status");
const bannerCopy = document.getElementById("banner-copy");
const bannerOrder = document.getElementById("banner-order");

function paramsFromForm() {
  return {
    name: document.getElementById("name").value.trim(),
    trade: document.getElementById("trade").value,
    city: document.getElementById("city").value.trim(),
    phone: document.getElementById("phone").value.trim(),
  };
}

function readQuery() {
  const query = new URLSearchParams(location.search);
  return {
    name: (query.get("name") || "").trim(),
    trade: (query.get("trade") || "").trim(),
    city: (query.get("city") || "").trim(),
    phone: (query.get("phone") || "").trim(),
  };
}

function setError(name, message) {
  const el = document.querySelector(`[data-error-for="${name}"]`);
  if (el) el.textContent = message || "";
}

function digits(value) {
  return value.replace(/\D/g, "");
}

function orderUrl(details) {
  const query = new URLSearchParams({
    package: "starter",
    name: details.name,
    trade: details.tradeLabel,
    city: details.city,
  });
  if (details.phone) query.set("phone", details.phone);
  return `/order?${query.toString()}`;
}

function telHref(phone) {
  const value = digits(phone);
  return value ? `tel:${value}` : "#quote";
}

function formatPhone(phone) {
  const value = digits(phone);
  const national = value.length === 11 && value.startsWith("1") ? value.slice(1) : value;
  if (national.length === 10) {
    return `(${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6)}`;
  }
  return phone;
}

function renderPreview(details) {
  const trade = window.getTradeTemplate(details.trade);
  const displayPhone = details.phone ? formatPhone(details.phone) : "";
  const phoneLabel = displayPhone || "Request a quote";
  const callLabel = displayPhone ? `Call ${displayPhone}` : "Request a quote";

  bannerCopy.textContent = `Like this preview for ${details.name}? Launch it in 48 hours`;
  bannerOrder.href = orderUrl({ ...details, tradeLabel: trade.label });

  root.innerHTML = `
    <article class="client-site theme-${trade.theme}">
      <header class="client-top">
        <strong>${escapeHtml(details.name)}</strong>
        <a href="${telHref(details.phone)}">${escapeHtml(callLabel)}</a>
      </header>
      <section class="client-hero">
        <p class="preview-kicker">${escapeHtml(trade.label)} · ${escapeHtml(details.city)}</p>
        <h1>${escapeHtml(trade.headline(details.city))}</h1>
        <p>${escapeHtml(trade.blurb)}</p>
        <div class="preview-cta-row">
          <a href="${telHref(details.phone)}">${escapeHtml(details.phone ? callLabel : "Call today")}</a>
          <a href="#quote">Get an instant quote</a>
        </div>
      </section>
      <section class="client-section">
        <h2>Services</h2>
        <div class="client-services">
          ${trade.services.map(([title, copy]) => `<div><strong>${escapeHtml(title)}</strong><span>${escapeHtml(copy)}</span></div>`).join("")}
        </div>
      </section>
      <section class="client-section">
        <h2>5-star reviews</h2>
        <p class="sample-note">Sample reviews for this preview.</p>
        <div class="client-reviews">
          ${trade.reviews
            .map(
              ([quote, name]) => `
            <blockquote>
              <p class="stars" aria-label="5 stars">★★★★★</p>
              <p>“${escapeHtml(quote)}”</p>
              <footer>${escapeHtml(name)} · ${escapeHtml(details.city)}</footer>
            </blockquote>`
            )
            .join("")}
        </div>
      </section>
      <section class="client-section" id="quote">
        <h2>Instant quote</h2>
        <form class="client-quote" id="client-quote">
          <label>Name <input name="leadName" required /></label>
          <label>Phone <input name="leadPhone" type="tel" required /></label>
          <label>What do you need? <textarea name="leadNeed" rows="3" required></textarea></label>
          <button class="btn" type="submit">Send quote request</button>
          <p class="form-status" id="quote-status" role="status"></p>
        </form>
      </section>
      <footer class="client-foot">
        <p>${escapeHtml(details.name)} · ${escapeHtml(details.city)}</p>
        <p>${escapeHtml(phoneLabel)}</p>
      </footer>
    </article>
  `;

  const quoteForm = document.getElementById("client-quote");
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const quoteStatus = document.getElementById("quote-status");
    quoteStatus.textContent = "Preview only. On the live site, this request would go straight to the business.";
    quoteStatus.classList.add("is-ok");
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showPreview(details) {
  setup.hidden = true;
  live.hidden = false;
  document.body.classList.add("preview-active");
  renderPreview(details);
  const tradeKey = window.normalizeTrade(details.trade);
  const query = new URLSearchParams({
    name: details.name,
    trade: tradeKey === "general" ? details.trade : tradeKey,
    city: details.city,
  });
  if (details.phone) query.set("phone", details.phone);
  history.replaceState({}, "", `/demo?${query.toString()}`);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  ["name", "trade", "city", "phone"].forEach((name) => setError(name, ""));
  statusEl.textContent = "";
  const details = paramsFromForm();
  let valid = true;
  if (details.name.length < 2) {
    setError("name", "Enter the business name.");
    valid = false;
  }
  if (!details.trade) {
    setError("trade", "Choose a type of business.");
    valid = false;
  }
  if (details.city.length < 2) {
    setError("city", "Enter the city.");
    valid = false;
  }
  if (details.phone && digits(details.phone).length < 10) {
    setError("phone", "Enter a valid phone number, or leave this blank.");
    valid = false;
  }
  if (!valid) {
    statusEl.textContent = "Please fix the highlighted fields.";
    return;
  }
  showPreview(details);
});

const incoming = readQuery();
if (incoming.name && incoming.trade && incoming.city) {
  document.getElementById("name").value = incoming.name;
  document.getElementById("trade").value = window.normalizeTrade(incoming.trade);
  document.getElementById("city").value = incoming.city;
  document.getElementById("phone").value = incoming.phone;
  showPreview({
    name: incoming.name,
    trade: incoming.trade,
    city: incoming.city,
    phone: incoming.phone,
  });
}
