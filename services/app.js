/* موقع العملاء — الموافقة الأمنية والعمرة
   البيانات كلها من data/prices.json (ملف واحد يُعدَّل يدويًا). */

const ICON = {
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.25 8.24a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.19-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24Zm-2.6 4.03c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.26s.98 2.62 1.11 2.8c.14.18 1.9 3.03 4.62 4.13 2.26.91 2.72.73 3.21.68.49-.04 1.58-.64 1.8-1.27.22-.62.22-1.16.16-1.27-.07-.11-.25-.18-.53-.32-.28-.14-1.58-.78-1.83-.87-.24-.09-.42-.13-.6.14-.18.27-.69.87-.85 1.05-.16.18-.31.2-.59.07-.28-.14-1.17-.43-2.23-1.38-.83-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.18-.27.28-.45.09-.18.04-.34-.02-.48-.07-.14-.6-1.44-.82-1.97-.21-.5-.42-.5-.6-.51h-.42Z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 5.7v5.5c0 4.3 2.9 7.6 7 9.8 4.1-2.2 7-5.5 7-9.8V5.7L12 3Z"/><path d="m9 11.7 2.1 2.1L15 9.9"/></svg>',
  mosque: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20v-6.5M19 20v-6.5"/><path d="M8 20v-4.2a4 4 0 0 1 8 0V20"/><path d="M12 6.2c1.5 1 2.4 2 2.4 3.1 0 .9-.9 1.5-2.4 1.5s-2.4-.6-2.4-1.5c0-1.1.9-2.1 2.4-3.1Z"/><path d="M4 20h16"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10 12 4l9 6"/><path d="M5 10v8m4-8v8m6-8v8m4-8v8M3 21h18"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 14.5h.01"/></svg>',
  coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 10.2h4a1.8 1.8 0 0 1 0 3.6h-4"/></svg>',
  plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15.5 3.5 8.2l1.4-1.4 7.4 2.1 4.1-4.1a1.6 1.6 0 0 1 2.3 2.3l-4.1 4.1 2.1 7.4-1.4 1.4L13 12.6 8 15l-.8 3.2-1.6-1.6.9-2.9-2.9.9"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8h.01"/></svg>'
};

let DATA = null;
const state = {
  service: null,
  nat: null,
  route: null,
  method: null,
  files: { proof: null, passport: null, ticket: null },
  fields: { name: "", phone: "", notes: "" },
  orderNo: null,
  preview: false,
  error: ""
};

const app = document.getElementById("app");

/* ---------- helpers ---------- */
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtNum = (n) => Number(n).toLocaleString("en-US");
const svc = (id) => DATA.services.find((s) => s.id === id) || null;
const cur = (code) => (DATA.meta.currencies && DATA.meta.currencies[code]) || { label: code };
const hasWA = () => !!String(DATA.meta.whatsapp || "").trim();
const waLink = (text) => hasWA() ? "https://wa.me/" + String(DATA.meta.whatsapp).trim() + (text ? "?text=" + encodeURIComponent(text) : "") : "#";

function natEntry() {
  const s = svc(state.service);
  if (!s || !s.nationalities) return null;
  return s.nationalities.find((n) => n.id === state.nat) || null;
}
function routeEntry() {
  const n = natEntry();
  if (!n || !n.routes) return null;
  return n.routes.find((r) => r.id === state.route) || null;
}
function currentPrice() {
  const s = svc(state.service);
  if (!s) return null;
  if (s.nationalities) {
    const n = natEntry();
    if (!n) return null;
    if (n.routes) {
      const r = routeEntry();
      return r ? { amount: r.price, currency: s.currency } : null;
    }
    return { amount: n.price, currency: s.currency };
  }
  return { amount: s.price, currency: s.currency };
}
function priceHTML(amount, code) {
  return fmtNum(amount) + " <small>" + esc(cur(code).label) + "</small>";
}
function fxLine(amount, code) {
  const fx = (DATA.meta.fx && DATA.meta.fx[code]) || {};
  const parts = [];
  ["EGP", "SDG"].forEach((c) => {
    const rate = fx[c];
    if (rate) parts.push(fmtNum(Math.round(amount * rate)) + " " + cur(c).label);
  });
  return parts.length ? "≈ " + parts.join(" · ") : "";
}
function titleOf() {
  const s = svc(state.service);
  if (!s) return "";
  const n = natEntry();
  if (!n) return s.title;
  const r = routeEntry();
  return s.title + " · " + n.name + (r ? " · " + r.name : "");
}

