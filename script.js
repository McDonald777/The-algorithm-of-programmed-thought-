const PRIMARY_BG = "#0d1b2a";
const CARD_BG = "#1b263b";
const ACCENT = "#00d4ff";
const TEXT = "#e6f7ff";

const STORAGE_KEYS = {
  responseLog: "powermagnet.responses.log",
};

const INVITE_MESSAGES = [
  "🤝 Great opportunities are better shared! Invite a friend to join PowerMagnetProgram 🚀",
  "🎯 Imagine building tech projects with your friends! Share the program with them!",
  "💡 One invite could change someone's life. Invite a friend today!",
  "🚀 Bring your tribe to PowerMagnetProgram. Build and grow together!",
  "🔥 Who do you know that wants to build an app or website? Tell them now!",
];

const THANK_YOU_MESSAGES = [
  "🎉 Thank you for completing the PowerMagnetProgram Funnel!",
  "🙏 Your responses are recorded. Welcome aboard!",
  "🚀 You are now part of the growing PowerMagnet community!",
];

const FUNNEL_QUESTIONS = [
  "What name should the PowerMagnet energy recognize you by?",
  "Where on the planet is your magnetic field centered? 🌍",
  "What energy or desire pulled you toward PowerMagnetProgram?",
  "What magnetic outcomes do you want to attract into your life or business?",
  "What powerful skills, ideas, or energy can you share with the PowerMagnet tribe?",
  "In your view, how can the Value Ladder and Funnel unite to create momentum and flow?",
  "What kind of transformation or feedback have others noticed in you?",
  "Describe your dream customer - the person your energy truly serves.",
  "Where does your ideal audience or client usually gather or connect?",
  "Drop your email so we can magnetically keep in touch. ✉️",
  "What's the best phone number for energy updates and collaboration? 📞",
  "What's your main channel for attracting attention or energy flow?",
  "Where online can we explore your world - blog, portfolio, or website? 🌐",
  "What's your origin story - how did your magnetic journey begin?",
  "What key lessons or magnetic moments shaped your mindset?",
  "What imperfections or lessons remind you that you're beautifully human? ❤️",
  "What strong beliefs or polarities charge your personality? ⚡",
  "In one powerful sentence - who are you at your magnetic core?",
  "If your life was a movie, what magnetic theme or title would it carry? 🎬",
];

const BENEFITS = [
  "Boost creative thinking 🤖",
  "Encrypt mindset techniques 🔐",
  "Learn programming & binary 🧠",
  "Train to solve complex puzzles 🚀",
  "Build neural habits & focus ✨",
];

const LOCAL_BRAIN_FALLBACKS = [
  "Stay focused. Every bit counts!",
  "Try encoding a message using: Encode: success",
  "Decode binary to understand how computers talk.",
];

const ARTICLES = {
  students: {
    title: "Students: Why Master Art of Binanme helps you learn faster",
    body: "Students benefit from binary thinking because it trains decision-making and logic. Master Art of Binanme breaks down binary into playful exercises and real-life analogies.",
  },
  programmers: {
    title: "Programmers & Hackers: Improve your low-level intuition",
    body: "Programmers strengthen their low-level intuition by practicing binary transformations and pattern recognition.",
  },
  entrepreneurs: {
    title: "Entrepreneurs: Binary clarity for better decisions",
    body: "Entrepreneurs gain clarity by reducing complex decisions to binary choices.",
  },
};

function initResponseFiles() {
  if (!localStorage.getItem(STORAGE_KEYS.responseLog)) {
    localStorage.setItem(
      STORAGE_KEYS.responseLog,
      "### PowerMagnetProgram Funnel Responses ###\n\n"
    );
  }
}

function saveToFile(key, value) {
  try {
    const current = localStorage.getItem(STORAGE_KEYS.responseLog) || "";
    const line = `[${new Date().toISOString()}] ${key}: ${value}\n`;
    localStorage.setItem(STORAGE_KEYS.responseLog, `${current}${line}`);
  } catch (error) {
    console.error("Save error:", error);
  }
}

function textToBinary(text) {
  return Array.from(new TextEncoder().encode(text))
    .map((byte) => byte.toString(2).padStart(8, "0"))
    .join(" ");
}

function binaryToText(binaryStr) {
  let normalized = binaryStr.trim().replace(/\n/g, " ").replace(/\t/g, " ");
  const tokens = normalized.split(" ").filter((token) => token !== "");
  let bytesData = [];

  if (
    tokens.length > 0 &&
    tokens.every((token) => /^[01]{8}$/.test(token))
  ) {
    bytesData = tokens.map((token) => parseInt(token, 2));
  } else {
    normalized = normalized.replace(/[^01]/g, "");
    if (normalized.length % 8 !== 0) {
      throw new Error("Binary not multiple of 8 bits.");
    }
    for (let index = 0; index < normalized.length; index += 8) {
      bytesData.push(parseInt(normalized.slice(index, index + 8), 2));
    }
  }

  return new TextDecoder("utf-8", { fatal: true }).decode(
    new Uint8Array(bytesData)
  );
}

function localBrain(prompt) {
  const normalized = prompt.toLowerCase().trim();

  if (normalized.startsWith("encode:")) {
    return textToBinary(prompt.slice(7).trim());
  }

  if (normalized.startsWith("decode:")) {
    try {
      return binaryToText(prompt.slice(7).trim());
    } catch (error) {
      return `Decode error: ${error.message}`;
    }
  }

  if (normalized.includes("binary")) {
    return "Binary uses 0s and 1s to represent data. Try: Encode: Hello";
  }

  return randomChoice(LOCAL_BRAIN_FALLBACKS);
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function createElement(tag, options = {}) {
  const element = document.createElement(tag);
  if (options.className) {
    element.className = options.className;
  }
  if (options.text !== undefined) {
    element.textContent = options.text;
  }
  if (options.html) {
    element.innerHTML = options.html;
  }
  if (options.type) {
    element.type = options.type;
  }
  if (options.placeholder) {
    element.placeholder = options.placeholder;
  }
  if (options.value !== undefined) {
    element.value = options.value;
  }
  if (options.attrs) {
    Object.entries(options.attrs).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
  }
  return element;
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }

  return new Promise((resolve, reject) => {
    const buffer = createElement("textarea", { value: text });
    buffer.style.position = "fixed";
    buffer.style.opacity = "0";
    document.body.appendChild(buffer);
    buffer.focus();
    buffer.select();

    try {
      const ok = document.execCommand("copy");
      document.body.removeChild(buffer);
      if (!ok) {
        reject(new Error("Copy command failed."));
        return;
      }
      resolve();
    } catch (error) {
      document.body.removeChild(buffer);
      reject(error);
    }
  });
}

