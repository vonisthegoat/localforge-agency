(function () {
  if (document.getElementById("lf-chat")) return;

  const root = document.createElement("div");
  root.id = "lf-chat";
  root.innerHTML = `
    <button class="chat-launcher" type="button" aria-expanded="false" aria-controls="chat-panel" aria-label="Ask LocalForge">Ask LocalForge</button>
    <section class="chat-panel" id="chat-panel" hidden>
      <header class="chat-head">
        <div>
          <strong>LocalForge assistant</strong>
          <p>Websites, pricing, and ordering</p>
        </div>
        <button class="chat-close" type="button" aria-label="Close chat">Close</button>
      </header>
      <div class="chat-log" id="chat-log" aria-live="polite"></div>
      <div class="chat-chips" id="chat-chips"></div>
      <form class="chat-form" id="chat-form">
        <label class="sr-only" for="chat-input">Ask a question</label>
        <input id="chat-input" name="message" maxlength="500" placeholder="Ask a question" autocomplete="off" />
        <button class="btn btn-small" type="submit">Send</button>
      </form>
    </section>
  `;
  document.body.appendChild(root);

  const launcher = root.querySelector(".chat-launcher");
  const compactChat = window.matchMedia("(max-width: 759px)");
  function syncLauncherLabel() {
    launcher.textContent = compactChat.matches ? "Ask" : "Ask LocalForge";
  }
  syncLauncherLabel();
  compactChat.addEventListener("change", syncLauncherLabel);
  const panel = root.querySelector(".chat-panel");
  const closeBtn = root.querySelector(".chat-close");
  const log = root.querySelector("#chat-log");
  const chips = root.querySelector("#chat-chips");
  const form = root.querySelector("#chat-form");
  const input = root.querySelector("#chat-input");
  const history = [];

  function addBubble(text, who) {
    const bubble = document.createElement("p");
    bubble.className = `chat-bubble ${who}`;
    bubble.textContent = text;
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
  }

  function setChips(items) {
    chips.innerHTML = "";
    (items || []).forEach((label) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chat-chip";
      button.textContent = label;
      button.addEventListener("click", () => handleChip(label));
      chips.appendChild(button);
    });
  }

  function handleChip(label) {
    const lower = label.toLowerCase();
    if (lower === "preview my site") {
      window.location.href = "/demo";
      return;
    }
    if (lower === "order now") {
      window.location.href = "/order";
      return;
    }
    if (lower === "see pricing") {
      if (location.pathname === "/" || location.pathname === "/index.html") {
        window.location.hash = "pricing";
        closeChat();
        return;
      }
      window.location.href = "/#pricing";
      return;
    }
    sendMessage(label);
  }

  function openChat() {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    input.focus();
  }

  function closeChat() {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
  }

  async function sendMessage(text) {
    const message = text.trim();
    if (!message) return;
    addBubble(message, "user");
    history.push({ role: "user", content: message });
    input.value = "";
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const payload = await response.json();
      const reply = payload.reply || payload.error || "I could not answer that just now.";
      addBubble(reply, "bot");
      history.push({ role: "assistant", content: reply });
      setChips(payload.chips || []);
    } catch {
      addBubble("I could not reach the assistant. Try again in a moment.", "bot");
    }
  }

  launcher.addEventListener("click", () => {
    if (panel.hidden) openChat();
    else closeChat();
  });
  closeBtn.addEventListener("click", closeChat);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });

  addBubble("Hi. Ask about LocalForge pricing, a site preview, the AI assistant, or payment.", "bot");
  setChips(["See pricing", "Preview my site", "How does the AI assistant work?", "Payment methods"]);
})();