function stepper(active) {
  const items = [
    { n: 1, t: "الخدمة" },
    { n: 2, t: "الطلب" },
    { n: 3, t: "الدفع" }
  ];
  return (
    '<div class="stepper">' +
    items
      .map((it, i) => {
        const cls = it.n === active ? "step on" : it.n < active ? "step done" : "step";
        const mark = it.n < active ? ICON.check : it.n;
        return (
          '<div class="' + cls + '"><span class="n">' + mark + "</span><span>" + it.t + "</span></div>" +
          (i < items.length - 1 ? '<div class="step-line"></div>' : "")
        );
      })
      .join("") +
    "</div>"
  );
}

/* ---------- screens ---------- */
function serviceMin(s) {
  if (!s.nationalities) return s.price;
  const vals = [];
  s.nationalities.forEach((n) => {
    if (n.routes) n.routes.forEach((r) => { if (typeof r.price === "number") vals.push(r.price); });
    else if (typeof n.price === "number") vals.push(n.price);
  });
  return vals.length ? Math.min.apply(null, vals) : null;
}
function serviceHref(s) {
  return s.nationalities && s.nationalities.length ? "#/nat?service=" + encodeURIComponent(s.id) : "#/order?service=" + encodeURIComponent(s.id);
}
function serviceCard(s) {
  const min = serviceMin(s);
  const icon = s.icon === "mosque" ? ICON.mosque : ICON.shield;
  const sub = [s.subtitle, s.note].filter(Boolean).join(" · ");
  return (
    '<a class="svc" href="' + serviceHref(s) + '">' +
      '<span class="svc-icon">' + icon + "</span>" +
      '<span class="svc-body"><h3>' + esc(s.title) + "</h3><p>" + esc(sub) + "</p></span>" +
      '<span class="svc-price">' + (s.nationalities ? "<small>يبدأ من</small>" : "") +
        "<strong>" + (min == null ? "—" : fmtNum(min)) + '</strong><span>' + esc(cur(s.currency).label) + "</span></span>" +
    "</a>"
  );
}

function viewHome() {
  const services = DATA.services.filter((s) => s.title);
  const start = services[0] ? serviceHref(services[0]) : "#/";
  return (
    '<header class="top">' +
      '<div class="brand"><img class="brand-mark" src="https://tournament-organizer-app.github.io/safegate/icon.png" alt="Safe Gate" width="42" height="42"><div class="brand-text"><strong>' + esc(DATA.meta.businessName) + "</strong><small>" + esc(DATA.meta.tagline) + "</small></div></div>" +
      (hasWA() ? '<a class="icon-btn" href="' + waLink() + '" target="_blank" rel="noopener" aria-label="تواصل">' + ICON.whatsapp + "</a>" : "") +
    "</header>" +
    '<div class="home-grid"><div class="home-col">' +
    '<section class="hero">' +
      '<span class="badge"><span class="dot"></span>الطلب إلكترونيًا بالكامل</span>' +
      "<h1>الموافقة الأمنية<br>وتأشيرة العمرة<br><em>بخطوات واضحة</em></h1>" +
      "<p>اختر الخدمة والجنسية، اطّلع على السعر، ثم أكمل الطلب وارفع إثبات الدفع داخل الموقع.</p>" +
      '<div class="hero-cta"><a class="btn primary" href="' + start + '">ابدأ الطلب</a>' + (hasWA() ? '<a class="btn ghost" href="' + waLink() + '" target="_blank" rel="noopener">استفسار</a>' : "") + "</div>" +
    "</section>" +
    "</div><div class=\"home-col\">" +
    '<div class="sec-title"><h2>الخدمات</h2><span>السعر يظهر بعد الاختيار</span></div>' +
    services.map(serviceCard).join("") +
    '<div class="strip">' +
      "<div>" + ICON.file + "<span>إثبات الدفع يُرفع داخل الموقع</span></div>" +
      (hasWA() ? "<div>" + ICON.whatsapp + "<span>متابعة الطلب عبر واتساب</span></div>" : "") +
    "</div></div></div>" +
    '<div class="foot">الأسعار قابلة للتحديث · ' + esc(DATA.meta.businessName) + "</div>"
  );
}