function downloadTextFile(filename, contents) {
  const blob = new Blob([contents], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

class ToastManager {
  constructor(root) {
    this.root = root;
  }

  show(message, duration = 2400) {
    const toast = createElement("div", { className: "toast", text: message });
    this.root.appendChild(toast);
    window.setTimeout(() => toast.remove(), duration);
  }
}

class ModalManager {
  constructor(root) {
    this.root = root;
    this.titleEl = root.querySelector("#modal-title");
    this.bodyEl = root.querySelector("#modal-body");
    this.actionsEl = root.querySelector("#modal-actions");
    this.closeButton = root.querySelector("#modal-close");
    this.close = this.close.bind(this);

    this.root.addEventListener("click", (event) => {
      if (event.target.hasAttribute("data-close-modal")) {
        this.close();
      }
    });

    this.closeButton.addEventListener("click", this.close);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !this.root.classList.contains("hidden")) {
        this.close();
      }
    });
  }

  show({ title, body, actions = [] }) {
    this.titleEl.textContent = title;
    this.bodyEl.innerHTML = "";

    if (typeof body === "string") {
      this.bodyEl.innerHTML = body;
    } else if (body instanceof HTMLElement) {
      this.bodyEl.appendChild(body);
    }

    this.actionsEl.innerHTML = "";
    actions.forEach((action) => {
      const button = createElement("button", {
        className: action.className || "secondary-button",
        text: action.label,
        type: "button",
      });
      button.addEventListener("click", () => {
        if (action.keepOpen !== true) {
          this.close();
        }
        if (typeof action.onClick === "function") {
          action.onClick();
        }
      });
      this.actionsEl.appendChild(button);
    });

    if (actions.length === 0) {
      const closeBtn = createElement("button", {
        className: "secondary-button",
        text: "Close",
        type: "button",
      });
      closeBtn.addEventListener("click", this.close);
      this.actionsEl.appendChild(closeBtn);
    }

    this.root.classList.remove("hidden");
    this.root.setAttribute("aria-hidden", "false");
  }

  close() {
    this.root.classList.add("hidden");
    this.root.setAttribute("aria-hidden", "true");
    this.bodyEl.innerHTML = "";
    this.actionsEl.innerHTML = "";
  }
}

class BasePage {
  constructor(app) {
    this.app = app;
    this.container = null;
  }

  mount(container) {
    this.container = container;
  }

  destroy() {}
}

class DashboardPage extends BasePage {
  mount(container) {
    super.mount(container);
    container.innerHTML = `
      <section class="page">
        <div class="hero-card">
          <p class="eyebrow">Dashboard</p>
          <h3 class="page-title">⚡ Power Magnet Dashboard ⚡</h3>
          <p class="page-copy">Master Art of Binanme - Control Center</p>
        </div>
        <div class="card">
          <div class="canvas-wrap">
            <canvas class="wave-canvas" aria-label="Animated wave visual"></canvas>
          </div>
        </div>
      </section>
    `;

    this.canvas = container.querySelector(".wave-canvas");
    this.context = this.canvas.getContext("2d");
    this.phase = 0;
    this.resize = this.resize.bind(this);
    this.animate = this.animate.bind(this);
    this.resize();
    window.addEventListener("resize", this.resize);
    this.frameId = requestAnimationFrame(this.animate);
  }

