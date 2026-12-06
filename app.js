/* Bhala Designs - page builder. You should not need to edit this file.
   Everything it shows comes from content.js. */
(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.getAttribute("data-page");
  var params = new URLSearchParams(location.search);

  function getStore(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function setStore(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  var lang = params.get("lang") || getStore("bd-lang") || S.defaultLanguage || "en";
  if (lang !== "en" && lang !== "ml") lang = "en";
  var currentSeries = params.get("series") || "";

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function t(v) {
    if (v && typeof v === "object") return v[lang] || v.en || "";
    return v || "";
  }
  function ui(k) { return t(S.ui[k]); }
  function seriesIndex(id) {
    for (var i = 0; i < S.series.length; i++) if (S.series[i].id === id) return i;
    return -1;
  }
  function fmtDate(d) {
    if (!d) return "";
    var dt = new Date(d + "T00:00:00");
    if (isNaN(dt)) return "";
    try {
      return new Intl.DateTimeFormat(lang === "ml" ? "ml-IN" : "en-IN", { month: "short", year: "numeric" }).format(dt);
    } catch (e) { return ""; }
  }
  function ytThumb(u) {
    var m = /(?:youtu\.be\/|youtube\.com\/(?:shorts\/|watch\?v=|embed\/))([\w-]{11})/.exec(u || "");
    return m ? "https://i.ytimg.com/vi/" + m[1] + "/hqdefault.jpg" : "";
  }
  function videos() {
    return (S.videos || []).map(function (v) {
      var c = {}; for (var k in v) c[k] = v[k];
      c.thumb = v.thumb || ytThumb(v.url);
      return c;
    }).sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); });
  }
  var IG_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';

  function igButton(extra) {
    return '<a class="btn ' + (extra || "") + '" href="' + esc(S.instagram.url) + '" target="_blank" rel="noopener">' + IG_ICON + "<span>" + esc(ui("follow")) + "</span></a>";
  }
  function logo(alt) {
    if (!S.brand.logo) return "";
    return '<img class="logo" src="' + esc(S.brand.logo) + '" alt="' + esc(alt || "") + '" onerror="this.style.display=\'none\'">';
  }

  /* ---------- shared pieces ---------- */
  function careersLabel() { return t((S.ui && S.ui.titleCareers) || { en: "Careers", ml: "കരിയർ" }); }
  function header() {
    var links = [["home", "index.html", ui("titleHome")], ["videos", "videos.html", ui("titleVideos")], ["about", "about.html", ui("titleAbout")], ["careers", "careers.html", careersLabel()]];
    return '<header class="top"><div class="wrap">' +
      '<a class="brand" href="index.html">' + logo("") + "<span>" + esc(S.brand.name) + "</span></a>" +
      '<button class="lang" id="langBtn" type="button" aria-label="' + esc(ui("langLabel")) + '">' + esc(ui("langButton")) + "</button>" +
      '<nav class="nav" aria-label="Main">' +
      links.map(function (l) {
        return '<a href="' + l[1] + '"' + (l[0] === page ? ' aria-current="page"' : "") + ">" + esc(l[2]) + "</a>";
      }).join("") + "</nav></div></header>";
  }
  function footer() {
    return '<footer class="foot"><div class="wrap"><div>' +
      "<p><strong>" + esc(S.brand.name) + "</strong> &middot; " + esc(ui("footerNote")) + "</p>" +
      "<p>&copy; " + new Date().getFullYear() + " " + esc(S.brand.name) + "</p></div>" +
      '<div class="links"><a href="' + esc(S.instagram.url) + '" target="_blank" rel="noopener">' + esc(S.instagram.handle) + "</a>" +
      '<a href="videos.html">' + esc(ui("titleVideos")) + '</a><a href="about.html#contact">' + esc(ui("titleAbout")) + '</a><a href="careers.html">' + esc(careersLabel()) + "</a></div></div></footer>";
  }

  function card(v) {
    var idx = seriesIndex(v.series);
    var s = idx >= 0 ? S.series[idx] : null;
    var img = v.thumb ? '<img src="' + esc(v.thumb) + '" alt="" loading="lazy" onerror="this.remove()">' : "";
    return '<a class="vcard tone' + (idx < 0 ? 0 : idx % 2) + '" href="' + esc(v.url) + '" target="_blank" rel="noopener" aria-label="' + esc(t(v.title) + " - " + ui("watchOn")) + '">' +
      img + '<span class="vshade"></span><span class="play" aria-hidden="true"></span>' +
      (s ? '<span class="tag">' + esc(t(s.name)) + "</span>" : "") +
      '<div class="vtext"><h3>' + esc(t(v.title)) + "</h3><p>" + esc(fmtDate(v.date)) + "</p></div></a>";
  }

  /* ---------- pages ---------- */
  function homePage() {
    var all = videos();
    var h = S.home;
    var seriesHtml = S.series.map(function (s, i) {
      var n = all.filter(function (v) { return v.series === s.id; }).length;
      return '<article class="series tone' + (i % 2) + '"><div class="num">0' + (i + 1) + "</div>" +
        "<h3>" + esc(t(s.name)) + '</h3><p class="tag-line">' + esc(t(s.tagline)) + "</p>" +
        "<p>" + esc(t(s.description)) + '</p><p class="count">' + n + " " + esc(ui("videoCount")) + "</p>" +
        '<div class="btns"><a class="btn small" href="videos.html?series=' + encodeURIComponent(s.id) + '">' + esc(ui("watchSeries")) + "</a></div></article>";
    }).join("");
    var latest = all.slice(0, 6).map(card).join("");
    return '<main id="main">' +
      '<section class="hero"><div class="wrap hero-in"><div>' +
      '<p class="eyebrow">' + esc(t(h.eyebrow)) + "</p><h1>" + esc(t(h.title)) + "</h1>" +
      '<p class="lead">' + esc(t(h.intro)) + "</p>" +
      '<div class="btns">' + igButton() + '<a class="btn ghost" href="videos.html">' + esc(ui("watchVideos")) + "</a></div></div>" +
      '<div class="hero-art" aria-hidden="true">' + (S.brand.logo ? '<img src="' + esc(S.brand.logo) + '" alt="" onerror="this.style.display=\'none\'">' : "") +
      "<span>" + esc(S.instagram.handle) + "</span></div></div></section>" +
      '<section class="wrap sec"><h2>' + esc(ui("seriesHeading")) + '</h2><div class="series-grid">' + seriesHtml + "</div></section>" +
      '<section class="wrap sec"><div class="sec-head"><h2>' + esc(ui("latest")) + '</h2><a href="videos.html">' + esc(ui("seeAll")) + " &rarr;</a></div>" +
      '<div class="scroller">' + latest + "</div></section>" +
      '<section class="follow"><div class="wrap"><h2>' + esc(ui("followHeading")) + "</h2><p>" + esc(ui("followText")) + "</p>" +
      '<div class="btns">' + igButton() + "</div></div></section></main>";
  }

  function videosPage() {
    var all = videos();
    var shown = currentSeries ? all.filter(function (v) { return v.series === currentSeries; }) : all;
    var chips = '<button class="chip" type="button" data-series="" aria-pressed="' + (!currentSeries) + '">' + esc(ui("filterAll")) + "</button>" +
      S.series.map(function (s) {
        return '<button class="chip" type="button" data-series="' + esc(s.id) + '" aria-pressed="' + (currentSeries === s.id) + '">' + esc(t(s.name)) + "</button>";
      }).join("");
    return '<main id="main"><section class="wrap sec"><h1>' + esc(ui("videosHeading")) + "</h1><p class=\"lead\">" + esc(ui("videosIntro")) + "</p>" +
      '<div class="chips" role="group">' + chips + "</div>" +
      (shown.length ? '<div class="grid">' + shown.map(card).join("") + "</div>" : '<p class="empty">' + esc(ui("noVideos")) + "</p>") +
      '<div class="btns">' + igButton() + "</div></section></main>";
  }

  function aboutPage() {
    var a = S.about, c = S.contact;
    var portrait = a.photo || S.brand.logo;
    var phones = (c.phones || []).map(function (p) {
      return '<li><a href="tel:' + esc(p.replace(/[^\d+]/g, "")) + '">' + esc(p) + "</a></li>";
    }).join("");
    return '<main id="main"><section class="wrap sec about">' +
      '<div class="portrait">' + (portrait ? '<img src="' + esc(portrait) + '" alt="" onerror="this.style.display=\'none\'">' : "") + "</div><div>" +
      "<h1>" + esc(t(a.title)) + "</h1>" + a.story.map(function (p) { return "<p>" + esc(t(p)) + "</p>"; }).join("") +
      '<div class="facts">' + a.facts.map(function (f) { return '<span class="fact">' + esc(t(f)) + "</span>"; }).join("") + "</div>" +
      '<div class="btns">' + igButton() + "</div></div></section>" +
      '<section class="wrap sec" id="contact"><h2>' + esc(ui("contactHeading")) + "</h2><p>" + esc(ui("contactIntro")) + "</p>" +
      '<div class="contact-grid"><form class="card" id="contactForm" novalidate>' +
      '<label for="f-name">' + esc(ui("fName")) + '</label><input id="f-name" name="name" type="text" autocomplete="name" required>' +
      '<label for="f-email">' + esc(ui("fEmail")) + '</label><input id="f-email" name="email" type="email" autocomplete="email" required>' +
      '<label for="f-topic">' + esc(ui("fTopic")) + '</label><select id="f-topic" name="topic">' +
      "<option>" + esc(ui("topicQuestion")) + "</option><option>" + esc(ui("topicCollab")) + "</option><option>" + esc(ui("topicOther")) + "</option></select>" +
      '<label for="f-msg">' + esc(ui("fMessage")) + '</label><textarea id="f-msg" name="message" required></textarea>' +
      '<input class="hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn" type="submit">' + esc(ui("send")) + '</button><div id="formNote" role="status"></div></form>' +
      '<aside class="card warm"><h3>' + esc(ui("reachDirect")) + '</h3><ul class="direct">' +
      '<li><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></li>" + phones +
      "<li>" + esc(t(c.location)) + "</li></ul>" + igButton("small") + "</aside></div></section></main>";
  }

  /* ---------- contact form ---------- */
  function bindForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    var note = document.getElementById("formNote");
    function show(cls, msg) { note.innerHTML = '<p class="notice ' + cls + '">' + esc(msg) + "</p>"; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = {};
      new FormData(form).forEach(function (v, k) { d[k] = v; });
      if (d.botcheck) return;
      if (!d.name || !d.message || !/^\S+@\S+\.\S+$/.test(d.email || "")) { form.reportValidity && form.reportValidity(); return; }
      if (S.form && S.form.endpoint) {
        var btn = form.querySelector("button[type=submit]");
        btn.disabled = true; btn.textContent = ui("sending");
        var body = { name: d.name, email: d.email, topic: d.topic, message: d.message, subject: "Bhala Designs: " + d.topic + " from " + d.name };
        if (S.form.accessKey) body.access_key = S.form.accessKey;
        fetch(S.form.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) })
          .then(function (r) { if (!r.ok) throw new Error("bad"); show("ok", ui("thanks")); form.reset(); })
          .catch(function () { show("bad", ui("error")); })
          .then(function () { btn.disabled = false; btn.textContent = ui("send"); });
      } else {
        var sub = encodeURIComponent("Bhala Designs: " + d.topic);
        var msg = encodeURIComponent(d.message + "\n\n- " + d.name + " (" + d.email + ")");
        location.href = "mailto:" + S.contact.email + "?subject=" + sub + "&body=" + msg;
      }
    });
  }


  /* ---------- careers page ---------- */
  function cu(k) { var C = window.CAREERS || {}; return t((C.ui || {})[k]).replace(/\{mb\}/g, (C.maxFileMB || 2)); }

  function careersPage() {
    var C = window.CAREERS || { fields: [], ui: {} };
    var cards = C.fields.map(function (f) {
      return '<div class="field-card"><h3>' + esc(t(f.name)) + "</h3><p>" + esc(t(f.desc)) + "</p></div>";
    }).join("");
    var form;
    if (!C.formId) {
      form = '<div class="card warm"><p>' + esc(cu("fallback")) + '</p><p><a href="mailto:' + esc(S.contact.email) + '">' + esc(S.contact.email) + "</a></p></div>";
    } else {
      var opts = '<option value="" disabled selected>' + esc(cu("choose")) + "</option>" + C.fields.map(function (f) {
        return '<option value="' + esc(f.name.en || t(f.name)) + '">' + esc(t(f.name)) + "</option>";
      }).join("");
      form = '<form class="card" id="careerForm" enctype="multipart/form-data" novalidate><h3>' + esc(cu("formHeading")) + "</h3>" +
        '<label for="c-name">' + esc(cu("fName")) + '</label><input id="c-name" name="fi-sender-fullName" type="text" autocomplete="name" required>' +
        '<label for="c-email">' + esc(cu("fEmail")) + '</label><input id="c-email" name="fi-sender-email" type="email" autocomplete="email" required>' +
        '<label for="c-phone">' + esc(cu("fPhone")) + '</label><input id="c-phone" name="fi-sender-phone" type="tel" autocomplete="tel" required>' +
        '<label for="c-field">' + esc(cu("fField")) + '</label><select id="c-field" name="fi-text-field" required>' + opts + "</select>" +
        '<label for="c-role">' + esc(cu("fRole")) + '</label><input id="c-role" name="fi-text-role" type="text">' +
        '<label for="c-note">' + esc(cu("fNote")) + '</label><textarea id="c-note" name="fi-text-note"></textarea>' +
        '<label for="c-cv">' + esc(cu("fCv")) + '</label><input id="c-cv" name="fi-file-cv" type="file" accept=".pdf,application/pdf" required>' +
        '<input class="hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<p class="hint">' + esc(cu("privacy")) + '</p><button class="btn" type="submit">' + esc(cu("send")) + '</button><div id="careerNote" role="status"></div></form>';
    }
    return '<main id="main"><section class="wrap sec"><h1>' + esc(cu("heading")) + '</h1><p class="lead">' + esc(cu("intro")) + "</p>" +
      '<div class="fields-grid">' + cards + "</div></section>" +
      '<section class="wrap sec">' + form + "</section></main>";
  }

  function bindCareers() {
    var form = document.getElementById("careerForm");
    if (!form) return;
    var C = window.CAREERS;
    var note = document.getElementById("careerNote");
    function show(cls, msg) { note.innerHTML = '<p class="notice ' + cls + '">' + esc(msg) + "</p>"; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      note.innerHTML = "";
      var el = form.elements;
      if (el.botcheck && el.botcheck.checked) return;
      if (!el["fi-sender-fullName"].value.trim() || !/^\S+@\S+\.\S+$/.test(el["fi-sender-email"].value.trim()) ||
          el["fi-sender-phone"].value.replace(/\D/g, "").length < 7 || !el["fi-text-field"].value) {
        return show("bad", cu("errFields"));
      }
      var file = el["fi-file-cv"].files[0];
      if (!file) return show("bad", cu("errNoFile"));
      if (!/\.pdf$/i.test(file.name) || (file.type && file.type !== "application/pdf")) return show("bad", cu("errPdf"));
      if (file.size > (C.maxFileMB || 2) * 1024 * 1024) return show("bad", cu("errSize"));
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; btn.textContent = cu("sending");
      fetch("https://forminit.com/f/" + encodeURIComponent(C.formId), { method: "POST", body: new FormData(form) })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.success !== false }; });
        })
        .then(function (res) { if (!res.ok) throw new Error("bad"); show("ok", cu("thanks")); form.reset(); })
        .catch(function () { show("bad", cu("errSend")); })
        .then(function () { btn.disabled = false; btn.textContent = cu("send"); });
    });
  }

  /* ---------- render ---------- */
  function render() {
    document.documentElement.lang = lang;
    var titles = { home: "titleHome", videos: "titleVideos", about: "titleAbout" };
    document.title = (page === "careers" ? careersLabel() : ui(titles[page])) + " | " + S.brand.name;
    var body = page === "videos" ? videosPage() : page === "about" ? aboutPage() : page === "careers" ? careersPage() : homePage();
    document.getElementById("app").innerHTML = header() + body + footer();

    document.getElementById("langBtn").addEventListener("click", function () {
      lang = lang === "en" ? "ml" : "en";
      setStore("bd-lang", lang);
      render();
    });
    var chips = document.querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function () {
        currentSeries = this.getAttribute("data-series");
        try { history.replaceState(null, "", currentSeries ? "?series=" + encodeURIComponent(currentSeries) : location.pathname); } catch (e) { /* ignore */ }
        render();
      });
    }
    bindForm();
    bindCareers();
  }

  render();
  if (location.hash) {
    var el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView();
  }
})();
