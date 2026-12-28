/* لوحة التحكم — تعديل الأسعار والخدمات والجنسيات وسعر الصرف
   تُقرأ البيانات من data/prices.json، وتُحفظ في الخادم (Google Apps Script)
   عند ضبط meta.apiUrl، فيقرأها الموقع مباشرة. */

const ICON = {
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10" width="15" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/><path d="M12 14v2.5"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  exit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8"/><path d="M18 12H10m8 0-3-3m3 3-3 3"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8h.01"/></svg>'
};

const app = document.getElementById("app");
const toastEl = document.getElementById("toast");

let LOCAL = null;
let DATA = null;
let D = null;
let API = "";
let PASSWORD = sessionStorage.getItem("panel_pw") || "";
let AUTH = false;
let DIRTY = false;
let SAVING = false;

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (v) => {
  const t = String(v == null ? "" : v).replace(/[^\d.]/g, "");
  if (t === "") return null;
  const n = Number(t);
  return isNaN(n) ? null : n;
};
const uid = (p) => p + "-" + Math.random().toString(36).slice(2, 8);
const clone = (o) => JSON.parse(JSON.stringify(o));
const fmtDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return "—";
  return d.toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" });
};
const curLabel = (code) => ((DATA.meta.currencies || {})[code] || {}).label || code;
const FX_NAMES = { USD: "الدولار", SAR: "الريال", EGP: "الجنيه المصري", SDG: "الجنيه السوداني" };
const fxName = (code) => FX_NAMES[code] || curLabel(code);

function setPath(obj, path, val) {
  const parts = path.split(".");
  let o = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    if (o[k] == null) o[k] = {};
    o = o[k];
  }
  o[parts[parts.length - 1]] = val;
}
function getPath(obj, path) {
  return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

function jsonp(url, params, timeout) {
  return new Promise(function (resolve, reject) {
    const name = "cb_" + Math.random().toString(36).slice(2);
    const q = new URLSearchParams(Object.assign({}, params, { callback: name }));
    const script = document.createElement("script");
    let settled = false;
    const timer = setTimeout(function () { finish(); reject(new Error("timeout")); }, timeout || 9000);
    function finish() {
      settled = true;
      clearTimeout(timer);
      delete window[name];
      if (script.parentNode) script.parentNode.removeChild(script);
    }
    window[name] = function (data) { finish(); resolve(data); };
    script.onerror = function () { if (!settled) { finish(); reject(new Error("network")); } };
    script.src = url + (url.indexOf("?") === -1 ? "?" : "&") + q.toString();
    document.head.appendChild(script);
  });
}

function merge(remote) {
  const out = Object.assign({}, remote);
  out.meta = Object.assign({}, LOCAL.meta, remote.meta || {});
  if (!out.meta.apiUrl) out.meta.apiUrl = API;
  if (!Array.isArray(out.services)) out.services = [];
  return out;
}

function toast(msg, isErr) {
  toastEl.textContent = msg;
  toastEl.className = "toast" + (isErr ? " err" : "");
  toastEl.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toastEl.hidden = true; }, 4200);
}

/* ---------- views ---------- */
function viewLogin() {
  return (
    '<div class="login-wrap"><div class="login-card">' +
      '<div class="lock-mark">' + ICON.lock + "</div>" +
      "<h1>لوحة التحكم</h1>" +
      "<p>أدخل كلمة المرور لتعديل الأسعار والخدمات.</p>" +
      '<div class="field"><input type="password" id="pw" placeholder="كلمة المرور" autocomplete="current-password"></div>' +
      '<button class="btn primary" id="loginBtn">دخول</button>' +
      '<div class="login-err" id="loginErr">كلمة المرور غير صحيحة.</div>' +
      '<div class="foot" style="margin-top:18px"><a href="index.html">عرض الموقع</a></div>' +
    "</div></div>"
  );
}

function inputRow(label, path, value, type, placeholder) {
  return (
    '<div class="pfield"><label>' + esc(label) + "</label>" +
      '<input type="' + (type === "num" ? "number" : "text") + '"' +
        (type === "num" ? ' inputmode="decimal" step="any" min="0"' : "") +
        ' data-path="' + esc(path) + '"' + (type === "num" ? ' data-type="num"' : "") +
        ' value="' + (value == null ? "" : esc(value)) + '"' +
        (placeholder ? ' placeholder="' + esc(placeholder) + '"' : "") + ">" +
    "</div>"
  );
}