function viewNationality() {
  const s = svc(state.service) || svc("approval");
  const nat = natEntry();
  const cards = s.nationalities
    .filter((n) => n.routes ? n.routes.length : typeof n.price === "number")
    .map((n) => {
      const sel = n.id === state.nat;
      let p;
      if (n.routes) {
        const r = sel ? routeEntry() : null;
        const rp = n.routes.map((x) => x.price).filter((v) => typeof v === "number");
        p = r ? priceHTML(r.price, s.currency) : rp.length ? "من " + priceHTML(Math.min.apply(null, rp), s.currency) : "—";
      } else {
        p = priceHTML(n.price, s.currency);
      }
      return (
        '<button class="nat' + (sel ? " sel" : "") + '" data-nat="' + esc(n.id) + '">' +

          "<b>" + esc(n.name) + '</b><span class="p">' + p + "</span>" +
        "</button>"
      );
    })
    .join("");

  const routesPanel =
    nat && nat.routes
      ? '<div class="panel"><h4>' + esc(nat.routesTitle || "طريق الدخول") + '</h4><div class="routes">' +
        nat.routes
          .map(
            (r) =>
              '<button class="route' + (r.id === state.route ? " sel" : "") + '" data-route="' + esc(r.id) + '">' +
                '<span class="rname">' + (r.id === "air" ? ICON.plane : ICON.pin) + esc(r.name) + "</span>" +
                '<span class="rp">' + priceHTML(r.price, s.currency) + "</span>" +
              "</button>"
          )
          .join("") +
        "</div></div>"
      : "";

  const p = currentPrice();
  return (
    '<div class="bar"><a class="back" href="#/">' + ICON.back + "</a><h2>" + esc(s.title) + '</h2><span class="muted">' + esc(s.subtitle) + "</span></div>" +
    stepper(1) +
    '<p class="lead">اختر الجنسية لعرض السعر.</p>' +
    '<div class="nat-grid">' + cards + "</div>" +
    routesPanel +
    dock(p, p ? "متابعة" : nat && nat.routes ? "اختر طريق الدخول" : "اختر الجنسية", p ? "#/order" : "")
  );
}

function summaryBlock() {
  const s = svc(state.service);
  const p = currentPrice();
  const n = natEntry();
  const r = routeEntry();
  return (
    '<div class="summary">' +
      '<div class="srow"><span>الخدمة</span><b>' + esc(s.title) + (s.subtitle ? " · " + esc(s.subtitle) : "") + "</b></div>" +
      (n ? '<div class="srow"><span>الجنسية</span><b>' + esc(n.name) + "</b></div>" : "") +
      (!n && s.nationality ? '<div class="srow"><span>الجنسية</span><b>' + esc(s.nationality) + "</b></div>" : "") +
      (r ? '<div class="srow"><span>طريق الدخول</span><b>' + esc(r.name) + "</b></div>" : "") +
      '<div class="total"><span>الإجمالي</span><strong>' + priceHTML(p.amount, p.currency) + "</strong></div>" +
      (fxLine(p.amount, p.currency) ? '<div class="fx">' + esc(fxLine(p.amount, p.currency)) + "</div>" : "") +
    "</div>"
  );
}