  resize() {
    const bounds = this.canvas.parentElement.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    this.canvas.width = bounds.width * ratio;
    this.canvas.height = Math.max(140, bounds.height) * ratio;
    this.canvas.style.height = `${Math.max(140, bounds.height)}px`;
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  animate() {
    const ctx = this.context;
    const width = this.canvas.width / (window.devicePixelRatio || 1);
    const height = this.canvas.height / (window.devicePixelRatio || 1);

    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 2;
    ctx.strokeStyle = ACCENT;
    ctx.beginPath();

    for (let x = 0; x < Math.max(200, width); x += 6) {
      const y = height / 2 + 20 * Math.sin(x * 0.02 + this.phase * 0.12);
      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.stroke();
    this.phase += 1;
    this.frameId = requestAnimationFrame(this.animate);
  }

  destroy() {
    window.removeEventListener("resize", this.resize);
    cancelAnimationFrame(this.frameId);
  }
}

class FunnelSession {
  constructor(app, container, options = {}) {
    this.app = app;
    this.container = container;
    this.onReturn = options.onReturn || (() => {});
    this.responses = {};
    this.stageIndex = 0;
    this.userName = null;
    this.typeTimers = [];
    this.reminderTimeout = null;
    this.inviteInterval = null;
    this.inviteHideTimeout = null;
    this.finished = false;
  }

  mount() {
    initResponseFiles();
    this.container.innerHTML = `
      <div class="funnel-layout">
        <div class="card funnel-header">
          <div>
            <p class="eyebrow">Embedded Funnel</p>
            <h3 class="page-title">💫 Magnet Funnel</h3>
          </div>
          <span class="progress-chip">Question 1 of ${FUNNEL_QUESTIONS.length}</span>
        </div>
        <div class="card question-card">
          <div class="question-block">
            <div class="typed-question"></div>
            <input class="text-input mono-text" type="text" aria-label="Current funnel answer">
            <div class="button-row">
              <button class="secondary-button js-next" type="button">Next →</button>
              <button class="ghost-button js-skip" type="button">Skip</button>
              <button class="secondary-button js-summary" type="button">📋 Summary</button>
            </div>
            <p class="reminder-text"></p>
            <div class="button-row js-funnel-links hidden"></div>
          </div>
        </div>
      </div>
    `;

    this.progressLabel = this.container.querySelector(".progress-chip");
    this.questionLabel = this.container.querySelector(".typed-question");
    this.input = this.container.querySelector(".text-input");
    this.nextButton = this.container.querySelector(".js-next");
    this.skipButton = this.container.querySelector(".js-skip");
    this.summaryButton = this.container.querySelector(".js-summary");
    this.reminderLabel = this.container.querySelector(".reminder-text");
    this.linksRow = this.container.querySelector(".js-funnel-links");

    this.nextButton.addEventListener("click", () => this.nextStage());
    this.skipButton.addEventListener("click", () => this.skipStage());
    this.summaryButton.addEventListener("click", () => this.showSummary());
    this.showQuestion();
    this.startInviteReminderLoop();
  }

  clearTypewriter() {
    this.typeTimers.forEach((timer) => clearTimeout(timer));
    this.typeTimers = [];
  }

  typeText(text, speed = 20) {
    this.clearTypewriter();
    this.questionLabel.textContent = "";

    for (let index = 0; index <= text.length; index += 1) {
      const timer = window.setTimeout(() => {
        this.questionLabel.textContent = text.slice(0, index);
      }, speed * index);
      this.typeTimers.push(timer);
    }
  }

  showQuestion() {
    const total = FUNNEL_QUESTIONS.length;
    this.progressLabel.textContent = `Question ${this.stageIndex + 1} of ${total}`;

    let question = FUNNEL_QUESTIONS[this.stageIndex];
    if (this.userName && question.includes("{name}")) {
      question = question.replace("{name}", this.userName);
    }

    this.typeText(question);
    this.input.focus();
  }

  nextStage() {
    const answer = this.input.value.trim();

    if ((this.stageIndex === 0 || this.stageIndex === 1) && !answer) {
      this.app.modal.show({
        title: "Input required",
        body:
          '<p class="modal-copy">Please enter a response to proceed. This helps us personalize your experience.</p>',
      });
      return;
    }

    const key = FUNNEL_QUESTIONS[this.stageIndex];
    if (answer) {
      this.responses[key] = answer;
      saveToFile(key, answer);
      if (this.stageIndex === 0) {
        this.userName = answer.split(/\s+/)[0];
      }
    } else {
      this.responses[key] = "";
      saveToFile(key, "<skipped>");
    }

    this.input.value = "";
    this.stageIndex += 1;

    if (this.stageIndex < FUNNEL_QUESTIONS.length) {
      if (Math.random() < 0.3) {
        this.reminderLabel.textContent = randomChoice([
          "Magnetic thought! Keep going...",
          "Nice - your answers are shaping a path.",
          "You're doing great - next question!",
        ]);
        clearTimeout(this.reminderTimeout);
        this.reminderTimeout = window.setTimeout(() => {
          this.reminderLabel.textContent = "";
        }, 1200);
      }
      this.showQuestion();
      return;
    }

    this.finishFunnel();
  }

  skipStage() {
    const key = FUNNEL_QUESTIONS[this.stageIndex];
    this.responses[key] = "<skipped>";
    saveToFile(key, "<skipped>");
    this.input.value = "";
    this.stageIndex += 1;

    if (this.stageIndex < FUNNEL_QUESTIONS.length) {
      this.showQuestion();
      return;
    }

    this.finishFunnel();
  }

  finishFunnel() {
    this.finished = true;
    this.progressLabel.textContent = `Question ${FUNNEL_QUESTIONS.length} of ${FUNNEL_QUESTIONS.length}`;
    this.typeText(randomChoice(THANK_YOU_MESSAGES));
    this.input.classList.add("hidden");
    this.nextButton.disabled = true;
    this.skipButton.disabled = true;

    this.linksRow.classList.remove("hidden");
    this.linksRow.innerHTML = "";

    const whatsappButton = createElement("button", {
      className: "link-button whatsapp-button",
      text: "💬 WhatsApp",
      type: "button",
    });
    whatsappButton.addEventListener("click", () => {
      window.open(
        "https://wa.me/2347054015789?text=Hello%20from%20PowerMagnetProgram",
        "_blank",
        "noopener"
      );
    });

    const telegramButton = createElement("button", {
      className: "link-button telegram-button",
      text: "📱 Telegram",
      type: "button",
    });
    telegramButton.addEventListener("click", () => {
      window.open("https://t.me/PowerMagnetProgram", "_blank", "noopener");
    });

    const returnButton = createElement("button", {
      className: "secondary-button",
      text: "🔙 Return to Main Menu",
      type: "button",
    });
    returnButton.addEventListener("click", () => this.onReturn());

    this.linksRow.append(whatsappButton, telegramButton, returnButton);
  }

  buildSummaryText() {
    return FUNNEL_QUESTIONS.map((question, index) => {
      const answer = this.responses[question] ?? "<no answer>";
      return `${index + 1}. ${question}\n➡ ${answer}`;
    }).join("\n\n");
  }

  showSummary() {
    if (Object.keys(this.responses).length === 0) {
      this.app.modal.show({
        title: "Summary",
        body: '<p class="modal-copy">No responses yet.</p>',
      });
      return;
    }

    const summaryText = this.buildSummaryText();
    const pre = createElement("pre", {
      className: "summary-pre mono-text",
      text: summaryText,
    });

    this.app.modal.show({
      title: "Your Magnet Funnel Summary",
      body: pre,
      actions: [
        {
          label: "Close",
          className: "ghost-button",
        },
        {
          label: "Export to file",
          className: "secondary-button",
          onClick: () => downloadTextFile("magnet_summary.txt", summaryText),
        },
      ],
    });
  }

  startInviteReminderLoop() {
    this.inviteInterval = window.setInterval(() => {
      this.reminderLabel.textContent = randomChoice(INVITE_MESSAGES);
      clearTimeout(this.inviteHideTimeout);
      this.inviteHideTimeout = window.setTimeout(() => {
        this.reminderLabel.textContent = "";
      }, 5000);
    }, 30000);
  }

  destroy() {
    this.clearTypewriter();
    clearTimeout(this.reminderTimeout);
    clearTimeout(this.inviteHideTimeout);
    clearInterval(this.inviteInterval);
  }
}

class MagnetFunnelPage extends BasePage {
  mount(container) {
    super.mount(container);
    container.innerHTML = `<section class="page"></section>`;
    this.session = new FunnelSession(this.app, container.querySelector(".page"), {
      onReturn: () => this.app.showPage("Dashboard"),
    });
    this.session.mount();
  }

  destroy() {
    this.session.destroy();
  }
}

class PowerMagnetPage extends BasePage {
  mount(container) {
    super.mount(container);
    container.innerHTML = `
      <section class="page power-shell">
        <div class="card power-header">
          <div>
            <p class="eyebrow">PowerMagnet</p>
            <h3 class="page-title">🧲 PowerMagnet - Master Art of Binanme</h3>
          </div>
          <span class="benefit-chip">${BENEFITS[0]}</span>
        </div>
        <div class="power-content"></div>
      </section>
    `;

    this.content = container.querySelector(".power-content");
    this.benefitDisplay = container.querySelector(".benefit-chip");
    this.benefitIndex = 0;
    this.powerLevel = 0;
    this.activeCleanup = null;
    this.benefitTimer = window.setInterval(() => this.rotateBenefit(), 2200);
    this.showWelcomeSplash(3000);
  }

  rotateBenefit() {
    this.benefitIndex = (this.benefitIndex + 1) % BENEFITS.length;
    this.benefitDisplay.textContent = BENEFITS[this.benefitIndex];
  }

  clearContent() {
    if (typeof this.activeCleanup === "function") {
      this.activeCleanup();
      this.activeCleanup = null;
    }
    this.content.innerHTML = "";
  }

  showWelcomeSplash(duration = 3000) {
    this.clearContent();
    this.content.innerHTML = `
      <div class="card splash-card">
        <div>
          <p class="eyebrow">Welcome</p>
          <h3 class="page-title">🧲 Welcome to PowerMagnet - Master Art of Binanme</h3>
          <p class="page-copy">Think in binary. Act in focus.</p>
          <p class="splash-dots mono-text"></p>
        </div>
      </div>
    `;

    const dots = this.content.querySelector(".splash-dots");
    let tick = 0;
    this.splashInterval = window.setInterval(() => {
      dots.textContent = ".".repeat(tick % 4);
      tick += 1;
    }, 400);

    this.splashTimeout = window.setTimeout(() => {
      clearInterval(this.splashInterval);
      this.showMainMenu();
    }, duration);

    this.activeCleanup = () => {
      clearInterval(this.splashInterval);
      clearTimeout(this.splashTimeout);
    };
  }

  showMainMenu() {
    this.clearContent();

    const menuItems = [
      {
        label: "🔢 Encode Thought",
        description: "Convert ordinary text into spaced 8-bit binary.",
        action: () => this.encodeScreen(),
      },
      {
        label: "🔍 Decode Signal",
        description: "Decode binary back into readable UTF-8 text.",
        action: () => this.decodeScreen(),
      },
      {
        label: "🎯 Binary Brain Challenge",
        description: "Guess the matching character from a timed binary prompt.",
        action: () => this.guessingGameAdvanced(),
      },
      {
        label: "💫 Magnet Funnel",
        description: "Run the onboarding funnel inside the PowerMagnet workspace.",
        action: () => this.showFunnelEmbedded(),
      },
      {
        label: "🧠 Neural Binary Training",
        description: "Practice converting random numbers into 8-bit binary.",
        action: () => this.learnBinarySession(),
      },
      {
        label: "📘 Binary ↔ Alphabet",
        description: "Map text to binary and browse common ASCII values.",
        action: () => this.binaryMapSession(),
      },
      {
        label: "💸 Support / Donate",
        description: "Review the donation details from the original app.",
        action: () => this.donationPage(),
      },
      {
        label: "👥 Who Should Use This",
        description: "Read short articles for students, programmers, and entrepreneurs.",
        action: () => this.whoShouldUse(),
      },
      {
        label: "💼 Hire / Apply",
        description: "Open the hire/apply contact card used in the desktop version.",
        action: () => this.hireApplyPage(),
      },
    ];

    const wrapper = createElement("div", { className: "page" });
    const card = createElement("div", { className: "card" });
    card.innerHTML = `
      <p class="eyebrow">Menu</p>
      <h3 class="page-title">PowerMagnet Menu</h3>
      <p class="page-copy">The original Tkinter app presents these tools as a 3x3 command grid.</p>
    `;

    const grid = createElement("div", { className: "menu-grid" });
    menuItems.forEach((item) => {
      const panel = createElement("article", { className: "menu-card" });
      const title = createElement("h4", { text: item.label });
      const copy = createElement("p", { text: item.description });
      const button = createElement("button", {
        className: "secondary-button",
        text: "Open",
        type: "button",
      });
      button.addEventListener("click", item.action);
      panel.append(title, copy, button);
      grid.appendChild(panel);
    });

    wrapper.append(card, grid);
    this.content.appendChild(wrapper);
  }

  createBackButtonRow(callbacks) {
    const row = createElement("div", { className: "button-row" });
    callbacks.forEach((item) => {
      const button = createElement("button", {
        className: item.className || "secondary-button",
        text: item.label,
        type: "button",
      });
      button.addEventListener("click", item.onClick);
      row.appendChild(button);
    });
    return row;
  }

  encodeScreen() {
    this.clearContent();
    this.content.innerHTML = `
      <div class="page">
        <div class="card">
          <p class="eyebrow">Encode</p>
          <h3 class="page-title">Encode Thought ➜ Binary 🤖</h3>
          <div class="card">
            <input class="text-input mono-text js-source" type="text" aria-label="Text to encode">
            <textarea class="text-output mono-text js-output" readonly aria-label="Binary output"></textarea>
          </div>
        </div>
      </div>
    `;

    const source = this.content.querySelector(".js-source");
    const output = this.content.querySelector(".js-output");
    const row = this.createBackButtonRow([
      {
        label: "🚀 Transmit",
        onClick: () => {
          try {
            output.value = textToBinary(source.value);
          } catch (error) {
            this.app.modal.show({
              title: "Encode Error",
              body: `<p class="modal-copy">${error.message}</p>`,
            });
          }
        },
      },
      {
        label: "📋 Copy",
        onClick: () => {
          copyToClipboard(output.value.trim())
            .then(() => this.app.toast.show("Binary copied to clipboard."))
            .catch((error) =>
              this.app.modal.show({
                title: "Copy Error",
                body: `<p class="modal-copy">${error.message}</p>`,
              })
            );
        },
      },
      {
        label: "🔙 Back",
        className: "ghost-button",
        onClick: () => this.showMainMenu(),
      },
    ]);

    this.content.querySelector(".page").appendChild(row);
  }

  decodeScreen() {
    this.clearContent();
    this.content.innerHTML = `
      <div class="page">
        <div class="card">
          <p class="eyebrow">Decode</p>
          <h3 class="page-title">Decode Signal ➜ Text 🔎</h3>
          <div class="card">
            <input class="text-input mono-text js-source" type="text" aria-label="Binary to decode">
            <textarea class="text-output mono-text js-output" readonly aria-label="Decoded text output"></textarea>
          </div>
        </div>
      </div>
    `;

    const source = this.content.querySelector(".js-source");
    const output = this.content.querySelector(".js-output");
    const row = this.createBackButtonRow([
      {
        label: "🔓 Decode",
        onClick: () => {
          try {
            output.value = binaryToText(source.value);
          } catch (error) {
            this.app.modal.show({
              title: "Decode Error",
              body: `<p class="modal-copy">${error.message}</p>`,
            });
          }
        },
      },
      {
        label: "📋 Copy",
        onClick: () => {
          copyToClipboard(output.value.trim())
            .then(() => this.app.toast.show("Text copied to clipboard."))
            .catch((error) =>
              this.app.modal.show({
                title: "Copy Error",
                body: `<p class="modal-copy">${error.message}</p>`,
              })
            );
        },
      },
      {
        label: "🔙 Back",
        className: "ghost-button",
        onClick: () => this.showMainMenu(),
      },
    ]);

    this.content.querySelector(".page").appendChild(row);
  }

  binaryMapSession() {
    this.clearContent();
    this.content.innerHTML = `
      <div class="page">
        <div class="card">
          <p class="eyebrow">Reference</p>
          <h3 class="page-title">Binary ↔ Character Map 📘</h3>
        </div>
        <div class="split-layout">
          <div class="split-card">
            <label class="muted" for="map-text">Enter text to convert:</label>
            <input id="map-text" class="compact-input mono-text" type="text">
            <label class="muted" for="map-binary">Or paste binary (space separated):</label>
            <input id="map-binary" class="compact-input mono-text" type="text">
            <textarea class="text-output mono-text js-map-output" readonly></textarea>
          </div>
          <div class="split-card">
            <h4 class="section-title">Common ASCII Mappings</h4>
            <textarea class="text-output mono-text ascii-table js-ascii-table" readonly></textarea>
          </div>
        </div>
      </div>
    `;

    const textEntry = this.content.querySelector("#map-text");
    const binaryEntry = this.content.querySelector("#map-binary");
    const output = this.content.querySelector(".js-map-output");
    const asciiTable = this.content.querySelector(".js-ascii-table");
    asciiTable.value = Array.from({ length: 95 }, (_, offset) => {
      const code = offset + 32;
      const character = String.fromCharCode(code);
      return `${character} : ${textToBinary(character)}`;
    }).join("\n");

    const row = this.createBackButtonRow([
      {
        label: "Convert Text → Binary",
        onClick: () => {
          if (!textEntry.value) {
            this.app.modal.show({
              title: "Info",
              body: '<p class="modal-copy">Enter text.</p>',
            });
            return;
          }
          output.value = textEntry.value
            .toUpperCase()
            .split("")
            .map((character) => `${character} : ${textToBinary(character)}`)
            .join("\n");
        },
      },
      {
        label: "Convert Binary → Text",
        onClick: () => {
          try {
            output.value = `Decoded: ${binaryToText(binaryEntry.value.trim())}`;
          } catch (error) {
            this.app.modal.show({
              title: "Error",
              body: `<p class="modal-copy">${error.message}</p>`,
            });
          }
        },
      },
      {
        label: "📋 Copy Table",
        onClick: () => {
          copyToClipboard(asciiTable.value)
            .then(() => this.app.toast.show("Mappings copied to clipboard."))
            .catch((error) =>
              this.app.modal.show({
                title: "Copy Error",
                body: `<p class="modal-copy">${error.message}</p>`,
              })
            );
        },
      },
      {
        label: "🔙 Back",
        className: "ghost-button",
        onClick: () => this.showMainMenu(),
      },
    ]);

    this.content.querySelector(".page").appendChild(row);
  }

  learnBinarySession() {
    this.clearContent();
    this.content.innerHTML = `
      <div class="page">
        <div class="card">
          <p class="eyebrow">Training</p>
          <h3 class="page-title">Neural Binary Training 🧠</h3>
        </div>
        <div class="game-card">
          <div class="status-chip js-current-number"></div>
          <input class="compact-input mono-text js-answer" type="text" aria-label="Binary training answer">
          <p class="feedback-text js-feedback"></p>
          <p class="status-chip js-hints-left"></p>
        </div>
      </div>
    `;

    let currentNum = randomInt(1, 255);
    const hintCount = { left: 3 };
    const currentLabel = this.content.querySelector(".js-current-number");
    const answerInput = this.content.querySelector(".js-answer");
    const feedback = this.content.querySelector(".js-feedback");
    const hintLabel = this.content.querySelector(".js-hints-left");

    const updateNumber = () => {
      currentLabel.textContent = `Convert to 8-bit binary: ${currentNum}`;
      hintLabel.textContent = `Hints left: ${hintCount.left}`;
    };

    const giveHint = () => {
      if (hintCount.left <= 0) {
        this.app.modal.show({
          title: "No Hints",
          body: '<p class="modal-copy">No hints left.</p>',
        });
        return;
      }

      hintCount.left -= 1;
      hintLabel.textContent = `Hints left: ${hintCount.left}`;

      const correct = currentNum.toString(2).padStart(8, "0");
      const variants = [correct];
      for (let round = 0; round < 2; round += 1) {
        const bits = correct.split("");
        const flipIndex = randomInt(0, 7);
        bits[flipIndex] = bits[flipIndex] === "0" ? "1" : "0";
        variants.push(bits.join(""));
      }
      shuffleInPlace(variants);

      const content = createElement("div", { className: "modal-option-grid" });
      content.appendChild(
        createElement("p", {
          className: "modal-copy",
          text: "Which of these is the correct binary?",
        })
      );

      variants.forEach((variant) => {
        const option = createElement("button", {
          className: "modal-option mono-text",
          text: variant,
          type: "button",
        });
        option.addEventListener("click", () => {
          this.app.modal.close();
          if (variant === correct) {
            feedback.textContent = "✅ Correct choice from hint! Try entering it.";
            feedback.className = "feedback-text js-feedback is-success";
          } else {
            feedback.textContent = "❌ That wasn't it. Keep trying.";
            feedback.className = "feedback-text js-feedback is-error";
          }
        });
        content.appendChild(option);
      });

      this.app.modal.show({
        title: "Hint - Choose",
        body: content,
        actions: [
          {
            label: "Reveal correct binary",
            className: "secondary-button",
            onClick: () => {
              this.app.modal.show({
                title: "Hint",
                body: `<p class="modal-copy">Correct binary: <span class="mono-text">${correct}</span></p>`,
              });
            },
          },
        ],
      });
    };

    const checkAndNext = () => {
      const user = answerInput.value.trim();
      const correct = currentNum.toString(2).padStart(8, "0");
      if (user === correct) {
        feedback.textContent = "✅ Correct - Neural sync achieved.";
        feedback.className = "feedback-text js-feedback is-success";
      } else {
        feedback.textContent = `❌ Incorrect. Correct: ${correct}`;
        feedback.className = "feedback-text js-feedback is-error";
      }
      currentNum = randomInt(1, 255);
      updateNumber();
      answerInput.value = "";
    };

    updateNumber();
    const row = this.createBackButtonRow([
      { label: "Check", onClick: checkAndNext },
      { label: "Hint", onClick: giveHint },
      {
        label: "Back",
        className: "ghost-button",
        onClick: () => this.showMainMenu(),
      },
    ]);

    this.content.querySelector(".page").appendChild(row);
  }

  guessingGameAdvanced() {
    this.clearContent();
    this.content.innerHTML = `
      <div class="page">
        <div class="card">
          <p class="eyebrow">Challenge</p>
          <h3 class="page-title">🎯 Binary Brain Challenge - Advanced</h3>
        </div>
        <div class="game-card">
          <div class="challenge-binary js-binary"></div>
          <input class="compact-input mono-text js-guess" type="text" maxlength="3" aria-label="Challenge guess">
          <p class="status-chip js-hints"></p>
          <p class="binary-timer js-timer"></p>
          <p class="result-text js-result"></p>
        </div>
      </div>
    `;

    let challengeChar = randomInt(33, 126);
    let challengeBinary = challengeChar.toString(2).padStart(8, "0");
    let challengeTimeLeft = { t: 20 };
    let challengeRunning = { val: true };
    let challengeScore = { s: 0 };
    let challengeHints = { left: 3 };

    const binaryLabel = this.content.querySelector(".js-binary");
    const entry = this.content.querySelector(".js-guess");
    const hintLabel = this.content.querySelector(".js-hints");
    const timerLabel = this.content.querySelector(".js-timer");
    const resultLabel = this.content.querySelector(".js-result");

    const renderRound = () => {
      binaryLabel.textContent = challengeBinary;
      hintLabel.textContent = `Hints left: ${challengeHints.left}`;
      timerLabel.textContent = `${challengeTimeLeft.t
        .toString(2)
        .padStart(8, "0")} (binary seconds left)`;
      resultLabel.textContent = "";
      resultLabel.className = "result-text js-result";
      entry.value = "";
    };

    const nextRound = () => {
      challengeChar = randomInt(33, 126);
      challengeBinary = challengeChar.toString(2).padStart(8, "0");
      challengeTimeLeft = { t: 20 };
      challengeHints = { left: 3 };
      renderRound();
    };

    const provideHint = () => {
      if (challengeHints.left <= 0) {
        this.app.modal.show({
          title: "No Hints",
          body: '<p class="modal-copy">No hints left for this round.</p>',
        });
        return;
      }

      challengeHints.left -= 1;
      hintLabel.textContent = `Hints left: ${challengeHints.left}`;

      const first4 = challengeBinary.slice(0, 4);
      const options = [challengeBinary];
      for (let round = 0; round < 2; round += 1) {
        const bits = challengeBinary.split("");
        const flipIndex = randomInt(0, 7);
        bits[flipIndex] = bits[flipIndex] === "0" ? "1" : "0";
        options.push(bits.join(""));
      }
      shuffleInPlace(options);

      const content = createElement("div", { className: "modal-option-grid" });
      content.appendChild(
        createElement("p", {
          className: "modal-copy",
          text: "Which binary matches the above character?",
        })
      );

      options.forEach((optionValue) => {
        const option = createElement("button", {
          className: "modal-option mono-text",
          text: optionValue,
          type: "button",
        });
        option.addEventListener("click", () => {
          this.app.modal.close();
          if (optionValue === challengeBinary) {
            resultLabel.textContent = "✅ Hint choice correct - use it to answer.";
            resultLabel.className = "result-text js-result is-success";
          } else {
            resultLabel.textContent = "❌ Not correct. Keep trying.";
            resultLabel.className = "result-text js-result is-error";
          }
        });
        content.appendChild(option);
      });

      this.app.modal.show({
        title: "Hint Choice",
        body: content,
        actions: [
          {
            label: "Reveal first 4 bits",
            className: "secondary-button",
            onClick: () => {
              this.app.modal.show({
                title: "Hint",
                body: `<p class="modal-copy">First 4 bits: <span class="mono-text">${first4}</span></p>`,
              });
            },
          },
        ],
      });
    };

    const submitGuess = () => {
      const guess = entry.value;
      if (!guess) {
        return;
      }

      if (guess.length !== 1) {
        this.app.modal.show({
          title: "Input",
          body: '<p class="modal-copy">Enter exactly one character.</p>',
        });
        return;
      }

      if (guess === String.fromCharCode(challengeChar)) {
        resultLabel.textContent = "✅ Correct!";
        resultLabel.className = "result-text js-result is-success";
        challengeScore.s += 1;
      } else {
        resultLabel.textContent = `❌ Wrong. It was '${String.fromCharCode(
          challengeChar
        )}'.`;
        resultLabel.className = "result-text js-result is-error";
      }

      nextRound();
    };

    const tick = () => {
      if (!challengeRunning.val) {
        return;
      }

      if (challengeTimeLeft.t <= 0) {
        resultLabel.textContent = `⏱ Time! It was '${String.fromCharCode(
          challengeChar
        )}'`;
        resultLabel.className = "result-text js-result is-error";
        nextRound();
        return;
      }

      challengeTimeLeft.t -= 1;
      timerLabel.textContent = `${challengeTimeLeft.t
        .toString(2)
        .padStart(8, "0")} (binary seconds left)`;
    };

    renderRound();
    const interval = window.setInterval(tick, 1000);
    this.activeCleanup = () => {
      challengeRunning.val = false;
      clearInterval(interval);
    };

    entry.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        submitGuess();
      }
    });

