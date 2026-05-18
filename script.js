const recommendations = {
  support:
    "Start with a fast multimodal model plus retrieval. Escalate difficult or high-value cases to a frontier reasoning model, and require approval before account changes or refunds.",
  coding:
    "Start with a frontier coding model for planning and edits, then use a smaller model for review summaries, issue triage, and routine transformations.",
  research:
    "Use a frontier model with long context, retrieval, citations, and a strict synthesis format. Evaluate source recall separately from writing quality.",
  voice:
    "Use a realtime or live model path, keep tools narrow, and design interruption, confirmation, and handoff behavior before adding more capabilities.",
  local:
    "Use a local or open-weight model for private drafting, classification, or extraction. Keep a hosted frontier fallback for tasks that fail the eval set."
};

const knowledgeBase = [
  {
    title: "Model selection",
    category: "Models",
    text: "Choose by task complexity, latency, cost, context length, modality, and risk.",
    keywords: "frontier fast cheap latency context reasoning multimodal cost"
  },
  {
    title: "Retrieval",
    category: "Models",
    text: "Use embeddings and search when answers depend on private docs, policies, or user records.",
    keywords: "retrieval embeddings vector search citations private knowledge files"
  },
  {
    title: "Agent tools",
    category: "Agents",
    text: "Expose narrow typed tools, require approvals for side effects, and log tool decisions.",
    keywords: "tools function calling mcp approval action side effects api"
  },
  {
    title: "Memory",
    category: "Agents",
    text: "Store only useful state such as preferences, project facts, open tasks, and decisions.",
    keywords: "memory state preferences project facts retention"
  },
  {
    title: "Evaluation harness",
    category: "MVP",
    text: "Score real examples for task success, latency, cost, citation quality, and corrections.",
    keywords: "evals tests scoring examples regression quality"
  },
  {
    title: "Trust UX",
    category: "MVP",
    text: "Show sources, allow edits, add undo, and make human approval points obvious.",
    keywords: "trust ux sources confidence approval undo review"
  },
  {
    title: "Voice assistants",
    category: "Models",
    text: "Design interruption, confirmation, handoff, and tool boundaries before adding live actions.",
    keywords: "voice realtime audio multimodal interruption live"
  }
];

const capabilityGuides = {
  support: {
    model: "fast multimodal model with retrieval and frontier escalation",
    skills: "knowledge retrieval, tool-use approvals, conversation memory, and safety review",
    scope: "answer one narrow support workflow with citations and a human handoff"
  },
  coding: {
    model: "frontier coding model for edits, plus a smaller model for summaries and triage",
    skills: "repo context, patch planning, test execution, and code review checks",
    scope: "solve one repeatable coding or analysis task from input to verified output"
  },
  research: {
    model: "frontier long-context model with retrieval and structured citation output",
    skills: "source search, synthesis templates, contradiction checks, and trace logging",
    scope: "produce one decision-ready brief from a controlled source set"
  },
  voice: {
    model: "realtime or live multimodal model with narrow tool access",
    skills: "turn-taking, interruption handling, confirmation, and escalation",
    scope: "complete one spoken task with clear confirmation before actions"
  },
  local: {
    model: "local or open-weight model for private first-pass work, with hosted fallback",
    skills: "local retrieval, privacy filters, failure detection, and selective escalation",
    scope: "draft, classify, or extract from private inputs without leaving the device path"
  }
};

const riskGuides = {
  low: "Keep the MVP draft-only. Measure time saved and edit distance before adding actions.",
  medium: "Let users review before any write action. Track corrections and approval rate.",
  high: "Add explicit human approval, audit logs, permission checks, and rollback before launch."
};