function dropZone(slot, title, hint, required) {
  const f = state.files[slot];
  const req = required === false ? '<span class="opt">اختياري</span>' : '<span class="req">*</span>';
  return (
    '<div class="field"><label>' + esc(title) + req + "</label>" +
      '<div class="drop' + (f ? " filled" : "") + '" data-drop="' + slot + '">' +
        '<span class="di' + (f ? " done" : "") + '">' + (f ? ICON.check : ICON.upload) + "</span>" +
        '<span class="dt"><b data-fname>' + (f ? esc(f.name) : "اختر ملفًا") + "</b><small>" + (f ? fmtNum(Math.max(1, Math.round(f.size / 1024))) + " ك.ب" : esc(hint)) + "</small></span>" +
        '<span class="okmark">' + ICON.check + "</span>" +
        '<input type="file" accept="image/*,application/pdf" data-input="' + slot + '">' +
      "</div>" +
      '<div class="err-msg" data-err="' + slot + '">هذا الحقل مطلوب.</div>' +
    "</div>"
  );
}

function viewOrder() {
  const s = svc(state.service);
  return (
    '<div class="bar"><a class="back" href="' + (s.nationalities ? "#/nat?service=" + encodeURIComponent(s.id) : "#/") + '">' + ICON.back + "</a><h2>بيانات الطلب</h2><span class=\"muted\">" + esc(s.title) + "</span></div>" +
    stepper(2) +
    summaryBlock() +
    '<div class="field" data-f="name"><label>الاسم الكامل<span class="req">*</span></label>' +
      '<input type="text" data-field="name" value="' + esc(state.fields.name) + '" placeholder="الاسم كما في جواز السفر" autocomplete="name">' +
      '<div class="err-msg">اكتب الاسم الكامل.</div></div>' +
    '<div class="field" data-f="phone"><label>رقم الجوال<span class="req">*</span></label>' +
      '<input type="tel" data-field="phone" value="' + esc(state.fields.phone) + '" placeholder="مع رمز الدولة" autocomplete="tel" inputmode="tel" dir="ltr" style="text-align:right">' +
      '<div class="err-msg">اكتب رقم جوال صحيح.</div></div>' +
    '<div class="field"><label>ملاحظات</label>' +
      '<textarea data-field="notes" placeholder="أي تفاصيل تريد إضافتها">' + esc(state.fields.notes) + "</textarea></div>" +
    (s.needsPassport ? dropZone("passport", "صورة الجواز", "صورة أو PDF", true) : "") +
    (s.needsTicket ? dropZone("ticket", "صورة تذكرة السفر", "صورة أو PDF", false) : "") +
    dock(currentPrice(), "متابعة إلى الدفع", "#/payment")
  );
}

function viewPayment() {
  const p = currentPrice();
  const methods = DATA.payments
    .map((m) => {
      const sel = m.id === state.method;
      const icon = m.id === "binance" ? ICON.coin : m.id === "sd" ? ICON.bank : ICON.wallet;
      const lines = (m.lines || []).filter((l) => l && String(l.value || "").trim());
      const empty = lines.length === 0;
      return (
        '<div class="pay' + (sel ? " sel" : "") + '" data-pay="' + esc(m.id) + '">' +
          '<span class="pi">' + icon + "</span>" +
          '<span class="pb"><b>' + esc(m.title) + "</b><small>" + esc(m.subtitle) + "</small></span>" +
          (empty ? '<span class="tag">لم يُضف بعد</span>' : "") +
          '<span class="radio"></span>' +
        "</div>" +
        (sel
          ? '<div class="pay-details">' +
            (empty
              ? '<span class="empty">لم تُضَف بيانات هذا الحساب بعد.</span>'
              : lines.map((l) => '<div class="pline"><span>' + esc(l.label || "") + '</span><b dir="ltr">' + esc(l.value) + "</b></div>").join("")) +
            "</div>"
          : "")
      );
    })
    .join("");

  return (
    '<div class="bar"><a class="back" href="#/order">' + ICON.back + "</a><h2>الدفع</h2><span class=\"muted\">" + esc(titleOf()) + "</span></div>" +
    stepper(3) +
    '<div class="summary"><div class="total" style="margin:0;padding:0;border:0"><span>المبلغ المطلوب</span><strong>' + priceHTML(p.amount, p.currency) + "</strong></div>" +
      (fxLine(p.amount, p.currency) ? '<div class="fx">' + esc(fxLine(p.amount, p.currency)) + "</div>" : "") +
    "</div>" +
    '<div class="sec-title"><h2>طريقة الدفع</h2></div>' +
    methods +
    dropZone("proof", "إثبات التحويل البنكي", "صورة أو PDF", true) +
    '<div class="notice">' + ICON.info + "<span>تُراجع الطلبات وبيانات الدفع قبل التنفيذ، ويتم التواصل معك عبر واتساب لتأكيد الطلب.</span></div>" +
    dock(p, "تأكيد الطلب", "#/confirm")
  );
}