    const row = this.createBackButtonRow([
      { label: "Submit", onClick: submitGuess },
      { label: "Hint", onClick: provideHint },
      {
        label: "Quit",
        className: "ghost-button",
        onClick: () => this.showMainMenu(),
      },
    ]);

    this.content.querySelector(".page").appendChild(row);
  }

  donationPage() {
    this.clearContent();
    this.content.innerHTML = `
      <div class="page">
        <div class="card">
          <p class="eyebrow">Support</p>
          <h3 class="page-title">Support PowerMagnetProgram 💸</h3>
          <div class="card">
            <p class="muted">Donate via Moniepoint (Nigeria)</p>
            <p><strong>Account:</strong> 7054015789 - <strong>Payee:</strong> PowerMagnetProgram</p>
            <label class="muted" for="crypto-wallet">Crypto Donation (optional):</label>
            <input id="crypto-wallet" class="compact-input" type="text" value="Paste wallet address (BTC/ETH/USDT...)">
          </div>
        </div>
      </div>
    `;

    const cryptoEntry = this.content.querySelector("#crypto-wallet");
    const row = this.createBackButtonRow([
      {
        label: "Donate / Support",
        onClick: () =>
          this.app.modal.show({
            title: "Thanks",
            body: `<p class="modal-copy">Thanks for considering support!\nMoniepoint: 7054015789\nCrypto: ${escapeHtml(
              cryptoEntry.value
            )}</p>`,
          }),
      },
      {
        label: "🔙 Back",
        className: "ghost-button",
        onClick: () => this.showMainMenu(),
      },
    ]);

    this.content.querySelector(".page").appendChild(row);
  }

  whoShouldUse() {
    this.clearContent();
    const page = createElement("div", { className: "page" });
    const intro = createElement("div", { className: "card" });
    intro.innerHTML = `
      <p class="eyebrow">Audience</p>
      <h3 class="page-title">Who Should Use PowerMagnet Binanme? 👥</h3>
      <p class="page-copy">The desktop app renders a list of mini articles with a Read button for each audience profile.</p>
    `;

    const list = createElement("div", { className: "article-list" });
    Object.values(ARTICLES).forEach((article) => {
      const card = createElement("article", { className: "article-card" });
      const textWrap = createElement("div");
      textWrap.append(
        createElement("h4", { text: article.title }),
        createElement("p", { text: article.body })
      );
      const button = createElement("button", {
        className: "secondary-button",
        text: "Read",
        type: "button",
      });
      button.addEventListener("click", () => this.showArticleWindow(article));
      card.append(textWrap, button);
      list.appendChild(card);
    });

    const row = this.createBackButtonRow([
      {
        label: "🔙 Back",
        className: "ghost-button",
        onClick: () => this.showMainMenu(),
      },
    ]);

    page.append(intro, list, row);
    this.content.appendChild(page);
  }

  showArticleWindow(article) {
    const body = createElement("div");
    body.append(
      createElement("h4", { text: article.title }),
      createElement("p", { className: "article-copy", text: article.body })
    );

    this.app.modal.show({
      title: article.title,
      body,
      actions: [{ label: "Close", className: "secondary-button" }],
    });
  }

  hireApplyPage() {
    this.clearContent();
    this.content.innerHTML = `
      <div class="page">
        <div class="card">
          <p class="eyebrow">Contact</p>
          <h3 class="page-title">Work with PowerMagnetProgram</h3>
          <div class="card">
            <p class="muted">Hire a Powerful Magnetic Programmer 💼</p>
          </div>
        </div>
      </div>
    `;

    const row = this.createBackButtonRow([
      {
        label: "Contact Us",
        onClick: () =>
          this.app.modal.show({
            title: "Contact",
            body:
              '<p class="modal-copy">Email admin@powermagnet (demo)</p>',
          }),
      },
      {
        label: "🔙 Back",
        className: "ghost-button",
        onClick: () => this.showMainMenu(),
      },
    ]);

    this.content.querySelector(".page").appendChild(row);
  }

  showFunnelEmbedded() {
    this.clearContent();
    const wrapper = createElement("div", { className: "page" });
    this.content.appendChild(wrapper);
    const session = new FunnelSession(this.app, wrapper, {
      onReturn: () => this.showMainMenu(),
    });
    session.mount();
    this.activeCleanup = () => session.destroy();
  }

  incPower(amount = 1) {
    this.powerLevel += amount;
  }

  destroy() {
    clearInterval(this.benefitTimer);
    this.clearContent();
  }
}