const taiwanStocks = [
  {
    code: "2330",
    name: "台積電",
    sector: "半導體",
    price: 576,
    change: 2.4,
    changePct: 0.42,
    volume: 98230000,
    avgVolume: 67000000,
    ma5: 569,
    ma20: 554,
    ma60: 537,
    rsi: 64,
    trend: "多頭排列",
    comment: "近三日均線上揚，成交量放大，短線偏多。",
    volumeComment: "單量大於20日平均，買盤活絡。"
  },
  {
    code: "2317",
    name: "鴻海",
    sector: "科技",
    price: 108.5,
    change: -0.4,
    changePct: -0.37,
    volume: 61000000,
    avgVolume: 48000000,
    ma5: 110.2,
    ma20: 108.8,
    ma60: 107.1,
    rsi: 51,
    trend: "回檔整理",
    comment: "股價在20日線附近整理，留意5日線支撐。",
    volumeComment: "單量略高於平均，市場仍在整理。"
  },
  {
    code: "2454",
    name: "聯發科",
    sector: "半導體",
    price: 1305,
    change: 16,
    changePct: 1.24,
    volume: 9800000,
    avgVolume: 7200000,
    ma5: 1289,
    ma20: 1254,
    ma60: 1202,
    rsi: 68,
    trend: "強勢多頭",
    comment: "技術面偏多，漲勢有量，短線持續關注突破。",
    volumeComment: "單量擴大，短線上攻機率高。"
  },
  {
    code: "2308",
    name: "台達電",
    sector: "電機",
    price: 260.5,
    change: 1.1,
    changePct: 0.43,
    volume: 12200000,
    avgVolume: 9900000,
    ma5: 259,
    ma20: 256,
    ma60: 249,
    rsi: 56,
    trend: "趨勢穩定",
    comment: "量價配合良好，守住短期均線。",
    volumeComment: "成交量略高於平均。"
  },
  {
    code: "2888",
    name: "新光金",
    sector: "金融",
    price: 12.72,
    change: 0.05,
    changePct: 0.39,
    volume: 46000000,
    avgVolume: 35000000,
    ma5: 12.6,
    ma20: 12.4,
    ma60: 12.2,
    rsi: 58,
    trend: "橫盤震盪",
    comment: "價位於多方區間，等待突破。",
    volumeComment: "成交量持續放大，市場注意力提升。"
  },
  {
    code: "2891",
    name: "中信金",
    sector: "金融",
    price: 28.1,
    change: -0.1,
    changePct: -0.35,
    volume: 23000000,
    avgVolume: 18500000,
    ma5: 28.3,
    ma20: 27.8,
    ma60: 27.5,
    rsi: 49,
    trend: "整理中",
    comment: "沿著20日線整理，等待多空定錨。",
    volumeComment: "單量略高於平均，震盪整理。"
  },
  {
    code: "1216",
    name: "統一",
    sector: "消費",
    price: 100.3,
    change: 0.6,
    changePct: 0.6,
    volume: 7500000,
    avgVolume: 6900000,
    ma5: 99.8,
    ma20: 98.9,
    ma60: 97.3,
    rsi: 62,
    trend: "續漲",
    comment: "股價站穩各均線，基本面轉強。",
    volumeComment: "成交量小幅放大，表現良好。"
  },
  {
    code: "3008",
    name: "大立光",
    sector: "光學",
    price: 4400,
    change: -30,
    changePct: -0.68,
    volume: 470000,
    avgVolume: 510000,
    ma5: 4442,
    ma20: 4388,
    ma60: 4290,
    rsi: 47,
    trend: "回檔整理",
    comment: "價格在5日線下方震盪，留意支撐。",
    volumeComment: "單量未放大，回檔整理。"
  },
  {
    code: "1301",
    name: "台塑",
    sector: "塑化",
    price: 105.8,
    change: 0.9,
    changePct: 0.86,
    volume: 14500000,
    avgVolume: 11200000,
    ma5: 104.7,
    ma20: 102.9,
    ma60: 100.1,
    rsi: 61,
    trend: "多頭架構",
    comment: "產業周期向上，技術線型仍偏多。",
    volumeComment: "單量放大且高於均量。"
  }
];

const roadmapStorageKey = "ai-knowledge-mvp-roadmap";
const plannerStorageKey = "ai-knowledge-mvp-plan";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The page still works if browser privacy settings block localStorage.
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const select = document.querySelector("#useCaseSelect");
const output = document.querySelector("#modelOutput");

if (select && output) {
  select.addEventListener("change", () => {
    output.textContent = recommendations[select.value];
  });
}

const filterButtons = [...document.querySelectorAll("[data-model-filter]")];
const modelCards = [...document.querySelectorAll(".model-card")];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.modelFilter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    modelCards.forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.type !== filter);
    });
  });
});

const searchInput = document.querySelector("#knowledgeSearch");
const resultsNode = document.querySelector("#knowledgeResults");

function renderKnowledgeResults(query = "") {
  if (!resultsNode) return;

  const normalized = query.trim().toLowerCase();
  const matches = knowledgeBase
    .filter((item) => {
      const haystack = `${item.title} ${item.category} ${item.text} ${item.keywords}`.toLowerCase();
      return !normalized || haystack.includes(normalized);
    })
    .slice(0, 5);

  resultsNode.replaceChildren();

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No match yet. Try model, retrieval, evals, tools, memory, or voice.";
    resultsNode.append(empty);
    return;
  }

  const list = document.createElement("ul");
  list.className = "result-list";
  matches.forEach((item) => {
    const row = document.createElement("li");
    const title = document.createElement("strong");
    const detail = document.createElement("span");
    title.textContent = `${item.title} - ${item.category}`;
    detail.textContent = item.text;
    row.append(title, detail);
    list.append(row);
  });
  resultsNode.append(list);
}