function viewDone() {
  const p = currentPrice();
  return (
    '<div class="done-wrap">' +
      '<div class="done-mark">' + ICON.check + "</div>" +
      "<h1>تم استلام طلبك</h1>" +
      "<p>سنتواصل معك عبر واتساب لتأكيد الطلب واستكمال الإجراء.</p>" +
      '<div class="order-no">' + esc(state.orderNo || "") + "</div>" +
      (state.preview
        ? '<div class="notice" style="text-align:right">' + ICON.info + "<span>هذه نسخة معاينة: لم يُرسَل الطلب إلى الجهة المستلمة بعد.</span></div>"
        : "") +
      (hasWA() ? '<div style="margin-top:22px"><a class="btn primary" style="width:100%" href="' + waLink("طلب رقم " + (state.orderNo || "")) + '" target="_blank" rel="noopener">' + ICON.whatsapp + " متابعة عبر واتساب</a></div>" : "") +
      '<div style="margin-top:12px"><a class="btn ghost" style="width:100%" href="#/">طلب جديد</a></div>' +
      '<div class="foot">' + esc(titleOf()) + " · " + priceHTML(p.amount, p.currency) + "</div>" +
    "</div>"
  );
}

function dock(price, label, href) {
  const disabled = !price || !href;
  return (
    '<div class="dock"><div class="dock-inner">' +
      '<div class="price"><small>الإجمالي</small><strong>' + (price ? priceHTML(price.amount, price.currency) : "—") + "</strong></div>" +
      (disabled
        ? '<button class="btn primary" disabled>' + esc(label) + "</button>"
        : '<button class="btn primary" data-go="' + esc(href) + '">' + esc(label) + "</button>") +
    "</div></div>"
  );
}

/* ---------- validation ---------- */
function validOrder() {
  const f = state.fields;
  const s = svc(state.service);
  return f.name.trim().length >= 3 && f.phone.replace(/\D/g, "").length >= 8 && (!s.needsPassport || state.files.passport);
}
function validPayment() {
  return !!state.method && !!state.files.proof;
}

function markErrors(scope) {
  if (scope === "order") {
    const nameOk = state.fields.name.trim().length >= 3;
    const phoneOk = state.fields.phone.replace(/\D/g, "").length >= 8;
    const nameEl = document.querySelector('[data-f="name"]');
    const phoneEl = document.querySelector('[data-f="phone"]');
    if (nameEl) nameEl.classList.toggle("err", !nameOk);
    if (phoneEl) phoneEl.classList.toggle("err", !phoneOk);
    const pp = document.querySelector('[data-err="passport"]');
    if (pp) pp.style.display = svc(state.service).needsPassport && !state.files.passport ? "block" : "none";
  } else {
    const pr = document.querySelector('[data-err="proof"]');
    if (pr) pr.style.display = state.files.proof ? "none" : "block";
  }
}