class BinaryVisualizerPage extends BasePage {
  mount(container) {
    super.mount(container);
    container.innerHTML = `
      <section class="page visualizer-shell">
        <div class="visualizer-card">
          <p class="eyebrow">Visualizer</p>
          <h3 class="page-title">Binary Visualizer</h3>
          <div class="visualizer-stage">
            <canvas class="visualizer-canvas" aria-label="Binary visualizer canvas"></canvas>
          </div>
        </div>
        <div class="card visualizer-controls">
          <input class="compact-input mono-text js-input" type="text" aria-label="Text to visualize">
          <button class="secondary-button js-encode" type="button">Encode Text</button>
          <button class="ghost-button js-clear" type="button">Clear</button>
        </div>
      </section>
    `;

    this.canvas = container.querySelector(".visualizer-canvas");
    this.context = this.canvas.getContext("2d");
    this.input = container.querySelector(".js-input");
    this.binary = "";
    this.resize = this.resize.bind(this);

    container.querySelector(".js-encode").addEventListener("click", () => {
      const text = this.input.value;
      if (!text) {
        return;
      }
      this.binary = textToBinary(text);
      this.draw();
    });

    container.querySelector(".js-clear").addEventListener("click", () => {
      this.binary = "";
      this.draw();
    });

    this.resize();
    window.addEventListener("resize", this.resize);
  }

