const form = document.getElementById("token-form");
const statusEl = document.getElementById("leads-status");
const demoSection = document.getElementById("demo-section");
const orderSection = document.getElementById("order-section");
const tbody = document.getElementById("leads-body");
const ordersBody = document.getElementById("orders-body");
const tokenInput = document.getElementById("token");

function setStatus(message, ok) {
  statusEl.textContent = message;
  statusEl.classList.toggle("is-ok", Boolean(ok));
}

function fillTable(target, rows, emptyMessage, columnCount) {
  target.innerHTML = "";
  if (!rows.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = columnCount;
    cell.textContent = emptyMessage;
    row.appendChild(cell);
    target.appendChild(row);
    return;
  }
  for (const cells of rows) {
    const row = document.createElement("tr");
    for (const value of cells) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    }
    target.appendChild(row);
  }
}

function packageLabel(order) {
  const amount = Number(order.one_time_total).toLocaleString("en-US", { style: "currency", currency: "USD" });
  const parts = [order.package_base || "Package", `${amount} one-time`];
  if (order.addon_ai) parts.push("first month of AI included; optional $99/mo after");
  return parts.join("\n");
}

function planLabel(plan) {
  if (plan === "monthly_3") return "3-Month Plan (Monthly)";
  if (plan === "weekly_12") return "12-Week Plan (Weekly)";
  return "Pay in Full";
}

function methodLabel(method) {
  const labels = {
    stripe: "Card / Apple Pay / Google Pay / Klarna / Afterpay",
    cashapp: "Cash App",
    venmo: "Venmo",
    zelle: "Zelle",
    paypal: "PayPal",
    btc: "Bitcoin (BTC)",
    sol: "Solana (SOL)",
    usdc: "USDC on Solana",
  };
  return labels[method] || method || "—";
}

function renderInbox(payload) {
  fillTable(
    tbody,
    payload.leads.map((lead) => [
      lead.created_at,
      lead.business_name,
      lead.trade,
      lead.city,
      lead.phone,
      lead.email,
      lead.current_site || "—",
    ]),
    "No free demo requests yet.",
    7
  );
  fillTable(
    ordersBody,
    payload.orders.map((order) => [
      order.created_at,
      order.business_name,
      order.owner_name,
      order.phone,
      order.email,
      order.city,
      order.trade_services,
      packageLabel(order),
      planLabel(order.payment_plan),
      methodLabel(order.payment_method),
      order.checkout_mode,
    ]),
    "No order onboarding submissions yet.",
    11
  );
  demoSection.hidden = false;
  orderSection.hidden = false;
  setStatus(
    `${payload.leads.length} demo request${payload.leads.length === 1 ? "" : "s"} · ${payload.orders.length} order${payload.orders.length === 1 ? "" : "s"}.`,
    true
  );
}

async function loadLeads(token) {
  setStatus("Loading…", true);
  const response = await fetch("/api/leads", {
    headers: { Authorization: `Bearer ${token}` },
  });
  const payload = await response.json();
  if (!response.ok || !payload.ok) {
    throw new Error(payload.error || "Could not load leads.");
  }
  sessionStorage.setItem("localforge-admin-token", token);
  renderInbox(payload);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await loadLeads(tokenInput.value.trim());
  } catch (error) {
    demoSection.hidden = true;
    orderSection.hidden = true;
    setStatus(error.message, false);
  }
});

const saved = sessionStorage.getItem("localforge-admin-token");
if (saved) {
  tokenInput.value = saved;
  loadLeads(saved).catch((error) => {
    setStatus(error.message, false);
  });
}