function serviceBlock(s, i) {
  const p = "services." + i;
  const anchor = ' id="svc-' + i + '"';
  const hasNat = Array.isArray(s.nationalities);
  const rows = hasNat
    ? s.nationalities
        .map((n, j) => {
          const np = p + ".nationalities." + j;
          if (n.routes) {
            const routes = n.routes
              .map(
                (r, k) =>
                  '<div class="edit-row sub">' +
                    '<input type="text" data-path="' + np + ".routes." + k + '.name" value="' + esc(r.name) + '" placeholder="اسم الطريق">' +
                    '<input type="number" inputmode="decimal" step="any" min="0" data-type="num" data-path="' + np + ".routes." + k + '.price" value="' + (r.price == null ? "" : esc(r.price)) + '" placeholder="السعر">' +
                    '<button class="row-del" data-del-route="' + i + ":" + j + ":" + k + '" aria-label="حذف">' + ICON.trash + "</button>" +
                  "</div>"
              )
              .join("");
            return (
              '<div class="nat-block">' +
                '<div class="edit-row head"><span class="nat-name">' + esc(n.name) + '</span><span class="nat-tag">حسب الطريق</span></div>' +
                routes +
                '<button class="mini-add" data-add-route="' + i + ":" + j + '">' + ICON.plus + " إضافة طريق</button>" +
              "</div>"
            );
          }
          return (
            '<div class="edit-row">' +
              '<input type="text" data-path="' + np + '.name" value="' + esc(n.name) + '" placeholder="اسم الجنسية">' +
              '<input type="number" inputmode="decimal" step="any" min="0" data-type="num" data-path="' + np + '.price" value="' + (n.price == null ? "" : esc(n.price)) + '" placeholder="السعر">' +
              '<button class="row-del" data-del-nat="' + i + ":" + j + '" aria-label="حذف">' + ICON.trash + "</button>" +
            "</div>"
          );
        })
        .join("")
    : "";

  return (
    '<div class="sec-block"' + anchor + '>' +
      '<div class="sb-head"><h2>خدمة ' + (i + 1) + '</h2><span>' + esc(curLabel(s.currency)) + "</span></div>" +
      inputRow("اسم الخدمة", p + ".title", s.title, "text", "مثال: الموافقة الأمنية") +
      inputRow("الوصف", p + ".subtitle", s.subtitle, "text", "مثال: دخول مصر") +
      inputRow("سطر توضيحي", p + ".note", s.note, "text", "مثال: حسب الجنسية") +
      (hasNat
        ? '<div class="prow"><span class="pname">السعر</span><span class="pcur" style="min-width:auto">يُحدد لكل جنسية</span></div>'
        : '<div class="prow"><span class="pname">السعر</span>' +
            '<input type="number" inputmode="decimal" step="any" min="0" data-type="num" data-path="' + p + '.price" value="' + (s.price == null ? "" : esc(s.price)) + '">' +
            '<select class="cur-sel" data-path="' + p + '.currency">' +
              ["USD", "SAR", "EGP", "SDG"].map((c) => '<option value="' + c + '"' + (s.currency === c ? " selected" : "") + ">" + esc(curLabel(c)) + "</option>").join("") +
            "</select></div>") +
      (hasNat
        ? '<div class="sb-sub">الجنسيات والأسعار</div>' + rows +
          '<button class="mini-add" data-add-nat="' + i + '">' + ICON.plus + " إضافة جنسية</button>"
        : "") +
      '<div class="row-actions"><button class="row-danger" data-del-svc="' + i + '">' + ICON.trash + " حذف الخدمة</button></div>" +
    "</div>"
  );
}