  resize() {
    const bounds = this.canvas.parentElement.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    this.canvas.width = bounds.width * ratio;
    this.canvas.height = Math.max(220, bounds.height) * ratio;
    this.canvas.style.height = `${Math.max(220, bounds.height)}px`;
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.draw();
  }

  draw() {
    const ctx = this.context;
    const width = this.canvas.width / (window.devicePixelRatio || 1);
    const height = this.canvas.height / (window.devicePixelRatio || 1);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#040c16";
    ctx.fillRect(0, 0, width, height);

    if (!this.binary) {
      return;
    }

    ctx.fillStyle = "#15f4ee";
    ctx.font = 'bold 16px "Consolas", monospace';
    ctx.textBaseline = "top";

    const truncated = `${this.binary.slice(0, 200)}...`;
    wrapCanvasText(ctx, truncated, 24, 36, width - 48, 26);
  }

  destroy() {
    window.removeEventListener("resize", this.resize);
  }
}

class ChatPage extends BasePage {
  mount(container) {
    super.mount(container);
    container.innerHTML = `
      <section class="page">
        <div class="chat-card">
          <div>
            <p class="eyebrow">Offline Assistant</p>
            <h3 class="page-title">💬 Offline Chat</h3>
          </div>
          <input class="text-input js-prompt" type="text" aria-label="Offline chat prompt">
          <button class="secondary-button js-ask" type="button">Ask</button>
          <textarea class="text-output chat-output js-output" readonly aria-label="Offline chat output"></textarea>
        </div>
      </section>
    `;

    const entry = container.querySelector(".js-prompt");
    const output = container.querySelector(".js-output");
    container.querySelector(".js-ask").addEventListener("click", () => {
      const question = entry.value.trim();
      if (!question) {
        return;
      }
      const answer = localBrain(question);
      output.value = `Q: ${question}\n\nA: ${answer}`;
    });
  }
}

