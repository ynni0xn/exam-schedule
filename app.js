// ===== カレンダーアイコン（絵文字不使用・白/グレー/水色基調＋試験日赤） =====
const CAL_ICONS = {
  appStart: `<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#0284c7"/>
    <path d="M7 12h9M13 8l4 4-4 4" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  appEnd: `<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#334155"/>
    <path d="M6 12h8M11 8l4 4-4 4M17.5 7v10" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  exam: `<svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="#dc2626"/>
    <path d="M15.8 6.8l1.4 1.4-7.6 7.6-2.8.9.9-2.8 8.1-7.1z" fill="#ffffff"/>
  </svg>`,
  result: `<svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="#0ea5e9"/>
    <path d="M12 5.2l1.8 4.9 4.9 1.9-4.9 1.9-1.8 4.9-1.8-4.9-4.9-1.9 4.9-1.9z" fill="#ffffff"/>
  </svg>`,
  proc1: `<svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="#64748b"/>
    <circle cx="12" cy="12" r="6" fill="none" stroke="#ffffff" stroke-width="2"/>
    <path d="M12 8.5V12l2.6 1.8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  proc2: `<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#0f172a"/>
    <path d="M6.8 12.4l3.6 3.6 7-7.4" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};

const UI_ICONS = {
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  up: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
  down: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`
};

const HOLIDAYS = {
  "2027-01-01": "元日",
  "2027-01-11": "成人の日",
  "2027-02-11": "建国記念の日",
  "2027-02-23": "天皇誕生日",
  "2027-03-21": "春分の日",
  "2027-03-22": "振替休日",
  "2027-04-29": "昭和の日",
  "2028-01-01": "元日",
  "2028-01-10": "成人の日",
  "2028-02-11": "建国記念の日",
  "2028-02-23": "天皇誕生日",
  "2028-03-20": "春分の日"
};

const KYOTE_DAYS = {
  "2027-01-16": "共テ1日目",
  "2027-01-17": "共テ2日目"
};

const DOW_LABELS = ["日", "月", "火", "水", "木", "金", "土"];

const SAMPLE_DATA = [
  {
    id: "sample-1",
    univ: "例：私立A大学",
    faculty: "経済学部 / 共テ利用(前期)",
    kyoteType: "use",
    kyoteNote: "3教科",
    subjects: "英200/国100/数100",
    appStart: "2027-01-05",
    appEnd: "2027-01-15",
    examStart: "",
    examEnd: "",
    examExtra: "",
    resultDate: "2027-02-12",
    proc1: "2027-02-22",
    proc2: "2027-03-05",
    rowStyle: "normal",
    memo: "共テ前締切"
  },
  {
    id: "sample-2",
    univ: "例：私立B大学",
    faculty: "法学部 / 一般A方式",
    kyoteType: "none",
    kyoteNote: "",
    subjects: "英150/国100/日史100",
    appStart: "2027-01-06",
    appEnd: "2027-01-25",
    examStart: "2027-02-07",
    examEnd: "",
    examExtra: "",
    resultDate: "2027-02-16",
    proc1: "2027-02-24",
    proc2: "2027-03-10",
    rowStyle: "normal",
    memo: "35,000円"
  },
  {
    id: "sample-3",
    univ: "例：私立C大学",
    faculty: "商学部 / 一般入試",
    kyoteType: "none",
    kyoteNote: "",
    subjects: "英100/国100/数100",
    appStart: "2027-01-08",
    appEnd: "2027-01-29",
    examStart: "2027-02-14",
    examEnd: "",
    examExtra: "",
    resultDate: "2027-02-22",
    proc1: "2027-03-01",
    proc2: "2027-03-16",
    rowStyle: "normal",
    memo: ""
  },
  {
    id: "sample-4",
    univ: "例：国立D大学",
    faculty: "経済 / 前期日程",
    kyoteType: "req",
    kyoteNote: "450点",
    subjects: "英150/数150/国100",
    appStart: "2027-01-25",
    appEnd: "2027-02-03",
    examStart: "2027-02-25",
    examEnd: "2027-02-26",
    examExtra: "",
    resultDate: "2027-03-08",
    proc1: "",
    proc2: "2027-03-15",
    rowStyle: "priority",
    memo: "第1志望"
  },
  {
    id: "sample-5",
    univ: "例：公立E大学",
    faculty: "経営 / 中期日程",
    kyoteType: "req",
    kyoteNote: "500点",
    subjects: "数200/小論100",
    appStart: "2027-01-25",
    appEnd: "2027-02-03",
    examStart: "2027-03-08",
    examEnd: "",
    examExtra: "",
    resultDate: "2027-03-20",
    proc1: "",
    proc2: "2027-03-26",
    rowStyle: "normal",
    memo: ""
  }
];

const STORAGE_KEY = "exam_planner_sky_v1";
let isPrinting = false;

let state = {
  items: [],
  settings: {
    startDate: "2027-01-04",
    endDate: "2027-03-27",
    cellWidth: 18,
    highlightKyote: true,
    title: "2027年度 大学受験スケジュール表",
    subtitle: "氏名：＿＿＿＿＿＿＿＿"
  }
};

function parseDate(str) {
  if (!str) return null;
  const parts = str.split("-").map(Number);
  if (parts.length !== 3) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getDateRange(startStr, endStr) {
  const s = parseDate(startStr);
  const e = parseDate(endStr);
  if (!s || !e || s > e) return [];
  const days = [];
  const cur = new Date(s.getTime());
  let guard = 0;
  while (cur <= e && guard < 180) {
    days.push(new Date(cur.getTime()));
    cur.setDate(cur.getDate() + 1);
    guard++;
  }
  return days;
}

function isItemExamDay(item, dStr) {
  const isMain = item.examStart && (
    item.examEnd && item.examEnd >= item.examStart
      ? (dStr >= item.examStart && dStr <= item.examEnd)
      : dStr === item.examStart
  );
  const isExtra = item.examExtra && dStr === item.examExtra;
  return Boolean(isMain || isExtra);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.items)) {
        state.items = parsed.items;
        state.settings = { ...state.settings, ...(parsed.settings || {}) };
        return;
      }
    }
  } catch (e) {}
  state.items = JSON.parse(JSON.stringify(SAMPLE_DATA));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const el = document.getElementById("saveStatus");
    el.textContent = "保存済 " + new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
  } catch (e) {}
}

function saveMeta() {
  state.settings.title = document.getElementById("sheetTitle").innerText;
  state.settings.subtitle = document.getElementById("sheetSubtitle").innerText;
  saveState();
}

function applySettingsToUI() {
  document.getElementById("startDate").value = state.settings.startDate;
  document.getElementById("endDate").value = state.settings.endDate;
  document.getElementById("cellWidthRange").value = state.settings.cellWidth;
  document.getElementById("highlightKyote").checked = state.settings.highlightKyote;
  document.getElementById("sheetTitle").innerText = state.settings.title;
  document.getElementById("sheetSubtitle").innerText = state.settings.subtitle;
  updateCellWidth(state.settings.cellWidth, false);
}

function updateSettings() {
  const s = document.getElementById("startDate").value;
  const e = document.getElementById("endDate").value;
  if (s && e && s <= e) {
    state.settings.startDate = s;
    state.settings.endDate = e;
  }
  state.settings.highlightKyote = document.getElementById("highlightKyote").checked;
  saveState();
  renderTable();
}

function setRange(s, e) {
  state.settings.startDate = s;
  state.settings.endDate = e;
  document.getElementById("startDate").value = s;
  document.getElementById("endDate").value = e;
  saveState();
  renderTable();
}

function setCellWidth(val) {
  document.getElementById("cellWidthRange").value = val;
  updateCellWidth(val, true);
}

function updateCellWidth(val, shouldSave = true) {
  const w = Number(val);
  state.settings.cellWidth = w;
  document.getElementById("cellWidthLabel").textContent = w + "px";

  const days = getDateRange(state.settings.startDate, state.settings.endDate);
  const root = document.documentElement;
  root.style.setProperty("--cell-w", w + "px");
  root.style.setProperty("--cal-w", (days.length * w) + "px");
  root.style.setProperty("--icon-size", Math.max(10, Math.min(18, w - 3)) + "px");
  root.style.setProperty("--day-font", w <= 13 ? "8.5px" : w <= 16 ? "9.5px" : "10.5px");

  if (shouldSave) saveState();
  updatePrintVars(days.length);
}

// 印刷時の横・縦サイズを自動計算してCSS変数にセット
function updatePrintVars(dayCount) {
  const root = document.documentElement;
  const rowCount = Math.max(1, state.items.length);

  // A4横の印刷可能領域目安: 幅約1050px (左204px → カレンダー約846px), ボディ高さ約580px
  const estCellW = dayCount > 0 ? 846 / dayCount : 18;
  const printDayFont = estCellW < 10.5 ? "6.6px" : estCellW < 13 ? "7.4px" : estCellW < 17 ? "8.5px" : "9.5px";
  const printIconSize = Math.max(7.5, Math.min(14, estCellW - 2)).toFixed(1) + "px";
  const printRowH = Math.max(22, Math.min(46, Math.floor(580 / rowCount))) + "px";

  root.style.setProperty("--print-day-font", printDayFont);
  root.style.setProperty("--print-icon-size", printIconSize);
  root.style.setProperty("--print-row-h", printRowH);

  const guide = document.getElementById("printGuide");
  guide.textContent = `${dayCount}日間・${state.items.length}件（印刷時はA4横に自動フィット）`;
}

// ===== 印刷制御 =====
function enterPrintMode() {
  if (isPrinting) return;
  isPrinting = true;
  renderTable();
}

function exitPrintMode() {
  if (!isPrinting) return;
  isPrinting = false;
  renderTable();
}

function printSchedule() {
  enterPrintMode();
  setTimeout(() => {
    window.print();
  }, 40);
}

window.addEventListener("beforeprint", enterPrintMode);
window.addEventListener("afterprint", exitPrintMode);
if (window.matchMedia) {
  const mql = window.matchMedia("print");
  if (mql.addEventListener) {
    mql.addEventListener("change", (e) => {
      if (e.matches) enterPrintMode();
      else exitPrintMode();
    });
  }
}

// ===== テーブル描画 =====
function renderTable() {
  const table = document.getElementById("scheduleTable");
  const days = getDateRange(state.settings.startDate, state.settings.endDate);
  document.documentElement.style.setProperty("--cal-w", (days.length * state.settings.cellWidth) + "px");
  updatePrintVars(days.length);

  if (days.length === 0) {
    table.innerHTML = "<tr><td style='padding:20px'>開始日は終了日以前に設定してください。</td></tr>";
    return;
  }

  // いずれかの大学で試験日になっている日付の集合
  const examDateSet = new Set();
  days.forEach(d => {
    const dStr = formatDate(d);
    if (state.items.some(item => isItemExamDay(item, dStr))) {
      examDateSet.add(dStr);
    }
  });

  const months = [];
  days.forEach((d, idx) => {
    const ym = `${d.getFullYear()}年${d.getMonth() + 1}月`;
    if (months.length === 0 || months[months.length - 1].label !== ym) {
      months.push({ label: ym, count: 1, startIdx: idx });
    } else {
      months[months.length - 1].count++;
    }
  });

  const dayMeta = days.map((d, idx) => {
    const str = formatDate(d);
    const dow = d.getDay();
    const isHoliday = Boolean(HOLIDAYS[str]);
    const isKyote = state.settings.highlightKyote && Boolean(KYOTE_DAYS[str]);
    const hasExam = examDateSet.has(str);
    const isMonthStart = d.getDate() === 1 && idx > 0;
    const isKyoteStart = isKyote && str === "2027-01-16";
    const isKyoteEnd = isKyote && str === "2027-01-17";

    let cls = "";
    if (dow === 6) cls += " is-sat";
    if (dow === 0 || isHoliday) cls += " is-sun";
    if (isHoliday) cls += " is-holiday";
    if (isKyote) cls += " is-kyote-col";
    if (isKyoteStart) cls += " kyote-left-border";
    if (isKyoteEnd) cls += " kyote-right-border";
    if (isMonthStart) cls += " month-start";

    return {
      date: d,
      str,
      dayNum: d.getDate(),
      dowLabel: DOW_LABELS[dow],
      holidayName: HOLIDAYS[str] || "",
      isKyote,
      hasExam,
      cls
    };
  });

  // colgroup（印刷時は操作列をHTMLごと除外するため列ズレなし）
  let html = "<colgroup>";
  html += `<col class="col-w-school" style="width: var(--left-col1)">`;
  html += `<col class="col-w-subject" style="width: var(--left-col2)">`;
  html += `<col class="col-w-kyote" style="width: var(--left-col3)">`;
  if (!isPrinting) {
    html += `<col class="col-w-actions no-print" style="width: var(--actions-w)">`;
  }
  dayMeta.forEach(() => {
    html += `<col class="col-w-cal" style="width: var(--cell-w)">`;
  });
  html += "</colgroup>";

  html += "<thead>";
  html += "<tr>";
  html += `<th rowspan="3" class="col-school sticky-1 th-left-head">大学・学部・方式</th>`;
  html += `<th rowspan="3" class="col-subject sticky-2 th-left-head">科目・配点</th>`;
  html += `<th rowspan="3" class="col-kyote sticky-3 th-left-head">共テ</th>`;
  if (!isPrinting) {
    html += `<th rowspan="3" class="col-actions no-print th-left-head">操作</th>`;
  }
  months.forEach(m => {
    html += `<th colspan="${m.count}" class="th-month">${escapeHtml(m.label)}</th>`;
  });
  html += "</tr>";

  html += "<tr>";
  dayMeta.forEach(dm => {
    const title = [dm.str, dm.holidayName, dm.isKyote ? "大学入学共通テスト" : "", dm.hasExam ? "試験日" : ""].filter(Boolean).join(" / ");
    const kyoteTag = dm.isKyote ? `<span class="kyote-banner">共テ</span>` : "";
    const examCls = dm.hasExam ? " has-exam" : "";
    html += `<th class="th-day ${dm.cls}${examCls}" title="${escapeHtml(title)}">${kyoteTag}${dm.dayNum}</th>`;
  });
  html += "</tr>";

  html += "<tr>";
  dayMeta.forEach(dm => {
    const examCls = dm.hasExam ? " has-exam" : "";
    html += `<th class="th-dow ${dm.cls}${examCls}">${dm.dowLabel}</th>`;
  });
  html += "</tr>";
  html += "</thead>";

  html += "<tbody>";
  const colSpanAll = (isPrinting ? 3 : 4) + dayMeta.length;
  if (state.items.length === 0) {
    html += `<tr><td colspan="${colSpanAll}" style="padding:28px;color:#64748b;text-align:left;padding-left:16px;">受験校がまだ登録されていません。「受験校を追加」から入力してください。</td></tr>`;
  } else {
    state.items.forEach((item, rowIdx) => {
      let rowCls = "";
      if (item.rowStyle === "priority") rowCls = "row-priority";
      if (item.rowStyle === "done") rowCls = "row-done";

      const kyoteMap = {
        none: { text: "なし", cls: "kyote-none" },
        req: { text: "必須", cls: "kyote-req" },
        mix: { text: "併用", cls: "kyote-mix" },
        use: { text: "利用", cls: "kyote-use" }
      };
      const kInfo = kyoteMap[item.kyoteType] || kyoteMap.none;

      html += `<tr class="${rowCls}">`;
      html += `<td class="col-school sticky-1" onclick="openModal('${item.id}')" style="cursor:pointer" title="タップで編集">
        <div class="school-name">${escapeHtml(item.univ)}</div>
        <div class="faculty-name">${escapeHtml(item.faculty)}</div>
        ${item.memo ? `<div class="row-memo">${escapeHtml(item.memo)}</div>` : ""}
      </td>`;

      html += `<td class="col-subject sticky-2" onclick="openModal('${item.id}')" style="cursor:pointer">
        <div class="subject-text">${escapeHtml(item.subjects || "")}</div>
      </td>`;

      html += `<td class="col-kyote sticky-3" onclick="openModal('${item.id}')" style="cursor:pointer">
        <span class="kyote-badge ${kInfo.cls}">${kInfo.text}</span>
        ${item.kyoteNote ? `<div class="kyote-note">${escapeHtml(item.kyoteNote)}</div>` : ""}
      </td>`;

      if (!isPrinting) {
        html += `<td class="col-actions no-print">
          <div class="action-grid">
            <button onclick="openModal('${item.id}')" title="編集">${UI_ICONS.edit}</button>
            <button onclick="duplicateItem('${item.id}')" title="複製">${UI_ICONS.copy}</button>
            <button onclick="moveItem(${rowIdx}, -1)" title="上へ" ${rowIdx === 0 ? "disabled" : ""}>${UI_ICONS.up}</button>
            <button onclick="moveItem(${rowIdx}, 1)" title="下へ" ${rowIdx === state.items.length - 1 ? "disabled" : ""}>${UI_ICONS.down}</button>
          </div>
          <button class="btn-danger-muted btn-row-del" onclick="deleteItem('${item.id}')" title="削除">${UI_ICONS.trash} 削除</button>
        </td>`;
      }

      dayMeta.forEach(dm => {
        const dStr = dm.str;
        const tooltips = [];
        let bandHtml = "";
        const eventsHtml = [];

        const hasAppRange = item.appStart && item.appEnd && item.appStart <= item.appEnd;
        const inAppBand = hasAppRange && dStr >= item.appStart && dStr <= item.appEnd;
        if (inAppBand) {
          let bCls = "app-band";
          if (dStr === item.appStart) bCls += " app-start";
          if (dStr === item.appEnd) bCls += " app-end";
          bandHtml = `<div class="${bCls}"></div>`;
        }

        if (item.appStart && dStr === item.appStart) {
          eventsHtml.push(`<span class="ev-icon">${CAL_ICONS.appStart}</span>`);
          tooltips.push("出願開始");
        }
        if (item.appEnd && dStr === item.appEnd) {
          eventsHtml.push(`<span class="ev-icon">${CAL_ICONS.appEnd}</span>`);
          tooltips.push("出願締切");
        }

        const isExam = isItemExamDay(item, dStr);
        if (isExam) {
          eventsHtml.push(`<span class="ev-icon">${CAL_ICONS.exam}</span>`);
          const isExtraOnly = item.examExtra === dStr && (!item.examStart || dStr !== item.examStart);
          tooltips.push(isExtraOnly ? "試験日(追加/2次)" : "試験日");
        }

        if (item.resultDate && dStr === item.resultDate) {
          eventsHtml.push(`<span class="ev-icon">${CAL_ICONS.result}</span>`);
          tooltips.push("合格発表");
        }

        if (item.proc1 && dStr === item.proc1) {
          eventsHtml.push(`<span class="ev-icon">${CAL_ICONS.proc1}</span>`);
          tooltips.push("手続締切(一次)");
        }

        if (item.proc2 && dStr === item.proc2) {
          eventsHtml.push(`<span class="ev-icon">${CAL_ICONS.proc2}</span>`);
          tooltips.push("手続締切(最終)");
        }

        const examCellCls = isExam ? " is-exam-cell" : "";
        const titleText = tooltips.length > 0 ? `${dStr} ${item.univ}: ${tooltips.join("・")}` : dStr;
        html += `<td class="day-cell ${dm.cls}${examCellCls}" title="${escapeHtml(titleText)}">
          ${bandHtml}
          <div class="cell-events">${eventsHtml.join("")}</div>
        </td>`;
      });

      html += "</tr>";
    });
  }
  html += "</tbody>";
  table.innerHTML = html;
}

function openModal(id = null) {
  const modal = document.getElementById("modalBackdrop");
  const form = document.getElementById("examForm");
  form.reset();

  if (id) {
    const item = state.items.find(x => x.id === id);
    if (!item) return;
    document.getElementById("modalTitle").textContent = "受験校の編集";
    document.getElementById("editId").value = item.id;
    document.getElementById("fUniv").value = item.univ || "";
    document.getElementById("fFaculty").value = item.faculty || "";
    document.getElementById("fKyoteType").value = item.kyoteType || "none";
    document.getElementById("fKyoteNote").value = item.kyoteNote || "";
    document.getElementById("fSubjects").value = item.subjects || "";
    document.getElementById("fAppStart").value = item.appStart || "";
    document.getElementById("fAppEnd").value = item.appEnd || "";
    document.getElementById("fExamStart").value = item.examStart || "";
    document.getElementById("fExamEnd").value = item.examEnd || "";
    document.getElementById("fExamExtra").value = item.examExtra || "";
    document.getElementById("fResultDate").value = item.resultDate || "";
    document.getElementById("fProc1").value = item.proc1 || "";
    document.getElementById("fProc2").value = item.proc2 || "";
    document.getElementById("fRowStyle").value = item.rowStyle || "normal";
    document.getElementById("fMemo").value = item.memo || "";
  } else {
    document.getElementById("modalTitle").textContent = "受験校の追加";
    document.getElementById("editId").value = "";
  }

  modal.classList.add("open");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
}

function saveItem(e) {
  e.preventDefault();
  const editId = document.getElementById("editId").value;
  const data = {
    id: editId || "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    univ: document.getElementById("fUniv").value.trim(),
    faculty: document.getElementById("fFaculty").value.trim(),
    kyoteType: document.getElementById("fKyoteType").value,
    kyoteNote: document.getElementById("fKyoteNote").value.trim(),
    subjects: document.getElementById("fSubjects").value.trim(),
    appStart: document.getElementById("fAppStart").value,
    appEnd: document.getElementById("fAppEnd").value,
    examStart: document.getElementById("fExamStart").value,
    examEnd: document.getElementById("fExamEnd").value,
    examExtra: document.getElementById("fExamExtra").value,
    resultDate: document.getElementById("fResultDate").value,
    proc1: document.getElementById("fProc1").value,
    proc2: document.getElementById("fProc2").value,
    rowStyle: document.getElementById("fRowStyle").value,
    memo: document.getElementById("fMemo").value.trim()
  };

  if (editId) {
    const idx = state.items.findIndex(x => x.id === editId);
    if (idx !== -1) state.items[idx] = data;
  } else {
    state.items.push(data);
  }

  saveState();
  renderTable();
  closeModal();
}

function duplicateItem(id) {
  const idx = state.items.findIndex(x => x.id === id);
  if (idx === -1) return;
  const copy = JSON.parse(JSON.stringify(state.items[idx]));
  copy.id = "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
  copy.faculty = copy.faculty + " (コピー)";
  state.items.splice(idx + 1, 0, copy);
  saveState();
  renderTable();
}

function deleteItem(id) {
  const item = state.items.find(x => x.id === id);
  if (!item) return;
  if (!confirm(`「${item.univ} ${item.faculty}」を削除しますか？`)) return;
  state.items = state.items.filter(x => x.id !== id);
  saveState();
  renderTable();
}

function moveItem(index, dir) {
  const target = index + dir;
  if (target < 0 || target >= state.items.length) return;
  const tmp = state.items[index];
  state.items[index] = state.items[target];
  state.items[target] = tmp;
  saveState();
  renderTable();
}

function sortByExamDate() {
  state.items.sort((a, b) => {
    const da = a.examStart || a.resultDate || a.appEnd || "9999-99-99";
    const db = b.examStart || b.resultDate || b.appEnd || "9999-99-99";
    return da.localeCompare(db);
  });
  saveState();
  renderTable();
}

function resetSample() {
  if (!confirm("現在のデータを初期サンプルデータに戻しますか？")) return;
  state.items = JSON.parse(JSON.stringify(SAMPLE_DATA));
  saveState();
  renderTable();
}

function clearAll() {
  if (!confirm("登録されている受験校をすべて削除しますか？")) return;
  state.items = [];
  saveState();
  renderTable();
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `exam_schedule_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed || !Array.isArray(parsed.items)) {
        alert("形式が正しくありません。");
        return;
      }
      state.items = parsed.items;
      if (parsed.settings) state.settings = { ...state.settings, ...parsed.settings };
      saveState();
      applySettingsToUI();
      renderTable();
    } catch (err) {
      alert("JSONファイルの読み込みに失敗しました。");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.getElementById("modalBackdrop").addEventListener("click", (e) => {
  if (e.target.id === "modalBackdrop") closeModal();
});

document.getElementById("legAppStart").innerHTML = CAL_ICONS.appStart;
document.getElementById("legAppEnd").innerHTML = CAL_ICONS.appEnd;
document.getElementById("legExam").innerHTML = CAL_ICONS.exam;
document.getElementById("legResult").innerHTML = CAL_ICONS.result;
document.getElementById("legProc1").innerHTML = CAL_ICONS.proc1;
document.getElementById("legProc2").innerHTML = CAL_ICONS.proc2;

loadState();
applySettingsToUI();
renderTable();