function payBlock(m, i) {
  const lines = m.lines || [];
  const rows = lines.map((l, j) => (
    '<div class="edit-row line">' +
      '<input type="text" data-path="payments.' + i + '.lines.' + j + '.label" value="' + esc(l.label || "") + '" placeholder="البيان">' +
      '<input type="text" data-path="payments.' + i + '.lines.' + j + '.value" value="' + esc(l.value || "") + '" placeholder="القيمة" dir="ltr">' +
      '<button class="row-del" data-del-line="' + i + ":" + j + '" aria-label="حذف">' + ICON.trash + "</button>" +
    "</div>"
  )).join("");
  return (
    '<div class="pay-block">' +
      '<div class="sb-head"><h3>' + esc(m.title || "طريقة دفع") + "</h3><span>" + esc(m.subtitle || "") + "</span></div>" +
      inputRow("الاسم الظاهر", "payments." + i + ".title", m.title, "text", "مثال: حساب مصري") +
      inputRow("سطر توضيحي", "payments." + i + ".subtitle", m.subtitle, "text", "مثال: تحويل بنكي") +
      (lines.length ? rows : '<div class="empty-note">لم يُضف بعد</div>') +
      '<button class="mini-add" data-add-line="' + i + '">' + ICON.plus + " إضافة سطر</button>" +
    "</div>"
  );
}

function viewEditor() {
  const fx = D.meta.fx || {};
  const fxCell = (base, quote) => {
    const v = (fx[base] || {})[quote];
    return (
      '<div class="fx-cell"><label>سعر ' + esc(fxName(base)) + " مقابل " + esc(fxName(quote)) + "</label>" +
        '<input type="number" inputmode="decimal" step="any" min="0" data-type="num" data-path="meta.fx.' + base + "." + quote + '" value="' + (v == null ? "" : esc(v)) + '"></div>'
    );
  };

  return (
    '<header class="top">' +
      '<div class="brand"><img class="brand-mark" src="https://tournament-organizer-app.github.io/safegate/icon.png" alt="Safe Gate" width="42" height="42"><div class="brand-text"><strong>لوحة التحكم</strong><small>' + esc(D.meta.businessName) + "</small></div></div>" +
      '<div class="top-actions">' +
        '<a class="icon-btn" href="index.html" aria-label="عرض الموقع">' + ICON.eye + "</a>" +
        '<button class="icon-btn" data-logout aria-label="خروج">' + ICON.exit + "</button>" +
      "</div>" +
    "</header>" +
    (API ? "" : '<div class="banner">' + ICON.info + "<span>اللوحة غير مربوطة بالخادم بعد، فالحفظ غير مفعّل. بعد نشر سكربت الخادم يُوضع رابطه في ملف الأسعار.</span></div>") +
    '<nav class="pn-nav">' +
      D.services.map((s, i) => '<button class="pn-chip" data-jump="svc-' + i + '">' + esc(s.title || "خدمة " + (i + 1)) + "</button>").join("") +
      '<button class="pn-chip" data-jump="svc-fx">سعر الصرف</button>' +
      '<button class="pn-chip" data-jump="svc-wa">واتساب</button>' +
      '<button class="pn-chip" data-jump="svc-pay">طرق الدفع</button>' +
    "</nav>" +
    D.services.map(serviceBlock).join("") +
    '<button class="add-service" data-add-svc>' + ICON.plus + " إضافة خدمة</button>" +
    '<div class="sec-block" id="svc-fx">' +
      '<div class="sb-head"><h2>سعر الصرف</h2><span>اختياري</span></div>' +
      '<p class="sb-hint">اتركه فارغًا لإخفاء التحويل في الموقع.</p>' +
      '<div class="fx-grid">' + fxCell("USD", "EGP") + fxCell("USD", "SDG") + fxCell("SAR", "EGP") + fxCell("SAR", "SDG") + "</div>" +
    "</div>" +
    '<div class="sec-block" id="svc-wa">' +
      '<div class="sb-head"><h2>واتساب</h2><span>التواصل</span></div>' +
      '<p class="sb-hint">اتركه فارغًا فلا يظهر زر واتساب في الموقع.</p>' +
      inputRow("رقم واتساب", "meta.whatsapp", D.meta.whatsapp, "text", "مثال: 201123267398") +
    "</div>" +
    '<div class="sec-block" id="svc-pay">' +
      '<div class="sb-head"><h2>طرق الدفع</h2><span>' + D.payments.length + " طرق</span></div>" +
      '<p class="sb-hint">كل سطر يظهر للعميل في صفحة الدفع. اتركه فارغًا فلا يظهر.</p>' +
      D.payments.map(payBlock).join("") +
    "</div>" +
    '<div class="dock panel-dock"><div class="dock-inner' + (DIRTY ? " dirty" : "") + '">' +
      '<div class="status">' + (DIRTY ? "<b>تغييرات غير محفوظة</b>" : "آخر تحديث: " + fmtDate(D.meta.updated)) + "</div>" +
      '<button class="btn primary" data-save' + (SAVING ? " disabled" : "") + ">" + (SAVING ? "جارٍ الحفظ…" : "حفظ التغييرات") + "</button>" +
    "</div></div>"
  );
}