if (searchInput) {
  searchInput.addEventListener("input", () => renderKnowledgeResults(searchInput.value));
  renderKnowledgeResults();
}


const checklistItems = [...document.querySelectorAll(".road-step input")];
const progressText = document.querySelector("#progressText");
const heroProgress = document.querySelector("#heroProgress");

function updateProgress() {
  const done = checklistItems.filter((item) => item.checked).length;
  if (progressText) {
    progressText.textContent = `${done} of ${checklistItems.length} steps complete.`;
  }
  if (heroProgress) {
    heroProgress.textContent = `${done}/${checklistItems.length}`;
  }
  writeStorage(
    roadmapStorageKey,
    checklistItems.map((item) => item.checked)
  );
}

if (checklistItems.length) {
  const saved = readStorage(roadmapStorageKey, []);
  checklistItems.forEach((item, index) => {
    item.checked = Boolean(saved[index]);
    item.addEventListener("change", updateProgress);
  });
  updateProgress();
}

const plannerForm = document.querySelector("#mvpPlanner");
const planOutput = document.querySelector("#planOutput");
const heroPlanStatus = document.querySelector("#heroPlanStatus");

function getPlannerValues() {
  return {
    productIdea: document.querySelector("#productIdea")?.value.trim() || "AI workflow assistant",
    targetUser: document.querySelector("#targetUser")?.value.trim() || "a clearly defined user group",
    painPoint: document.querySelector("#painPoint")?.value.trim() || "one painful repeatable workflow",
    capability: document.querySelector("#capability")?.value || "support",
    riskLevel: document.querySelector("#riskLevel")?.value || "medium"
  };
}

function setPlannerValues(values) {
  Object.entries(values).forEach(([key, value]) => {
    const field = document.querySelector(`#${key}`);
    if (field) field.value = value;
  });
}

function renderPlan(values) {
  if (!planOutput) return;

  const guide = capabilityGuides[values.capability] || capabilityGuides.support;
  const risk = riskGuides[values.riskLevel] || riskGuides.medium;
  const idea = escapeHtml(values.productIdea);
  const user = escapeHtml(values.targetUser);
  const pain = escapeHtml(values.painPoint);

  planOutput.innerHTML = `
    <h3>${idea}</h3>
    <p>Build for <strong>${user}</strong> who need help with <strong>${pain}</strong>.</p>
    <div class="plan-grid">
      <div class="plan-item">
        <strong>Model path</strong>
        <span>Start with a ${escapeHtml(guide.model)}.</span>
      </div>
      <div class="plan-item">
        <strong>Agent skills</strong>
        <span>Design ${escapeHtml(guide.skills)}.</span>
      </div>
      <div class="plan-item">
        <strong>MVP scope</strong>
        <span>Ship a prototype that can ${escapeHtml(guide.scope)}.</span>
      </div>
      <div class="plan-item">
        <strong>Risk control</strong>
        <span>${escapeHtml(risk)}</span>
      </div>
      <div class="plan-item">
        <strong>First experiment</strong>
        <span>Collect ten real examples and score outputs against a visible quality bar.</span>
      </div>
      <div class="plan-item">
        <strong>Next metric</strong>
        <span>Track task completion, user edits, latency, and whether users would use it again.</span>
      </div>
    </div>
  `;

  if (heroPlanStatus) {
    heroPlanStatus.textContent = "Plan ready";
  }
}

if (plannerForm) {
  const savedPlan = readStorage(plannerStorageKey, null);
  if (savedPlan) {
    setPlannerValues(savedPlan);
    renderPlan(savedPlan);
  }

  plannerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = getPlannerValues();
    writeStorage(plannerStorageKey, values);
    renderPlan(values);
  });
}

const updatedNode = document.querySelector("#dynamicUpdated");

if (updatedNode) {
  const formatted = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date());
  updatedNode.textContent = ` Page opened ${formatted}.`;
}

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    if (!target) return;

    const text = target.innerText.trim();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      const original = button.textContent;
      button.textContent = "Copied";
      button.classList.add("copied");
      window.setTimeout(() => {
        button.textContent = original;
        button.classList.remove("copied");
      }, 1600);
    } catch {
      button.textContent = "Select";
    }
  });
});