/* ---------- order number ---------- */
function newOrderNo() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return "AW-" + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + "-" + rnd;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result).split(",")[1] || "");
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}

async function submitOrder() {
  if (!validPayment()) {
    markErrors("payment");
    return;
  }
  const btn = document.querySelector('[data-go="#/confirm"]');
  if (btn) { btn.disabled = true; btn.textContent = "جارٍ الإرسال…"; }
  const p = currentPrice();
  const payload = {
    service: svc(state.service).title,
    nationality: (natEntry() || {}).name || "",
    route: (routeEntry() || {}).name || "",
    price: p.amount,
    currency: p.currency,
    name: state.fields.name,
    phone: state.fields.phone,
    notes: state.fields.notes,
    payment: (DATA.payments.find((m) => m.id === state.method) || {}).title || "",
    orderNo: newOrderNo(),
    sentAt: new Date().toISOString()
  };
  const endpoint = String(DATA.meta.orderEndpoint || DATA.meta.apiUrl || "").trim();
  if (!endpoint) {
    state.orderNo = payload.orderNo;
    state.preview = true;
    location.hash = "/done";
    return;
  }
  try {
    payload.proof = { name: state.files.proof.name, type: state.files.proof.type, data: await fileToBase64(state.files.proof) };
    if (state.files.passport) payload.passport = { name: state.files.passport.name, type: state.files.passport.type, data: await fileToBase64(state.files.passport) };
    if (state.files.ticket) payload.ticket = { name: state.files.ticket.name, type: state.files.ticket.type, data: await fileToBase64(state.files.ticket) };
    const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
    const out = await res.json();
    if (!out || out.ok !== true) throw new Error("rejected");
    state.orderNo = out.orderNo || payload.orderNo;
    state.preview = false;
    location.hash = "/done";
  } catch (e) {
    if (btn) { btn.disabled = false; btn.textContent = "تأكيد الطلب"; }
    state.error = "تعذر إرسال الطلب. تحقق من الاتصال وحاول مرة أخرى.";
    const n = document.querySelector(".notice");
    if (n) n.innerHTML = ICON.info + "<span>" + esc(state.error) + "</span>";
  }
}

/* ---------- router ---------- */
function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, qs] = raw.split("?");
  return { path, q: new URLSearchParams(qs || "") };
}

function applyQuery(q) {
  if (q.get("service")) state.service = q.get("service");
  if (q.get("nat")) state.nat = q.get("nat");
  if (q.get("route")) state.route = q.get("route");
  if (q.get("method")) state.method = q.get("method");
}

function resetState() {
  state.service = null; state.nat = null; state.route = null; state.method = null;
  state.files = { proof: null, passport: null, ticket: null };
  state.fields = { name: "", phone: "", notes: "" };
  state.orderNo = null; state.preview = false; state.error = "";
}

function route() {
  const { path, q } = parseHash();
  // مدخل لوحة التحكم: يُكتب في العنوان ولا يظهر منه أي زر أو رابط للزوار.
  if (path === "/panel") { location.replace("panel.html"); return; }
  const prev = document.body.dataset.path || "";
  document.body.dataset.path = path;
  if ((path === "/" || path === "") && prev === "/done") resetState();
  document.body.className = path === "/" || path === "" ? "v-home" : "";
  applyQuery(q);
  if (path === "/" || path === "") {
    app.innerHTML = viewHome();
    return;
  }
  if (!svc(state.service)) {
    state.service = "approval";
  }
  if (path === "/approval") {
    location.hash = "/nat?service=approval";
    return;
  } else if (path === "/nat") {
    if (!svc(state.service) || !svc(state.service).nationalities) { location.hash = "/"; return; }
    app.innerHTML = viewNationality();
  } else if (path === "/order") {
    if (!svc(state.service)) { location.hash = "/"; return; }
    if (svc(state.service).nationalities && !state.nat) { location.hash = "/nat?service=" + encodeURIComponent(state.service); return; }
    app.innerHTML = viewOrder();
  } else if (path === "/payment") {
    if (!currentPrice()) { location.hash = "/"; return; }
    app.innerHTML = viewPayment();
  } else if (path === "/done") {
    if (!state.orderNo) { location.hash = "/"; return; }
    app.innerHTML = viewDone();
  } else {
    location.hash = "/";
  }
  window.scrollTo(0, 0);
}

