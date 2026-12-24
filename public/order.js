const form = document.getElementById("order-form");
const context = document.getElementById("order-context");
const button = document.getElementById("checkout-btn");
const planInput = document.getElementById("payment-plan");
const methodInput = document.getElementById("payment-method");
const cryptoAmount = document.getElementById("crypto-amount");
const cryptoNetwork = document.getElementById("crypto-network");
const cryptoHelp = document.getElementById("crypto-help");
const cryptoAddress = document.getElementById("crypto-address");

const TIERS = {
  starter: {
    id: "starter",
    name: "Starter Website",
    price: 49.99,
    addonSetup: false,
    addonAi: false,
    linkKey: "starter",
  },
  pro: {
    id: "pro",
    name: "Pro Website + Domain & Email",
    price: 99.99,
    addonSetup: true,
    addonAi: false,
    linkKey: "starterSetup",
  },
  ai: {
    id: "ai",
    name: "Full Setup + 24/7 AI Assistant",
    price: 149.99,
    addonSetup: true,
    addonAi: true,
    linkKey: "aiSetup",
  },
};

const COINS = {
  btc: {
    id: "btc",
    network: "Bitcoin Network",
    help: "Send the USD equivalent in Bitcoin, then complete setup.",
  },
  sol: {
    id: "sol",
    network: "Solana Network",
    help: "Send the USD equivalent in SOL on Solana, then complete setup.",
  },
  usdc: {
    id: "usdc",
    network: "Solana Network",
    help: "Send USDC on the Solana network, then complete setup.",
  },
};

const query = new URLSearchParams(location.search);
const details = {
  name: query.get("name") || "",
  trade: query.get("trade") || "",
  city: query.get("city") || "",
  phone: query.get("phone") || "",
};

let checkout = {
  demoMode: false,
  links: {},
  destinations: {
    btc: "bc1qz2u9wcvwfs9tkan9qnzywtqqvqyl6rmzvjsk86",
    sol: "GVEgBE1ZxMaW9oywo6XKtFCGXKnnwG4UpWDBB6Lj1FGv",
    usdc: "GVEgBE1ZxMaW9oywo6XKtFCGXKnnwG4UpWDBB6Lj1FGv",
  },
};

let selectedCoin = "btc";

function resolveTierFromQuery() {
  const requested = (query.get("tier") || query.get("package") || "").toLowerCase();
  if (requested === "ai" || requested === "ai_setup" || requested === "full") return "ai";
  if (requested === "pro" || requested === "starter_setup" || requested === "setup") return "pro";
  if (query.get("setup") === "1") return requested === "ai" ? "ai" : "pro";
  if (requested === "starter") return "starter";
  return "starter";
}

function selectTier(tierId) {
  const input = form.querySelector(`input[name="package"][value="${tierId}"]`);
  if (input) input.checked = true;
}

selectTier(resolveTierFromQuery());
if (details.name) {
  context.textContent = `Ordering for ${details.name}${details.city ? ` in ${details.city}` : ""}. Pick a package, then pay instantly with Apple Pay or card.`;
}

function selectedTier() {
  const value = form.querySelector('input[name="package"]:checked')?.value || "starter";
  return TIERS[value] || TIERS.starter;
}

function money(amount) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function selectedLink() {
  const tier = selectedTier();
  const links = checkout.links || {};
  if (tier.linkKey === "aiSetup") return links.aiSetup || "";
  if (tier.linkKey === "starterSetup") return links.starterSetup || "";
  return links.starter || "";
}

function stripeReady() {
  return Object.values(checkout.links || {}).some(Boolean);
}

function methodReady(method) {
  if (method === "stripe") return stripeReady();
  return Boolean(checkout.destinations?.[method]);
}

function destinationFor(method) {
  return checkout.destinations?.[method] || "";
}

function setCoin(coin) {
  selectedCoin = COINS[coin] ? coin : "btc";
  document.querySelectorAll("[data-coin]").forEach((el) => {
    const on = el.dataset.coin === selectedCoin;
    el.classList.toggle("is-active", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function renderCheckout() {
  const tier = selectedTier();
  const full = money(tier.price);
  button.textContent = `Pay ${full} with Apple Pay / Card`;
  cryptoAmount.textContent = full;

  const coin = COINS[selectedCoin];
  cryptoNetwork.textContent = coin.network;
  cryptoHelp.textContent = coin.help;
  cryptoAddress.textContent = destinationFor(selectedCoin);
}

function onboardingUrl(method) {
  const tier = selectedTier();
  const next = new URLSearchParams({
    tier: tier.id,
    package: tier.id,
    setup: tier.addonSetup ? "1" : "0",
    ai: tier.addonAi ? "1" : "0",
    plan: "full",
    method,
    mode: method === "stripe" && selectedLink() ? "stripe" : methodReady(method) ? "direct" : "request",
  });
  if (details.name) next.set("name", details.name);
  if (details.trade) next.set("trade", details.trade);
  if (details.city) next.set("city", details.city);
  if (details.phone) next.set("phone", details.phone);
  return `/onboarding?${next.toString()}`;
}

function requireTerms() {
  const agree = document.getElementById("agree-terms");
  const termsError = document.getElementById("terms-error");
  if (!agree.checked) {
    termsError.textContent = "Agree to the Terms of Service to continue.";
    agree.focus();
    return false;
  }
  termsError.textContent = "";
  return true;
}

function persistAndContinue(method) {
  if (!requireTerms()) return;
  planInput.value = "full";
  methodInput.value = method;
  const tier = selectedTier();
  sessionStorage.setItem(
    "localforge-order",
    JSON.stringify({
      tier: tier.id,
      package: tier.id,
      setup: tier.addonSetup,
      ai: tier.addonAi,
      plan: "full",
      method,
      agreed: true,
    })
  );
  const link = method === "stripe" ? selectedLink() : "";
  if (link) {
    window.location.href = link;
    return;
  }
  window.location.href = onboardingUrl(method);
}

async function copyFrom(buttonEl) {
  const target = document.getElementById(buttonEl.dataset.copyTarget);
  const value = (target?.textContent || "").trim();
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  const original = buttonEl.dataset.label || buttonEl.textContent;
  buttonEl.dataset.label = original;
  buttonEl.textContent = "Copied ✓";
  buttonEl.classList.add("is-copied");
  window.clearTimeout(buttonEl._copyTimer);
  buttonEl._copyTimer = window.setTimeout(() => {
    buttonEl.textContent = original;
    buttonEl.classList.remove("is-copied");
  }, 2000);
}

form.querySelectorAll('input[name="package"]').forEach((input) => {
  input.addEventListener("change", renderCheckout);
});

document.getElementById("agree-terms").addEventListener("change", (event) => {
  if (event.target.checked) document.getElementById("terms-error").textContent = "";
});

document.querySelectorAll("[data-coin]").forEach((pill) => {
  pill.addEventListener("click", () => {
    setCoin(pill.dataset.coin);
    renderCheckout();
  });
});

document.getElementById("copy-address").addEventListener("click", (event) => {
  copyFrom(event.currentTarget);
});

document.getElementById("crypto-submit").addEventListener("click", () => {
  persistAndContinue(selectedCoin);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  persistAndContinue("stripe");
});

fetch("/api/checkout")
  .then((response) => response.json())
  .then((payload) => {
    if (payload?.ok) checkout = payload;
    renderCheckout();
  })
  .catch(() => {
    renderCheckout();
  });

renderCheckout();
