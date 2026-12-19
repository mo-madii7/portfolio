/* =====================================================================
   السيرة الذاتية — محمد مديح
   صفحة صفحة: نبذة، خبرة، مهارات، شهادات، تعليم، ثم ملخص يقدر ينسخه.
   الشكل والهوية في brand.css + styles.css.
   كل البيانات هنا من الـCV الرسمي على الموقع (cv/cv-data.js) زي ما هي.
   ===================================================================== */
(function () {
  "use strict";

  var qs = new URLSearchParams(location.search);
  var state = {
    lang: qs.get("lang") === "en" ? "en" : "ar",
    step: 0            /* 0 = الغلاف، 1..5 = الأقسام، 6 = الملخص */
  };

  /* ---------------- البيانات (من الـCV زي ما هو) ---------------- */
  var D = {
    name:    { ar: "محمد مديح", en: "Mohamad Madih" },
    fullName:{ ar: "محمد مديح عبد السلام", en: "Mohamad Madih Abd-Elsalam" },
    role:    { ar: "مصمم جرافيك | مونتير فيديو", en: "Graphic Designer | Video Editor" },
    place:   { ar: "محافظة الإسكندرية، مصر", en: "Alexandria Governorate, Egypt" },
    email:   "mohamad.madih.20@gmail.com",
    phone:   "+20 111 907 2800",
    portfolio: { label: "mo-madii7.github.io/portfolio", url: "https://mo-madii7.github.io/portfolio/" },
    behance:   { label: "behance.net/mohamadmadih1", url: "https://www.behance.net/mohamadmadih1" },

    facts: [
      { ar: "<b>4</b> سنين تصميم", en: "<b>4</b> years in design" },
      { ar: "فريلانسر من <b>2024</b>", en: "Freelancing since <b>2024</b>" },
      { ar: "<b>+46</b> عميل", en: "<b>46+</b> clients" },
      { ar: "<b>سنتين</b> مونتاج وتصوير", en: "<b>2</b> years editing & filming" }
    ],

    profile: [
      { ar: "مصمم جرافيك بخبرة 4 سنين في الهويات البصرية واللوجوهات والتصميمات الإبداعية، بيحوّل الأفكار المعقّدة إلى شكل واضح ومؤثر. فريلانسر مع عملاء من 2024.",
        en: "Graphic designer with 4 years of experience in visual identities, logos, and creative designs that turn complex ideas into clear, impactful visuals. Freelancing for clients since 2024." },
      { ar: "خبرة سنتين في مونتاج الفيديو والتصوير، بينتج محتوى بصري بجودة عالية وتصوير فوتوغرافي احترافي.",
        en: "2 years of experience in video editing and videography, producing high-quality visual content and professional photography." },
      { ar: "خبرة إعلامية من خلال أدوار قيادية في كيانات تابعة لوزارة الشباب والرياضة المصرية، منها كيان المصريين الشباب (EYE) وكيان سند شباب الدلتا.",
        en: "Media experience through leadership roles in entities affiliated with the Egyptian Ministry of Youth and Sports, including the Egyptians Youth Entity (EYE) and Delta Youth Sanad." }
    ],

    experience: [
      {
        role: { ar: "مساعد رئيس لشؤون الإعلام", en: "President Assistant for Media Affairs" },
        org:  { ar: "كيان شباب النيل — وزارة الشباب والرياضة", en: "Nile Youth Entity (Ministry of Youth and Sports)" },
        period: { ar: "2025 – الآن", en: "2025 – Present" },
        bullets: [
          { ar: "تنسيق التواصل الإعلامي واستراتيجيات المحتوى للكيان.",
            en: "Coordinate the entity's media communication and content strategies." }
        ]
      },
      {
        role: { ar: "مصمم جرافيك ومونتير فيديو — فريلانسر", en: "Freelance Graphic Designer & Video Editor" },
        org: null,
        period: { ar: "من 2024", en: "Since 2024" },
        bullets: [
          { ar: "تصميم هويات بصرية ولوجوهات وأغلفة كتب لأكثر من 46 عميلًا، من بينهم مؤلفون ودور نشر.",
            en: "Designed visual identities, logos, and book covers for 46+ clients, including authors and publishing houses." },
          { ar: "ترجمة بريفات إبداعية معقّدة إلى تصميمات واضحة توصل للجمهور المستهدف.",
            en: "Translated complex creative briefs into clear visuals that resonate with the target audience." }
        ]
      },
      {
        role: { ar: "متطوّع", en: "Volunteer" },
        org:  { ar: "مبادرات حياة كريمة", en: "Haya Karima Initiatives" },
        period: { ar: "2024 – سبتمبر 2026", en: "2024 – September 2026" },
        bullets: [
          { ar: "إنتاج محتوى متعدد الوسائط (تصميمات وتصوير وفيديو) للتوعية المجتمعية.",
            en: "Produced multimedia content (graphics, photography, and video) for community awareness." }
        ]
      },
      {
        role: { ar: "رئيس لجنة الإعلام المركزية", en: "Chairman of the Central Media Committee" },
        org:  { ar: "كيان المصريين الشباب (EYE) — وزارة الشباب والرياضة", en: "Egyptians Youth Entity (EYE), Ministry of Youth and Sports" },
        period: { ar: "2023 – 2024", en: "2023 – 2024" },
        bullets: [
          { ar: "قيادة وتدريب فرق إبداعية لتنفيذ تغطية إعلامية شاملة لأهم أحداث الوزارة.",
            en: "Led and mentored creative teams to execute comprehensive media coverage for major ministry events." },
          { ar: "تجديد الهوية البصرية والحضور على السوشيال ميديا لضمان ثبات شكل البراند.",
            en: "Revamped the visual identity and social media presence to ensure brand consistency." }
        ]
      },
      {
        role: { ar: "رئيس الإعلام المركزي", en: "Chairman of the Central Media" },
        org:  { ar: "كيان سند شباب الدلتا — وزارة الشباب والرياضة", en: "Delta Youth Sanad (Ministry of Youth and Sports)" },
        period: { ar: "2022 – 2023", en: "2022 – 2023" },
        bullets: [
          { ar: "قيادة العمل الإعلامي المركزي والمحتوى الخاص بالكيان.",
            en: "Led the entity's central media work and content." }
        ]
      }
    ],

    skills: [
      {
        label: { ar: "مهارات تقنية", en: "Technical" },
        items: [
          { ar: "Adobe Photoshop", en: "Adobe Photoshop" },
          { ar: "Adobe Illustrator", en: "Adobe Illustrator" },
          { ar: "Adobe Premiere Pro", en: "Adobe Premiere Pro" },
          { ar: "Canva", en: "Canva" },
          { ar: "التصوير الفوتوغرافي والفيديو", en: "Photography & Videography" }
        ]
      },
      {
        label: { ar: "مهارات شخصية", en: "Soft skills" },
        items: [
          { ar: "القيادة", en: "Leadership" },
          { ar: "العمل الجماعي", en: "Team Collaboration" },
          { ar: "إدارة الفعاليات", en: "Event Management" },
          { ar: "السرد البصري", en: "Visual Storytelling" }
        ]
      }
    ],

    courses: [
      { title: { ar: "ورش عمل «بداية جديدة لضمان جودة التعليم» — حضور", en: "Training workshops, \u201CNew Beginning for Quality Assurance of Education\u201D (attendance)" },
        org: { ar: "NAQAAE", en: "NAQAAE" }, date: { ar: "يوليو 2025", en: "July 2025" } },
      { title: { ar: "مبادرة «أنا أيضًا مسؤول»", en: "\u201CAna Aydan Mas'oul\u201D (I'm Responsible) initiative" },
        org: { ar: "الأكاديمية الوطنية للتدريب (NTA)", en: "National Training Academy (NTA)" }, date: { ar: "يونيو – يوليو 2025", en: "June – July 2025" } },
      { title: { ar: "تدريب المدربين (TOT) — 72 ساعة", en: "Training of Trainers (TOT), 72 hours" },
        org: { ar: "جامعة دمنهور — تنظيم أسرة طلاب من أجل مصر", en: "Damanhour University, organized by the Students for Egypt family" }, date: { ar: "فبراير 2025", en: "February 2025" } },
      { title: { ar: "الوقاية من تعاطي المخدرات باستخدام المحتوى البصري", en: "Drug Abuse Prevention Using Visual Content" },
        org: { ar: "صندوق مكافحة وعلاج الإدمان والتعاطي", en: "Fund for Drug Control and Treatment of Addiction" }, date: { ar: "أكتوبر 2024", en: "October 2024" } },
      { title: { ar: "IC3 GS5 Spark — الثقافة الرقمية", en: "IC3 GS5 Spark Digital Literacy" },
        org: { ar: "Certiport / Pearson VUE", en: "Certiport / Pearson VUE" }, date: { ar: "فبراير 2023", en: "February 2023" } },
      { title: { ar: "English for ICT (Basic)", en: "English for ICT (Basic)" },
        org: { ar: "Harvest — بالتعاون مع وزارة الاتصالات وتكنولوجيا المعلومات", en: "Harvest, in cooperation with the Ministry of Communications and IT" }, date: { ar: "نوفمبر 2022", en: "November 2022" } },
      { title: { ar: "ملتقى «عقول بلدنا» التدريبي — النسخة الثانية", en: "\u201COqoul Baladna\u201D training conference, 2nd edition" },
        org: { ar: "مؤسسة عين حورس × الأكاديمية المصرية لتنمية التدريب والعلوم الإنسانية", en: "Ein Horus Foundation × Egyptian Academy for Training and Human Sciences Development" }, date: null },
      { title: { ar: "أساسيات التسويق الرقمي", en: "Fundamentals of Digital Marketing" },
        org: { ar: "مهارات من Google", en: "Maharat min Google" }, date: { ar: "يوليو 2024", en: "July 2024" } },
      { title: { ar: "إدارة المشروعات", en: "Project Management" },
        org: { ar: "PMI Educational Foundation × INJAZ Al-Arab", en: "PMI Educational Foundation × INJAZ Al-Arab" }, date: { ar: "بدون تاريخ", en: "Undated" } },
      { title: { ar: "أساسيات الذكاء الاصطناعي", en: "Artificial Intelligence Fundamentals" },
        org: { ar: "مهارات من Google", en: "Maharat min Google" }, date: null }
    ],

    education: {
      school: { ar: "كلية الآداب، جامعة دمنهور", en: "Faculty of Arts, Damanhour University" },
      dept:   { ar: "قسم الآثار والدراسات اليونانية والرومانية", en: "Department of Archaeology and Greco-Roman Studies" },
      period: { ar: "2024 – 2028", en: "2024 – 2028" }
    }
  };

  /* ---------------- نصوص الواجهة ---------------- */
  var UI = {
    ar: {
      sub: "السيرة الذاتية",
      eyebrow: "السيرة الذاتية",
      title: "محمد مديح",
      lead: "السيرة كاملة في خمس صفحات: نبذة، خبرة، مهارات، شهادات، وتعليم. دوس «التالي» للتنقل، وفي الآخر ملخص تقدر تنسخه.",
      start: "ابدأ",
      back: "رجوع",
      next: "التالي",
      last: "اعرض الملخص",
      navNote: "صفحة {a} من {b}",
      railCount: "صفحة {a} من {b}",
      foot: "الملخص في آخر صفحة — تقدر تنسخه أو تطبعه PDF.",
      copy: "نسخ الملخص",
      print: "تنزيل الملخص PDF",
      restart: "من الأول",
      copied: "الملخص اتنسخ",
      copyFail: "مش عارف أنسخ — اختار النص وانسخه بإيدك.",
      sumTag: "الملخص",
      sumHead: "السيرة في صفحة واحدة",
      sProfile: "نبذة",
      sExp: "الخبرة",
      sSkills: "المهارات",
      sCourses: "الدورات والشهادات",
      sEdu: "التعليم",
      sContact: "التواصل",
      present: "الآن"
    },
    en: {
      sub: "Curriculum vitae",
      eyebrow: "Curriculum vitae",
      title: "Mohamad Madih",
      lead: "The full CV in five pages: profile, experience, skills, certifications, education. Press Next to move through it, and the last page is a summary you can copy.",
      start: "Start",
      back: "Back",
      next: "Next",
      last: "Show the summary",
      navNote: "Page {a} of {b}",
      railCount: "Page {a} of {b}",
      foot: "The summary is on the last page — copy it or print it as a PDF.",
      copy: "Copy the summary",
      print: "Download summary PDF",
      restart: "From the top",
      copied: "Summary copied",
      copyFail: "Couldn't copy — select the text and copy it manually.",
      sumTag: "Summary",
      sumHead: "The CV on one page",
      sProfile: "Profile",
      sExp: "Experience",
      sSkills: "Skills",
      sCourses: "Courses & certifications",
      sEdu: "Education",
      sContact: "Contact",
      present: "Present"
    }
  };

  function t(k) { var v = UI[state.lang][k]; return v == null ? k : v; }
  function L(o) { return o ? (o[state.lang] || o.ar) : ""; }

  /* ---------------- الأقسام ---------------- */
  var SECTIONS = [
    {
      id: 1,
      title: { ar: "نبذة", en: "Profile" },
      sub: { ar: "التصميم والفيديو والخبرة الإعلامية — في تلات سطور.", en: "Design, video and media work, in three lines." },
      body: function () {
        return '<div class="block">' + D.profile.map(function (p) {
          return "<p>" + L(p) + "</p>";
        }).join("") + "</div>";
      }
    },
    {
      id: 2,
      title: { ar: "الخبرة", en: "Experience" },
      sub: { ar: "من 2022 لحد الآن: العمل الحر، والتطوع، والأدوار الإعلامية.", en: "From 2022 to now: freelance work, volunteering and media roles." },
      body: function () {
        return D.experience.map(function (x) {
          var h = '<article class="xp"><div class="xp-head"><p class="xp-role">' + L(x.role) + "</p>" +
                  '<span class="xp-period">' + L(x.period) + "</span></div>";
          if (x.org) h += '<p class="xp-org">' + L(x.org) + "</p>";
          if (x.bullets && x.bullets.length) {
            h += "<ul>" + x.bullets.map(function (b) { return "<li>" + L(b) + "</li>"; }).join("") + "</ul>";
          }
          return h + "</article>";
        }).join("");
      }
    },
    {
      id: 3,
      title: { ar: "المهارات", en: "Skills" },
      sub: { ar: "البرامج اللي بشتغل بيها، والمهارات اللي بتخدم الشغل.", en: "The software I work in, and the skills behind the work." },
      body: function () {
        return D.skills.map(function (g) {
          return '<div class="skill-group"><h3>' + L(g.label) + '</h3><div class="kw">' +
            g.items.map(function (i) { return "<span>" + L(i) + "</span>"; }).join("") + "</div></div>";
        }).join("");
      }
    },
    {
      id: 4,
      title: { ar: "الدورات والشهادات", en: "Courses & certifications" },
      sub: { ar: "عشر شهادات ودورات تدريبية، من 2022 لـ 2025.", en: "Ten courses and certifications, 2022 to 2025." },
      body: function () {
        return D.courses.map(function (c) {
          var meta = '<span>' + L(c.org) + "</span>";
          if (c.date) meta += "<span>" + L(c.date) + "</span>";
          return '<div class="cert"><span class="cert-dot" aria-hidden="true"></span><div class="cert-body">' +
                 '<p class="cert-title">' + L(c.title) + "</p><div class=\"cert-meta\">" + meta + "</div></div></div>";
        }).join("");
      }
    },
    {
      id: 5,
      title: { ar: "التعليم", en: "Education" },
      sub: { ar: "الدراسة الجامعية.", en: "University." },
      body: function () {
        var e = D.education;
        return '<div class="edu"><p class="edu-school">' + L(e.school) + "</p>" +
               '<p class="edu-dept">' + L(e.dept) + "</p>" +
               '<span class="edu-period">' + L(e.period) + "</span></div>";
      }
    }
  ];

  var TOTAL = SECTIONS.length + 1; /* + الملخص */

  /* ---------------- أدوات ---------------- */
  var $ = function (id) { return document.getElementById(id); };

  var toastTimer = null;
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  function contactHTML() {
    return '<div class="contact">' +
      '<a class="ltr" href="mailto:' + D.email + '">' + D.email + "</a>" +
      '<a class="ltr" href="tel:+201119072800">' + D.phone + "</a>" +
      "<span>" + L(D.place) + "</span>" +
      '<a class="ltr" href="' + D.portfolio.url + '" target="_blank" rel="noopener">' + D.portfolio.label + "</a>" +
      '<a class="ltr" href="' + D.behance.url + '" target="_blank" rel="noopener">' + D.behance.label + "</a>" +
      "</div>";
  }

  /* ---------------- الغلاف ---------------- */
  function renderIntro() {
    $("intro").innerHTML =
      '<p class="eyebrow">' + t("eyebrow") + "</p>" +
      '<h1>' + L(D.name) + "</h1>" +
      '<p class="cv-role">' + L(D.role) + "</p>" +
      '<p class="lead">' + t("lead") + "</p>" +
      '<div class="facts">' + D.facts.map(function (f) {
        return '<span class="fact">' + L(f) + "</span>";
      }).join("") + "</div>" +
      contactHTML() +
      '<div class="actions"><button class="btn btn-primary" type="button" id="startBtn">' + t("start") + "</button></div>";
    $("startBtn").addEventListener("click", function () { go(1); });
  }

  /* ---------------- الأقسام ---------------- */
  function renderSections() {
    var host = $("steps");
    host.innerHTML = SECTIONS.map(function (s) {
      return '<section id="step-' + s.id + '" class="step" hidden>' +
        '<p class="eyebrow">' + L(D.name) + " · " + t("sub") + "</p>" +
        '<h2 class="step-title">' + L(s.title) + "</h2>" +
        '<p class="step-sub">' + L(s.sub) + "</p>" +
        s.body() + "</section>";
    }).join("");
  }

  /* ---------------- الملخص ---------------- */
  function summaryHTML() {
    var exp = D.experience.map(function (x) {
      var meta = (x.org ? L(x.org) + " · " : "") + L(x.period);
      var bl = (x.bullets && x.bullets.length)
        ? '<span class="sum-bullets">' + x.bullets.map(function (bb) { return "• " + L(bb); }).join("<br>") + "</span>"
        : "";
      return '<div class="sum-xp"><b>' + L(x.role) + "</b><span>" + meta + "</span>" + bl + "</div>";
    }).join("");

    var skills = D.skills.map(function (g) {
      return '<div class="skill-group"><h3>' + L(g.label) + '</h3><div class="kw">' +
        g.items.map(function (i) { return "<span>" + L(i) + "</span>"; }).join("") + "</div></div>";
    }).join("");

    var courses = D.courses.map(function (c) {
      var meta = L(c.org) + (c.date ? " · " + L(c.date) : "");
      return '<p class="sum-course"><b>' + L(c.title) + "</b><span>" + meta + "</span></p>";
    }).join("");

    var e = D.education;

    return '<div class="result-head"><div>' +
        '<p class="result-tag">' + t("sumTag") + "</p>" +
        '<h2 class="sum-name">' + L(D.fullName) + "</h2>" +
        '<p class="sum-role">' + L(D.role) + "</p>" +
        '<p class="sum-sub">' + t("sumHead") + "</p>" +
      "</div></div>" +
      '<div class="block"><h3>' + t("sProfile") + "</h3>" +
        D.profile.map(function (p) { return "<p>" + L(p) + "</p>"; }).join("") + "</div>" +
      '<div class="block"><h3>' + t("sExp") + "</h3>" + exp + "</div>" +
      '<div class="block"><h3>' + t("sSkills") + "</h3>" + skills + "</div>" +
      '<div class="block"><h3>' + t("sCourses") + "</h3>" + courses + "</div>" +
      '<div class="block"><h3>' + t("sEdu") + "</h3>" +
        "<p><b>" + L(e.school) + "</b> · " + L(e.period) + "</p>" +
        "<p>" + L(e.dept) + "</p></div>" +
      '<div class="block"><h3>' + t("sContact") + "</h3>" + contactHTML() + "</div>" +
      '<div class="actions">' +
        '<button class="btn btn-primary" type="button" id="copyBtn">' + t("copy") + "</button>" +
        '<button class="btn btn-ghost" type="button" id="printBtn">' + t("print") + "</button>" +
        '<button class="btn btn-ghost" type="button" id="restartBtn">' + t("restart") + "</button>" +
      "</div>";
  }

  function renderResult() {
    var r = $("result");
    r.innerHTML = summaryHTML();
    $("copyBtn").addEventListener("click", copySummary);
    $("printBtn").addEventListener("click", function () { window.print(); });
    $("restartBtn").addEventListener("click", function () { go(0); });
  }

  function plainSummary() {
    var out = [];
    out.push(L(D.fullName));
    out.push(L(D.role));
    out.push([D.email, D.phone, L(D.place)].join(" · "));
    out.push("Portfolio: " + D.portfolio.label + " · Behance: " + D.behance.label);
    out.push("");
    out.push(t("sProfile").toUpperCase());
    D.profile.forEach(function (p) { out.push("- " + L(p)); });
    out.push("");
    out.push(t("sExp").toUpperCase());
    D.experience.forEach(function (x) {
      out.push("- " + L(x.role) + (x.org ? " — " + L(x.org) : "") + " · " + L(x.period));
      (x.bullets || []).forEach(function (b) { out.push("  · " + L(b)); });
    });
    out.push("");
    out.push(t("sSkills").toUpperCase());
    D.skills.forEach(function (g) {
      out.push("- " + L(g.label) + ": " + g.items.map(L).join(", "));
    });
    out.push("");
    out.push(t("sCourses").toUpperCase());
    D.courses.forEach(function (c) {
      out.push("- " + L(c.title) + " — " + L(c.org) + (c.date ? " · " + L(c.date) : ""));
    });
    out.push("");
    out.push(t("sEdu").toUpperCase());
    out.push("- " + L(D.education.school) + " · " + L(D.education.period));
    out.push("  " + L(D.education.dept));
    return out.join("\n");
  }

  function copySummary() {
    var text = plainSummary();
    function done() { toast(t("copied")); }
    function fail() { toast(t("copyFail")); }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text) ? done() : fail(); });
    } else {
      legacyCopy(text) ? done() : fail();
    }
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ---------------- التنقل ---------------- */
  function renderRail() {
    var html = "";
    for (var i = 1; i <= TOTAL; i++) {
      var cls = "rail-step" + (i < state.step ? " done" : "") + (i === state.step ? " current" : "");
      html += '<span class="' + cls + '"><span class="rail-dot">' + (i === TOTAL ? "✓" : i) + '</span><span class="rail-line"></span></span>';
    }
    $("rail").innerHTML = html;
    $("railCount").textContent = t("railCount").replace("{a}", state.step || 1).replace("{b}", TOTAL);
  }

  function go(n) {
    state.step = Math.max(0, Math.min(TOTAL, n));

    $("intro").hidden = state.step !== 0;
    SECTIONS.forEach(function (s, i) {
      var el = $("step-" + s.id);
      if (el) el.hidden = state.step !== s.id;
    });

    var isResult = state.step === TOTAL;
    $("result").hidden = !isResult;
    $("nav").hidden = state.step === 0 || isResult;

    if (state.step > 0) renderRail();
    else { $("rail").innerHTML = ""; $("railCount").textContent = ""; }

    if (state.step > 0 && !isResult) {
      $("navNote").textContent = t("navNote").replace("{a}", state.step).replace("{b}", TOTAL);
      $("nextBtn").textContent = state.step === TOTAL - 1 ? t("last") : t("next");
      $("backBtn").disabled = false;
    }

    if (isResult) {
      /* الملخص بيتبني في كل مرة عشان اللغة */
      if (!state._builtResult) { renderResult(); state._builtResult = true; }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      var u = new URL(location.href);
      if (state.step) u.searchParams.set("step", state.step); else u.searchParams.delete("step");
      if (state.lang === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
      history.replaceState(null, "", u.toString());
    } catch (e) {}
  }

  /* ---------------- اللغة ---------------- */
  function applyLang() {
    var ar = state.lang === "ar";
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.title = ar ? "السيرة الذاتية — محمد مديح" : "Curriculum vitae — Mohamad Madih";
    $("brandSub").textContent = t("sub");
    $("printKind").textContent = t("sub");
    $("foot").textContent = t("foot");
    $("backBtn").textContent = t("back");
    $("nextBtn").textContent = t("next");
    $("langBtn").textContent = ar ? "EN" : "AR";
    $("langBtn").setAttribute("aria-label", ar ? "Switch to English" : "التبديل للعربي");

    renderIntro();
    renderSections();
    state._builtResult = false;
    if (state.step === TOTAL) renderResult();
    if (state.step > 0) renderRail();
    go(state.step);
  }

  /* ---------------- بدء ---------------- */
  $("langBtn").addEventListener("click", function () {
    state.lang = state.lang === "ar" ? "en" : "ar";
    applyLang();
  });

  $("nextBtn").addEventListener("click", function () { go(state.step + 1); });
  $("backBtn").addEventListener("click", function () { go(state.step - 1); });

  document.addEventListener("keydown", function (e) {
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === "ArrowLeft") go(state.step + (document.documentElement.dir === "rtl" ? 1 : -1));
    if (e.key === "ArrowRight") go(state.step + (document.documentElement.dir === "rtl" ? -1 : 1));
  });

  if (qs.get("noanim") === "1") document.documentElement.classList.add("noanim");

  applyLang();
  var startAt = parseInt(qs.get("step"), 10);
  if (startAt > 0) go(startAt);
})();