/* ---------- events ---------- */
document.addEventListener("click", (e) => {
  const natBtn = e.target.closest("[data-nat]");
  if (natBtn) {
    const id = natBtn.dataset.nat;
    if (state.nat !== id) { state.nat = id; state.route = null; }
    const n = natEntry();
    if (n && !n.routes) { state.route = null; }
    route();
    return;
  }
  const routeBtn = e.target.closest("[data-route]");
  if (routeBtn) { state.route = routeBtn.dataset.route; route(); return; }

  const payBtn = e.target.closest("[data-pay]");
  if (payBtn) { state.method = payBtn.dataset.pay; route(); return; }

  const drop = e.target.closest("[data-drop]");
  if (drop && e.target.tagName !== "INPUT") {
    const input = drop.querySelector('input[type="file"]');
    if (input) input.click();
    return;
  }

  const go = e.target.closest("[data-go]");
  if (go) {
    const href = go.dataset.go;
    if (href === "#/confirm") { submitOrder(); return; }
    if (href === "#/order" && svc(state.service).nationalities) {
      const n = natEntry();
      if (!n || (n.routes && !state.route)) { markErrors("nat"); return; }
    }
    if (href === "#/payment" && !validOrder()) { markErrors("order"); return; }
    location.hash = href;
    return;
  }
});

document.addEventListener("input", (e) => {
  const f = e.target.closest("[data-field]");
  if (!f) return;
  state.fields[f.dataset.field] = f.value;
  const wrap = f.closest(".field");
  if (wrap) wrap.classList.remove("err");
});

document.addEventListener("change", (e) => {
  const input = e.target.closest("[data-input]");
  if (!input) return;
  const slot = input.dataset.input;
  const file = input.files && input.files[0];
  if (!file) return;
  const maxMB = DATA.meta.maxFileMB || 5;
  const okType = /^(image\/(jpeg|png|webp|heic|heif)|application\/pdf)$/.test(file.type) || /\.(jpe?g|png|webp|pdf|heic|heif)$/i.test(file.name);
  if (!okType) { alert("الملف يجب أن يكون صورة أو PDF."); input.value = ""; return; }
  if (file.size > maxMB * 1024 * 1024) { alert("حجم الملف يجب أن يكون أقل من " + maxMB + " ميجابايت."); input.value = ""; return; }
  state.files[slot] = file;
  route();
});

window.addEventListener("hashchange", route);

/* ---------- boot ---------- */
function jsonp(url, params, timeout) {
  return new Promise(function (resolve, reject) {
    var name = "cb_" + Math.random().toString(36).slice(2);
    var q = new URLSearchParams(Object.assign({}, params, { callback: name }));
    var script = document.createElement("script");
    var settled = false;
    var timer = setTimeout(function () { finish(); reject(new Error("timeout")); }, timeout || 9000);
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

async function loadPrices() {
  let local;
  try {
    local = await fetch("data/prices.json", { cache: "no-store" }).then((r) => r.json());
  } catch (e) {
    return null;
  }
  const api = local && local.meta && local.meta.apiUrl;
  if (!api) return local;
  try {
    const res = await jsonp(api, { action: "prices" });
    if (res && res.ok && res.data && res.data.services) {
      res.data.meta = Object.assign({}, local.meta, res.data.meta || {});
      return res.data;
    }
  } catch (e) {}
  return local;
}

loadPrices().then((d) => {
  if (!d) {
    app.innerHTML = '<div class="loading">تعذر تحميل بيانات الأسعار.<br>تأكد من وجود الملف data/prices.json.</div>';
    return;
  }
  DATA = d;
  route();
});
