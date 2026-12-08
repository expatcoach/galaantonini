/* =====================================================================
   MAIN.JS  —  WHAT MAKES THE WEBSITE "WORK"
   ---------------------------------------------------------------------
   You normally do NOT need to edit this file.
   (Prices, languages and links  -> js/config.js)
   (Italian / Russian texts and assistant answers -> js/translations.js)

   Parts of this file:
     1. SETUP
     2. MOBILE MENU
     3. PRICES, BOOKING LINKS, EMAIL, SOCIAL (from config.js)
     4. LANGUAGES (EN / IT / RU)
     5. ASSISTANT (chat helper — keyword based, free, private)
   ===================================================================== */
(function () {
  "use strict";

  /* ===================== 1. SETUP ===================== */
  var CFG = window.SITE_CONFIG || {};
  var TR = window.TRANSLATIONS || {};
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var yearEl = $("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ===================== 2. MOBILE MENU ===================== */
  var toggle = $(".menu-toggle"), nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  /* ===================== 3. PRICES, BOOKING LINKS, EMAIL, SOCIAL ===================== */
  var P = CFG.prices || {};
  function money(n) { return (P.currencySymbol || "$") + Number(n).toLocaleString("en-GB"); }

  $$("[data-price]").forEach(function (el) {
    var key = el.getAttribute("data-price");
    if (P[key] != null) el.textContent = money(P[key]);
  });
  $$("[data-price-sessions]").forEach(function (el) { if (P.programmeSessions) el.textContent = P.programmeSessions; });
  if (P.fromLabel === false) $$(".price-from").forEach(function (el) { el.hidden = true; });

  var B = CFG.booking || {};
  $$("[data-book]").forEach(function (el) {
    var url = B[el.getAttribute("data-book")];
    if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; }
  });

  if (CFG.email) $$("[data-email]").forEach(function (el) { el.href = "mailto:" + CFG.email; el.textContent = CFG.email; });

  var social = $("[data-social]");
  if (social) {
    [["Instagram", CFG.instagram], ["LinkedIn", CFG.linkedin]].forEach(function (s) {
      if (!s[1]) return;
      var a = document.createElement("a");
      a.href = s[1]; a.textContent = s[0]; a.target = "_blank"; a.rel = "noopener";
      social.appendChild(a);
    });
  }

  /* ===================== 4. LANGUAGES (EN / IT / RU) ===================== */
  var L = CFG.languages || {};
  var enabled = { en: true, it: L.italian !== false, ru: L.russian !== false };

  // hide the buttons of languages switched off in config.js
  $$(".lang-switch button").forEach(function (b) { if (!enabled[b.getAttribute("data-lang")]) b.hidden = true; });
  // if only English is on, hide the whole language switch
  if (!enabled.it && !enabled.ru) { var ls = $(".lang-switch"); if (ls) ls.hidden = true; }

  // remember the original English texts written in index.html
  var original = {};
  $$("[data-i18n]").forEach(function (el, i) { el.dataset.i18nIdx = i; original[i] = el.innerHTML; });
  var originalPh = {};
  $$("[data-i18n-placeholder]").forEach(function (el, i) { el.dataset.phIdx = i; originalPh[i] = el.placeholder; });
  var originalTitle = document.title;
  var metaDesc = $('meta[name="description"]');
  var originalDesc = metaDesc ? metaDesc.content : "";

  var current = "en";

  // t("key") = text in the current language (falls back to English)
  function t(key) {
    return (TR[current] && TR[current][key]) || (TR.en && TR.en[key]) || "";
  }

  function setLang(lang) {
    if (!enabled[lang]) lang = "en";
    current = lang;
    document.documentElement.lang = lang;
    var dict = TR[lang] || {};

    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      el.innerHTML = (lang !== "en" && dict[k]) ? dict[k] : original[el.dataset.i18nIdx];
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      el.placeholder = (lang !== "en" && dict[k]) ? dict[k] : originalPh[el.dataset.phIdx];
    });
    document.title = (lang !== "en" && dict.meta_title) || originalTitle;
    if (metaDesc) metaDesc.content = (lang !== "en" && dict.meta_desc) || originalDesc;

    $$(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
    resetAssistant();
  }

  $$(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      setLang(lang);
      var url = new URL(window.location.href);
      if (lang === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    });
  });

  // choose the starting language: link (?lang=it) > last choice > browser language
  function startLang() {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q && enabled[q]) return q;
    try { var s = localStorage.getItem("lang"); if (s && enabled[s]) return s; } catch (e) {}
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return enabled[nav] ? nav : "en";
  }

  /* ===================== 5. ASSISTANT (chat helper) =====================
     A simple, free and private helper: it looks for keywords in the
     visitor's question and replies with a prepared answer.
     Nothing is sent to any outside service.
     - Keywords (any language) are listed below in INTENTS.
     - The answers are in js/translations.js (labels starting "bot_").
     To add a new topic: add a line to INTENTS with a new "bot_..." label,
     then write the answer under that label in translations.js
     (in en, it and ru).                                                */
  var INTENTS = [
    { a: "bot_crisis",   k: ["suicid", "kill myself", "self-harm", "self harm", "hurt myself", "suicidio", "uccidermi", "farmi del male", "суицид", "покончить", "убить себя"] },
    { a: "bot_price",    k: ["price", "cost", "how much", "fee", "rate", "pay", "prezz", "cost", "quanto", "pagare", "цен", "стоим", "сколько", "оплат"] },
    { a: "bot_book",     k: ["book", "appointment", "schedule", "available", "calendar", "session", "prenot", "appuntament", "disponib", "calendario", "запис", "забронир", "встреч", "календар"] },
    { a: "bot_free",     k: ["free", "discovery", "trial", "first call", "gratis", "gratuit", "бесплат", "первый"] },
    { a: "bot_online",   k: ["online", "zoom", "video", "remote", "in person", "london", "where", "di persona", "londra", "dove", "онлайн", "лично", "лондон", "где"] },
    { a: "bot_lang",     k: ["language", "english", "italian", "russian", "lingua", "inglese", "italiano", "russo", "язык", "англ", "итальян", "русск"] },
    { a: "bot_couple",   k: ["couple", "husband", "wife", "partner", "marriage", "child", "baby", "coppia", "marito", "moglie", "matrimonio", "figli", "bambin", "пара", "муж", "жена", "брак", "ребен", "дет"] },
    { a: "bot_rel",      k: ["relationship", "love", "dating", "boyfriend", "girlfriend", "break", "relazion", "amore", "fidanzat", "отношен", "любов", "парень", "девушк", "расстав"] },
    { a: "bot_motiv",    k: ["motivat", "focus", "procrastin", "distract", "goal", "habit", "motivaz", "concentr", "obiettiv", "distraz", "мотивац", "фокус", "цель", "отвлека", "привычк"] },
    { a: "bot_self",     k: ["unhappy", "lost", "myself", "peace", "anxious", "stress", "purpose", "infelic", "perso", "me stess", "pace", "несчаст", "потерял", "себя", "покой", "стресс"] },
    { a: "bot_therapy",  k: ["therap", "psycholog", "depress", "terap", "psicolog", "терап", "психолог", "депресс"] },
    { a: "bot_confid",   k: ["confiden", "private", "secret", "privacy", "riservat", "privat", "конфиденц", "тайн"] },
    { a: "bot_cancel",   k: ["cancel", "reschedul", "change date", "annull", "spostare", "отмен", "перенес"] },
    { a: "bot_about",    k: ["who are you", "about", "experience", "qualif", "chi sei", "esperienz", "кто", "опыт", "образован"] },
    { a: "bot_contact",  k: ["contact", "email", "write", "message", "phone", "contatt", "scrivere", "telefon", "контакт", "почт", "написать", "телефон"] },
    { a: "bot_hello",    k: ["hello", "hi", "hey", "good morning", "ciao", "buongiorno", "salve", "привет", "здравств", "добрый"] }
  ];
  var CHIPS = ["chip_price", "chip_book", "chip_online", "chip_lang"];
  var CHIP_INTENT = { chip_price: "bot_price", chip_book: "bot_book", chip_online: "bot_online", chip_lang: "bot_lang" };

  var asBtn = $(".assistant-toggle"), asBox = $("#assistant"), log = $(".assistant-log"), chips = $(".assistant-chips");

  // fills {single}, {couples}, {programme}, {sessions}, {book}, {email} inside answers
  function fill(text) {
    return text
      .replace(/\{single\}/g, money(P.single))
      .replace(/\{couples\}/g, money(P.couples))
      .replace(/\{programme\}/g, money(P.programme))
      .replace(/\{sessions\}/g, P.programmeSessions)
      .replace(/\{book\}/g, B.discovery || "#booking")
      .replace(/\{email\}/g, CFG.email || "");
  }
  function say(html, who) {
    var d = document.createElement("div");
    d.className = "msg " + who;
    if (who === "user") d.textContent = html; else d.innerHTML = fill(html);   // visitor text is never run as code
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }
  function answer(q) {
    var s = q.toLowerCase();
    for (var i = 0; i < INTENTS.length; i++) {
      for (var j = 0; j < INTENTS[i].k.length; j++) {
        var kw = INTENTS[i].k[j];
        // short words (hi, pay...) must match a whole word
        var hit = kw.length <= 3 ? new RegExp("(^|[^\\p{L}])" + kw + "([^\\p{L}]|$)", "u").test(s) : s.indexOf(kw) !== -1;
        if (hit) return t(INTENTS[i].a);
      }
    }
    return t("bot_fallback");
  }
  function resetAssistant() {
    if (!log) return;
    log.innerHTML = "";
    say(t("bot_welcome"), "bot");
    chips.innerHTML = "";
    CHIPS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = t(c);
      b.addEventListener("click", function () { say(t(c), "user"); say(t(CHIP_INTENT[c]), "bot"); });
      chips.appendChild(b);
    });
  }
  if (asBtn && asBox) {
    var openClose = function (open) {
      asBox.hidden = !open;
      asBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) $("input", asBox).focus();
    };
    asBtn.addEventListener("click", function () { openClose(asBox.hidden); });
    $(".assistant-close").addEventListener("click", function () { openClose(false); });
    $(".assistant-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("input", this), q = input.value.trim();
      if (!q) return;
      say(q, "user");
      input.value = "";
      setTimeout(function () { say(answer(q), "bot"); }, 350);
    });
  }

  /* ===================== START ===================== */
  setLang(startLang());
})();