function render() {
  if (!AUTH) {
    app.innerHTML = viewLogin();
    const input = document.getElementById("pw");
    const go = () => login();
    document.getElementById("loginBtn").addEventListener("click", go);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
    input.focus();
    return;
  }
  app.innerHTML = viewEditor();
  bind();
}

/* ---------- behaviour ---------- */
async function login() {
  const input = document.getElementById("pw");
  const err = document.getElementById("loginErr");
  const pw = (input.value || "").trim();
  if (!pw) { err.classList.add("on"); err.textContent = "أدخل كلمة المرور."; return; }
  if (!API) { err.classList.add("on"); err.textContent = "اللوحة غير مربوطة بالخادم بعد."; return; }
  try {
    const res = await jsonp(API, { action: "login", password: pw });
    if (res && res.ok) {
      PASSWORD = pw;
      sessionStorage.setItem("panel_pw", pw);
      AUTH = true;
      render();
    } else if (res && res.error === "not_configured") {
      err.classList.add("on");
      err.textContent = "لم تُضبط كلمة المرور في السكربت بعد.";
    } else {
      err.classList.add("on");
      err.textContent = "كلمة المرور غير صحيحة.";
    }
  } catch (e) {
    err.classList.add("on");
    err.textContent = "تعذر الاتصال بالخادم.";
  }
}

function syncFromDom() {
  app.querySelectorAll("[data-path]").forEach((el) => {
    const val = el.dataset.type === "num" ? num(el.value) : el.value;
    setPath(D, el.dataset.path, val);
  });
}

function markDirty() {
  DIRTY = true;
  const status = app.querySelector(".panel-dock .status");
  const inner = app.querySelector(".panel-dock .dock-inner");
  if (status) status.innerHTML = "<b>تغييرات غير محفوظة</b>";
  if (inner) inner.classList.add("dirty");
}

function bind() {
  app.querySelectorAll("[data-path]").forEach((el) => {
    el.addEventListener("input", () => {
      el.classList.add("changed");
      markDirty();
      const m = /^services\.(\d+)\.title$/.exec(el.dataset.path || "");
      if (m) {
        const chip = app.querySelector('[data-jump="svc-' + m[1] + '"]');
        if (chip) chip.textContent = el.value || "خدمة " + (Number(m[1]) + 1);
      }
    });
  });

  const logout = app.querySelector("[data-logout]");
  if (logout) logout.addEventListener("click", () => {
    sessionStorage.removeItem("panel_pw");
    PASSWORD = "";
    AUTH = false;
    DIRTY = false;
    render();
  });

  const addSvc = app.querySelector("[data-add-svc]");
  if (addSvc) addSvc.addEventListener("click", () => {
    syncFromDom();
    D.services.push({ id: uid("svc"), title: "خدمة جديدة", subtitle: "", note: "", icon: "shield", currency: "USD", needsPassport: true, needsTicket: false, price: 0 });
    markDirty();
    render();
  });

  app.querySelectorAll("[data-del-svc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncFromDom();
      const i = Number(btn.dataset.delSvc);
      if (!confirm("حذف الخدمة «" + (D.services[i].title || "") + "» من الموقع؟")) return;
      D.services.splice(i, 1);
      markDirty();
      render();
    });
  });

  app.querySelectorAll("[data-add-nat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncFromDom();
      const i = Number(btn.dataset.addNat);
      D.services[i].nationalities = D.services[i].nationalities || [];
      D.services[i].nationalities.push({ id: uid("nat"), name: "", price: 0 });
      markDirty();
      render();
    });
  });

  app.querySelectorAll("[data-del-nat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncFromDom();
      const parts = btn.dataset.delNat.split(":").map(Number);
      const nat = D.services[parts[0]].nationalities[parts[1]];
      if (!confirm("حذف «" + (nat.name || "الجنسية") + "»؟")) return;
      D.services[parts[0]].nationalities.splice(parts[1], 1);
      markDirty();
      render();
    });
  });

  app.querySelectorAll("[data-add-line]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncFromDom();
      const i = Number(btn.dataset.addLine);
      D.payments[i].lines = D.payments[i].lines || [];
      D.payments[i].lines.push({ label: "", value: "" });
      markDirty();
      render();
    });
  });

  app.querySelectorAll("[data-del-line]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncFromDom();
      const parts = btn.dataset.delLine.split(":").map(Number);
      D.payments[parts[0]].lines.splice(parts[1], 1);
      markDirty();
      render();
    });
  });

  app.querySelectorAll("[data-add-route]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncFromDom();
      const parts = btn.dataset.addRoute.split(":").map(Number);
      const nat = D.services[parts[0]].nationalities[parts[1]];
      nat.routes = nat.routes || [];
      nat.routes.push({ id: uid("rt"), name: "", price: 0 });
      markDirty();
      render();
    });
  });

  app.querySelectorAll("[data-del-route]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncFromDom();
      const parts = btn.dataset.delRoute.split(":").map(Number);
      const nat = D.services[parts[0]].nationalities[parts[1]];
      if (!confirm("حذف الطريق «" + (nat.routes[parts[2]].name || "") + "»؟")) return;
      nat.routes.splice(parts[2], 1);
      markDirty();
      render();
    });
  });

  app.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const el = document.getElementById(btn.dataset.jump);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const saveBtn = app.querySelector("[data-save]");
  if (saveBtn) saveBtn.addEventListener("click", save);
}