class AppController {
  constructor() {
    this.contentRegion = document.querySelector("#content-region");
    this.navButtons = Array.from(document.querySelectorAll(".nav-button"));
    this.toast = new ToastManager(document.querySelector("#toast-root"));
    this.modal = new ModalManager(document.querySelector("#modal-root"));
    this.currentPage = null;

    this.pageFactories = {
      Dashboard: () => new DashboardPage(this),
      "Magnet Funnel": () => new MagnetFunnelPage(this),
      PowerMagnet: () => new PowerMagnetPage(this),
      "Binary Visualizer": () => new BinaryVisualizerPage(this),
      "Chat (Offline)": () => new ChatPage(this),
    };

    this.navButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.showPage(button.dataset.page);
      });
    });

    document
      .querySelector("#toggle-theme")
      .addEventListener("click", () => {});
  }

  showPage(name) {
    if (this.currentPage) {
      this.currentPage.destroy();
    }

    this.navButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.page === name);
    });

    this.contentRegion.innerHTML = "";
    const page = this.pageFactories[name]?.();
    if (!page) {
      return;
    }

    this.currentPage = page;
    page.mount(this.contentRegion);
  }
}

function wrapCanvasText(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let offsetY = y;

  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    const width = context.measureText(testLine).width;
    if (width > maxWidth && line) {
      context.fillText(line, x, offsetY);
      line = word;
      offsetY += lineHeight;
    } else {
      line = testLine;
    }
  });

  if (line) {
    context.fillText(line, x, offsetY);
  }
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleInPlace(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

document.addEventListener("DOMContentLoaded", () => {
  initResponseFiles();
  const app = new AppController();
  app.showPage("Dashboard");
});