function validate(d) {
  for (const s of d.services) {
    if (!String(s.title || "").trim()) return "اكتب اسمًا لكل خدمة.";
    if (s.nationalities) {
      if (!s.nationalities.length) return "أضف جنسية واحدة على الأقل لخدمة «" + s.title + "».";
      for (const n of s.nationalities) {
        if (!String(n.name || "").trim()) return "اكتب اسم كل جنسية.";
        if (n.routes && !n.routes.length) return "أضف طريقًا واحدًا على الأقل للجنسية «" + n.name + "».";
        if (n.routes) {
          for (const r of n.routes) if (!String(r.name || "").trim()) return "اكتب اسم كل طريق.";
        } else if (typeof n.price !== "number") {
          return "اكتب سعر جنسية «" + n.name + "».";
        }
      }
    } else if (typeof s.price !== "number") {
      return "اكتب سعر خدمة «" + s.title + "».";
    }
  }
  return null;
}

async function save() {
  if (!API) { toast("الحفظ يحتاج ربط الخادم — انظر دليل التشغيل.", true); return; }
  if (SAVING) return;
  syncFromDom();
  const problem = validate(D);
  if (problem) { toast(problem, true); return; }

  const data = clone(D);
  data.meta.updated = new Date().toISOString();
  data.meta.apiUrl = API;
  SAVING = true;
  render();
  try {
    await fetch(API, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ password: PASSWORD, data: data })
    });
    const check = await jsonp(API, { action: "prices", t: Date.now() });
    const savedAt = check && check.ok && check.data && check.data.meta && check.data.meta.updated;
    if (savedAt === data.meta.updated) {
      DATA = merge(check.data);
      D = clone(DATA);
      DIRTY = false;
      SAVING = false;
      toast("تم حفظ التغييرات");
      render();
    } else {
      SAVING = false;
      toast("لم يتم الحفظ — تحقق من كلمة المرور", true);
      render();
    }
  } catch (e) {
    SAVING = false;
    toast("تعذر الاتصال بالخادم", true);
    render();
  }
}

/* ---------- boot ---------- */
(async function boot() {
  try {
    LOCAL = await fetch("data/prices.json", { cache: "no-store" }).then((r) => r.json());
  } catch (e) {
    app.innerHTML = '<div class="loading">تعذر تحميل بيانات الأسعار.</div>';
    return;
  }
  API = (LOCAL.meta && LOCAL.meta.apiUrl) || "";
  DATA = LOCAL;
  if (API) {
    try {
      const res = await jsonp(API, { action: "prices" });
      if (res && res.ok && res.data && res.data.services) DATA = merge(res.data);
    } catch (e) {}
  }
  D = clone(DATA);
  if (PASSWORD && API) {
    try {
      const res = await jsonp(API, { action: "login", password: PASSWORD });
      if (res && res.ok) { AUTH = true; render(); return; }
    } catch (e) {}
  }
  AUTH = false;
  render();
})();
