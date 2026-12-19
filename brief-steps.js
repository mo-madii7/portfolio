/* =====================================================================
   بريف الخدمات — خطوات فوق ستايل الموقع (معاينة)
   السلوك من سيستم البريف، والشكل من ستايل الموقع.
   ===================================================================== */
(function () {
  "use strict";
  var qs = new URLSearchParams(location.search);
  if (qs.get("solo") === "1") {
    var sec = document.getElementById("pf-brief");
    if (sec) {
      var clone = sec.cloneNode(true);
      document.body.innerHTML = "";
      document.body.appendChild(clone);
      var body = clone.querySelector("#pf-brief-body");
      if (body) { body.style.display = "block"; body.removeAttribute("hidden"); }
      var tog = clone.querySelector(".pf-casetoggle");
      if (tog) { tog.setAttribute("aria-expanded", "true"); tog.style.display = "none"; }
      var wrapT = clone.querySelector(".pf-casetoggle-wrap");
      if (wrapT) wrapT.style.display = "none";
      var cl = clone.querySelector(".pf-collapse-body");
      if (cl) { cl.style.maxHeight = "none"; cl.style.height = "auto"; cl.style.overflow = "visible"; }
    }
  }
  var host = document.getElementById("pf-steps");
  if (!host) return;

  var LS_KEY = "site-services-brief-v1";
  var API = "https://portfolio-deliver.mohamad-madih-20.workers.dev";
  var MAIL = "mohamad.madih.20@gmail.com";

  var L = {
    ar: {
      count: "خطوة {a} من {b}",
      back: "رجوع", next: "التالي", last: "اعرض الملخص",
      send: "ابعت البريف", sending: "بيبعت…",
      sent: "وصل! البريف اتبعت، وهيرد عليك محمد قريب.",
      err: "الإرسال ماقدرش يكمل. جرّب تاني.",
      required: "لسه فاضل: {x}",
      summary: "ملخص البريف", service: "الخدمة", again: "تعديل الإجابات",
      newBrief: "بريف جديد", print: "طباعة الملخص", lang: "EN"
    },
    en: {
      count: "Step {a} of {b}",
      back: "Back", next: "Next", last: "Show the summary",
      send: "Send the brief", sending: "Sending…",
      sent: "Done! The brief was sent, and Mohamad will reply soon.",
      err: "Sending didn't go through. Try again.",
      required: "Still missing: {x}",
      summary: "Brief summary", service: "Service", again: "Edit answers",
      newBrief: "New brief", print: "Print the summary", lang: "عربي"
    }
  };

  var SERVICES = [
    { v: "logo", ar: "هوية بصرية / لوجو", en: "Logo / visual identity" },
    { v: "cover", ar: "غلاف كتاب", en: "Book cover" },
    { v: "social", ar: "تصميم سوشيال ميديا", en: "Social media design" },
    { v: "print", ar: "بروفايلات ومطبوعات", en: "Print & profiles" },
    { v: "video-edit", ar: "مونتاج فيديو", en: "Video editing" },
    { v: "video-shoot", ar: "تصوير فيديو", en: "Video shooting" }
  ];

  function optsOf(list) { return list; }

  var STEPS = [
    {
      id: 1, title: ["الخدمة", "The service"],
      sub: ["اختار الخدمة اللي محتاجها، والأسئلة هتتبني عليها.", "Pick what you need and the questions follow."],
      fields: [{ k: "service", type: "chips", mode: "single", req: true, label: ["الخدمة المطلوبة", "The service"], opts: SERVICES }]
    },
    {
      id: 2, title: ["بياناتك", "Your details"],
      sub: ["مين بيملأ البريف وإزاي نتواصل معاك.", "Who's filling this in and how to reach you."],
      fields: [
        { k: "name", type: "text", req: true, half: true, label: ["اسمك", "Your name"], ph: ["الاسم بالكامل", "Full name"] },
        { k: "contact", type: "text", req: true, half: true, ltr: true, label: ["واتساب أو إيميل", "WhatsApp or email"], ph: ["01xxxxxxxxx / name@mail.com", "01xxxxxxxxx / name@mail.com"] }
      ]
    },

    /* هوية / لوجو */
    {
      id: 3, when: { k: "service", in: ["logo"] },
      title: ["عن النشاط", "About the business"],
      sub: ["اسم النشاط، مجاله، ومين عميله.", "The name, the field, and who it serves."],
      fields: [
        { k: "logoBrand", type: "text", req: true, half: true, label: ["اسم البراند / النشاط", "Brand / business name"], ph: ["الاسم", "The name"] },
        { k: "logoField", type: "text", half: true, label: ["مجال العمل", "Field of work"], ph: ["مطعم، كافيه، متجر…", "restaurant, café, store…"] },
        { k: "logoAbout", type: "textarea", label: ["احكيلي عن النشاط وجمهوره", "About the business and its audience"], ph: ["بيعمل إيه، ومين اللي بيجي له", "What it does, who comes to it"] }
      ]
    },
    {
      id: 4, when: { k: "service", in: ["logo"] },
      title: ["اللوجو والستايل", "Logo & style"],
      sub: ["محتاج إيه بالظبط، والستايل والألوان.", "What you need, the style and the colours."],
      fields: [
        { k: "logoNeed", type: "chips", mode: "single", req: true, label: ["محتاج إيه؟", "What do you need?"], opts: [
          { v: "logo-only", ar: "لوجو بس", en: "Logo only" },
          { v: "full-id", ar: "هوية بصرية كاملة", en: "Full visual identity" }] },
        { k: "logoStyle", type: "text", label: ["ستايل اللوجو المفضل", "Preferred logo style"], ph: ["بسيط، خط عربي، رمز…", "minimal, Arabic type, symbol…"] },
        { k: "logoColors", type: "text", half: true, label: ["ألوان مفضلة", "Preferred colours"], ph: ["أسماء أو أكواد", "Names or codes"] },
        { k: "logoAvoid", type: "text", half: true, label: ["ألوان تتجنبها", "Colours to avoid"], ph: ["فسفوري…", "fluorescent…"] },
        { k: "logoText", type: "text", label: ["النص اللي يظهر في اللوجو (والشعار لو فيه)", "Text to appear in the logo (slogan if any)"], ph: ["الاسم + الشعار", "The name + the slogan"] },
        { k: "logoRefs", type: "textarea", label: ["لوجوهات أو مراجع عاجبانك (لينكات)", "Logos or references you like (links)"], ph: ["لينكات", "Links"] }
      ]
    },

    /* غلاف كتاب */
    {
      id: 5, when: { k: "service", in: ["cover"] },
      title: ["بيانات الكتاب", "The book"],
      sub: ["المؤلف، العنوان، ونوع الكتاب.", "Author, title and kind of book."],
      fields: [
        { k: "coverAuthor", type: "text", req: true, half: true, label: ["اسم المؤلف", "Author name"], ph: ["الاسم", "Name"] },
        { k: "coverTitle", type: "text", req: true, half: true, label: ["عنوان الكتاب", "Book title"], ph: ["العنوان", "Title"] },
        { k: "coverType", type: "chips", mode: "single", label: ["نوع الكتاب", "Book type"], opts: [
          { v: "novel", ar: "رواية / قصة", en: "Novel / story" },
          { v: "academic", ar: "أكاديمي / تعليمي", en: "Academic / educational" },
          { v: "poetry", ar: "شعر / مختارات", en: "Poetry / anthology" },
          { v: "children", ar: "أطفال", en: "Children" },
          { v: "business", ar: "أعمال / تطوير ذات", en: "Business / self-development" },
          { v: "other", ar: "حاجة تانية", en: "Other" }] },
        { k: "coverPages", type: "text", half: true, label: ["عدد الصفحات المتوقع", "Expected page count"], ph: ["٢٤٠", "240"] },
        { k: "coverSize", type: "text", half: true, label: ["مقاس الغلاف (لو معروف)", "Cover size (if known)"], ph: ["A5", "A5"] },
        { k: "coverEdition", type: "text", half: true, label: ["الطبعة وعدد النسخ", "Edition and print run"], ph: ["الأولى — ١٠٠٠ نسخة", "first — 1000 copies"] },
        { k: "coverPaper", type: "text", half: true, label: ["نوع الورق أو التشطيب (لو معروف)", "Paper or finish (if known)"], ph: ["مطفي وسوفت تاتش", "matte, soft touch"] }
      ]
    },
    {
      id: 6, when: { k: "service", in: ["cover"] },
      title: ["عن الكتاب والستايل", "The book & the style"],
      sub: ["ملخص، جمهور، واتجاه فني.", "Summary, audience, art direction."],
      fields: [
        { k: "coverAbout", type: "textarea", req: true, label: ["عن الكتاب (ملخص)", "About the book (summary)"], ph: ["الفكرة في كام سطر", "The idea in a few lines"] },
        { k: "coverAudience", type: "text", label: ["الجمهور المستهدف", "Target audience"], ph: ["مين هيقراه", "Who reads it"] },
        { k: "coverStyle", type: "textarea", label: ["الستايل والاتجاه الفني المطلوب", "Required style and art direction"], ph: ["غامق ودرامي، خط عربي كبير", "dark and dramatic, large Arabic type"] },
        { k: "coverElements", type: "text", label: ["عناصر لازم تظهر", "Visual elements that must be included"], ph: ["رمز، شخصية، مكان", "a symbol, a figure, a place"] }
      ]
    },
    {
      id: 7, when: { k: "service", in: ["cover"] },
      title: ["الألوان والنصوص", "Colours & text"],
      sub: ["الألوان، ونص الغلاف والكعب.", "Colours, and the cover and spine text."],
      fields: [
        { k: "coverColors", type: "text", half: true, label: ["ألوان مفضلة", "Preferred colours"], ph: ["أسماء أو أكواد", "Names or codes"] },
        { k: "coverAvoid", type: "text", half: true, label: ["ألوان تتجنبها", "Colours to avoid"], ph: ["فسفوري", "fluorescent"] },
        { k: "coverFront", type: "textarea", label: ["النص على الغلاف الأمامي", "Text on the front cover"], ph: ["العنوان، اسم المؤلف", "Title, author"] },
        { k: "coverBack", type: "textarea", label: ["النص على الغلاف الخلفي", "Text on the back cover"], ph: ["نبذة، اقتباس", "Blurb, quote"] },
        { k: "coverSpine", type: "text", label: ["النص على الكعب", "Text on the spine"], ph: ["العنوان واسم المؤلف", "Title and author"] },
        { k: "coverLink", type: "text", ltr: true, label: ["لينك الكتاب لو موجود", "Book link (if any)"], ph: ["أمازون / جود ريدز / ملف", "Amazon / Goodreads / a file"] },
        { k: "coverSeries", type: "text", half: true, label: ["جزء من سلسلة؟", "Part of a series?"], ph: ["اسم السلسلة أو رقم الجزء", "Series name or book number"] },
        { k: "coverRefs", type: "textarea", label: ["مراجع وإلهام (لينكات)", "References and inspiration links"], ph: ["لينكات", "Links"] }
      ]
    },

    /* سوشيال */
    {
      id: 8, when: { k: "service", in: ["social"] },
      title: ["الصفحة والمنصات", "Page & platforms"],
      sub: ["اسم الصفحة، المنصات، وعدد التصميمات.", "The page, the platforms, how many designs."],
      fields: [
        { k: "socialPage", type: "text", req: true, half: true, label: ["اسم النشاط / الصفحة", "Business / page name"], ph: ["الاسم", "The name"] },
        { k: "socialField", type: "text", half: true, label: ["مجال العمل", "Field of work"], ph: ["مطعم، عيادة…", "restaurant, clinic…"] },
        { k: "socialPlatforms", type: "chips", mode: "multi", req: true, label: ["المنصات", "Platforms"], opts: [
          { v: "instagram", ar: "إنستجرام", en: "Instagram" },
          { v: "facebook", ar: "فيسبوك", en: "Facebook" },
          { v: "tiktok", ar: "تيك توك", en: "TikTok" },
          { v: "linkedin", ar: "لينكد إن", en: "LinkedIn" },
          { v: "x", ar: "إكس", en: "X" },
          { v: "whatsapp", ar: "واتساب", en: "WhatsApp" }] },
        { k: "socialCount", type: "text", half: true, label: ["عدد التصميمات المطلوبة", "Number of designs needed"], ph: ["٨", "8"] },
        { k: "socialCadence", type: "chips", mode: "single", label: ["مرة واحدة ولا شهري؟", "One-time or monthly?"], opts: [
          { v: "once", ar: "مرة واحدة", en: "One-time" },
          { v: "monthly", ar: "باقة شهرية", en: "Monthly package" }] },
        { k: "socialSizes", type: "chips", mode: "multi", label: ["المقاسات المطلوبة", "Sizes needed"], opts: [
          { v: "1x1", ar: "مربع ١:١", en: "Square 1:1" },
          { v: "4x5", ar: "٤:٥", en: "4:5" },
          { v: "9x16", ar: "ستوري ٩:١٦", en: "Story 9:16" },
          { v: "16x9", ar: "أفقي ١٦:٩", en: "Landscape 16:9" }] },
        { k: "socialLang", type: "chips", mode: "single", label: ["لغة التصميمات", "Design language"], opts: [
          { v: "ar", ar: "عربي", en: "Arabic" },
          { v: "en", ar: "إنجليزي", en: "English" },
          { v: "both", ar: "الاتنين", en: "Both" }] }
      ]
    },
    {
      id: 9, when: { k: "service", in: ["social"] },
      title: ["الهدف والمحتوى", "Goal & content"],
      sub: ["التصميمات بتخدم إيه، والمحتوى جاهز ولا لأ.", "What the designs must do, and whether the content is ready."],
      fields: [
        { k: "socialGoal", type: "textarea", label: ["هدف التصميمات", "Goal of the designs"], ph: ["زيادة الطلبات، إطلاق منتج", "more orders, a product launch"] },
        { k: "socialIdentity", type: "chips", mode: "single", label: ["عندك هوية بصرية جاهزة؟", "Do you have a ready visual identity?"], opts: [
          { v: "yes", ar: "أيوه جاهزة", en: "Yes, ready" },
          { v: "no", ar: "لأ، محتاج هوية", en: "No, I need one" }] },
        { k: "socialTexts", type: "chips", mode: "single", label: ["النصوص والمحتوى جاهزين؟", "Are the texts and content ready?"], opts: [
          { v: "yes", ar: "أيوه", en: "Yes" },
          { v: "no", ar: "لأ", en: "No" },
          { v: "partly", ar: "جزئيًا", en: "Partly" }] },
        { k: "socialRefs", type: "textarea", label: ["حسابات أو تصميمات عاجبانك (لينكات)", "Accounts or designs you like (links)"], ph: ["لينكات", "Links"] }
      ]
    },

    /* مطبوعات */
    {
      id: 10, when: { k: "service", in: ["print"] },
      title: ["نوع المطبوع", "The printed piece"],
      sub: ["إيه اللي هيتطبع، ومقاسه وكميته.", "What's printed, its size and quantity."],
      fields: [
        { k: "printType", type: "chips", mode: "single", req: true, label: ["نوع المطبوع", "Type of print"], opts: [
          { v: "rollup", ar: "رول أب", en: "Roll-up banner" },
          { v: "banner", ar: "بانر", en: "Banner" },
          { v: "cards", ar: "كروت شخصية", en: "Business cards" },
          { v: "flyer", ar: "فلاير / بروشور", en: "Flyer / brochure" },
          { v: "menu", ar: "منيو", en: "Menu" },
          { v: "label", ar: "استيكر منتج", en: "Package label" },
          { v: "shopfront", ar: "واجهة محل", en: "Shop front" },
          { v: "letterhead", ar: "ورق رسمي", en: "Official letterhead" },
          { v: "certificate", ar: "شهادة", en: "Certificate" },
          { v: "other", ar: "حاجة تانية", en: "Other" }] },
        { k: "printOrg", type: "text", req: true, half: true, label: ["اسم النشاط / المؤسسة", "Business / organization name"], ph: ["الاسم", "The name"] },
        { k: "printSize", type: "text", half: true, label: ["المقاس (لو معروف)", "Size (if known)"], ph: ["A4، 85×55", "A4, 85×55"] },
        { k: "printQty", type: "text", half: true, label: ["الكمية", "Quantity"], ph: ["١٠٠٠", "1000"] }
      ]
    },
    {
      id: 11, when: { k: "service", in: ["print"] },
      title: ["المحتوى والملاحظات", "Content & notes"],
      sub: ["المحتوى جاهز ولا لأ، وأي تفاصيل.", "Whether the content is ready, and any details."],
      fields: [
        { k: "printReady", type: "chips", mode: "single", label: ["المحتوى (نص، صور، لوجو) جاهز؟", "Is the content (text, photos, logo) ready?"], opts: [
          { v: "yes", ar: "أيوه", en: "Yes" },
          { v: "no", ar: "لأ", en: "No" },
          { v: "partly", ar: "جزئيًا", en: "Partly" }] },
        { k: "printNotes", type: "textarea", label: ["تفاصيل وملاحظات", "Details and notes"], ph: ["أي حاجة مهمة للمطبوع", "Anything that matters for the print"] }
      ]
    },

    /* مونتاج */
    {
      id: 12, when: { k: "service", in: ["video-edit"] },
      title: ["الفيديو", "The video"],
      sub: ["نوع الفيديو، طول الخام، والطول المطلوب.", "Video type, raw length, final length."],
      fields: [
        { k: "veType", type: "chips", mode: "single", req: true, label: ["نوع الفيديو", "Video type"], opts: [
          { v: "reel", ar: "ريل / فيديو قصير", en: "Reel / short video" },
          { v: "ad", ar: "إعلان", en: "Ad" },
          { v: "youtube", ar: "فيديو يوتيوب", en: "YouTube video" },
          { v: "event", ar: "تغطية حدث", en: "Event coverage" },
          { v: "motion", ar: "انترو موشن جرافيك", en: "Motion graphics intro" },
          { v: "other", ar: "حاجة تانية", en: "Other" }] },
        { k: "veRaw", type: "text", half: true, label: ["طول الخام (تقريبًا)", "Raw footage length (approx.)"], ph: ["٢٠ دقيقة", "20 minutes"] },
        { k: "veFinal", type: "text", half: true, label: ["الطول النهائي المطلوب", "Required final length"], ph: ["٤٥ ثانية", "45 seconds"] },
        { k: "vePlatform", type: "text", label: ["المنصة", "Platform"], ph: ["إنستجرام / يوتيوب", "Instagram / YouTube"] }
      ]
    },
    {
      id: 13, when: { k: "service", in: ["video-edit"] },
      title: ["الستايل", "The style"],
      sub: ["ستايل المونتاج، وإيه اللي لازم يظهر على الشاشة.", "The editing style and what must be on screen."],
      fields: [
        { k: "veStyle", type: "textarea", label: ["ستايل المونتاج أو مراجع (لينكات)", "Editing style or references (links)"], ph: ["لينكات أو وصف", "Links or a description"] },
        { k: "veOnScreen", type: "text", label: ["محتاج إيه على الشاشة؟", "Needed on screen?"], ph: ["نصوص، سبتايتل، لوجو", "Text, subtitles, logo"] }
      ]
    },

    /* تصوير */
    {
      id: 14, when: { k: "service", in: ["video-shoot"] },
      title: ["التصوير", "The shoot"],
      sub: ["هنصوّر إيه، وفين، وإمتى.", "What we shoot, where, and when."],
      fields: [
        { k: "vsWhat", type: "textarea", req: true, label: ["محتاج تصوّر إيه؟", "What do you need filmed?"], ph: ["المكان، المنتج، الناس", "The place, the product, the people"] },
        { k: "vsLocation", type: "text", half: true, label: ["مكان التصوير", "Shooting location"], ph: ["المدينة والمنطقة", "City and area"] },
        { k: "vsDuration", type: "text", half: true, label: ["مدة التصوير المتوقعة", "Expected shoot duration"], ph: ["٤ ساعات", "4 hours"] },
        { k: "vsDate", type: "text", label: ["تاريخ التصوير", "Shooting date"], ph: ["الأسبوع الجاي", "next week"] }
      ]
    },
    {
      id: 15, when: { k: "service", in: ["video-shoot"] },
      title: ["المعدات والتسليم", "Kit & delivery"],
      sub: ["المعدات المطلوبة، واللي هيتسلّم.", "The kit needed and what gets delivered."],
      fields: [
        { k: "vsKit", type: "text", label: ["معدات مطلوبة", "Equipment needed"], ph: ["كاميرا، إضاءة، مايك", "Camera, lights, mic"] },
        { k: "vsDeliver", type: "text", label: ["التسليمات", "Deliverables"], ph: ["فيديو نهائي، خام، صور", "Final video, raw, photos"] },
        { k: "vsNotes", type: "textarea", label: ["أي حاجة تانية", "Anything else"], ph: ["ملاحظات", "Notes"] }
      ]
    }
  ];

  var state = { lang: "ar", step: 1, answers: {} };
  var FIELD = {};
  STEPS.forEach(function (s) { s.fields.forEach(function (f) { FIELD[f.k] = f; }); });

  function T(k) { return L[state.lang][k]; }
  function pick(p) { return state.lang === "ar" ? p[0] : p[1]; }
  function val(k) {
    var v = state.answers[k];
    if (Array.isArray(v)) return v.length ? v : "";
    return v == null ? "" : String(v).trim();
  }
  function labelOf(k, v) {
    var f = FIELD[k];
    if (!f || !f.opts) return v;
    for (var i = 0; i < f.opts.length; i++) if (f.opts[i].v === v) return state.lang === "ar" ? f.opts[i].ar : f.opts[i].en;
    return v;
  }
  function labelsOf(k) {
    var v = state.answers[k];
    if (!v) return [];
    return (Array.isArray(v) ? v : [v]).map(function (x) { return labelOf(k, x); });
  }
  function whenOK(w) {
    if (!w) return true;
    var v = val(w.k);
    var arr = Array.isArray(v) ? v : (v ? [v] : []);
    return arr.some(function (x) { return w.in.indexOf(x) > -1; });
  }
  function vis() { return STEPS.filter(function (s) { return whenOK(s.when); }); }

  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify({ lang: state.lang, answers: state.answers })); } catch (e) {}
  }
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (d && d.answers) { state.answers = d.answers; if (d.lang) state.lang = d.lang; }
    } catch (e) {}
  }

  function mk(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }

  function render() {
    var list = vis();
    host.innerHTML = "";

    var head = mk("div", "bs-head");
    head.appendChild(mk("span", "bs-count", T("count").replace("{a}", state.step).replace("{b}", list.length + 1)));
    var lb = mk("button", "bs-lang pf-pill", T("lang"));
    lb.type = "button";
    lb.addEventListener("click", function () { state.lang = state.lang === "ar" ? "en" : "ar"; save(); render(); });
    head.appendChild(lb);
    host.appendChild(head);

    var rail = mk("div", "bs-rail");
    for (var i = 1; i <= list.length + 1; i++) {
      rail.appendChild(mk("span", "bs-dot" + (i < state.step ? " done" : (i === state.step ? " cur" : ""))));
    }
    host.appendChild(rail);

    if (state.step > list.length) { renderSummary(); return; }

    var def = list[state.step - 1];
    host.appendChild(mk("h3", "bs-title", pick(def.title)));
    host.appendChild(mk("p", "bs-sub", pick(def.sub)));

    var grid = mk("div", "bs-grid");
    var open = false;
    def.fields.forEach(function (f) {
      var wrap = mk("div", "bs-field" + (f.half ? " bs-half" : ""));
      var lab = mk("div", "bs-label", pick(f.label));
      if (f.req) lab.appendChild(mk("span", "bs-req", "*"));
      wrap.appendChild(lab);
      if (f.type === "chips") {
        var box = mk("div", "bs-chips");
        var multi = f.mode !== "single";
        var cur = state.answers[f.k];
        var sel = multi ? (Array.isArray(cur) ? cur.slice() : []) : (cur || "");
        f.opts.forEach(function (o) {
          var b = mk("button", "bs-chip pf-pill", state.lang === "ar" ? o.ar : o.en);
          b.type = "button";
          var on = multi ? sel.indexOf(o.v) > -1 : sel === o.v;
          b.setAttribute("aria-pressed", on ? "true" : "false");
          b.addEventListener("click", function () {
            if (multi) {
              var i2 = sel.indexOf(o.v);
              if (i2 > -1) { sel.splice(i2, 1); b.setAttribute("aria-pressed", "false"); }
              else { sel.push(o.v); b.setAttribute("aria-pressed", "true"); }
              state.answers[f.k] = sel.slice();
            } else {
              sel = (sel === o.v) ? "" : o.v;
              Array.prototype.forEach.call(box.children, function (c) { c.setAttribute("aria-pressed", (c === b && sel) ? "true" : "false"); });
              state.answers[f.k] = sel;
              if (f.k === "service") { save(); render(); return; }
            }
            save();
          });
          box.appendChild(b);
        });
        wrap.appendChild(box);
      } else {
        var inp;
        if (f.type === "textarea") { inp = document.createElement("textarea"); inp.rows = 3; }
        else { inp = document.createElement("input"); inp.type = "text"; if (f.ltr) inp.classList.add("ltr"); }
        inp.id = "bf-" + f.k;
        inp.placeholder = pick(f.ph || ["", ""]);
        inp.value = val(f.k) || "";
        inp.addEventListener("input", function () { state.answers[f.k] = inp.value; save(); inp.classList.remove("bs-bad"); });
        wrap.appendChild(inp);
      }
      if (f.half) { grid.appendChild(wrap); open = grid.children.length % 2 === 1; if (!open) { host.appendChild(grid); grid = mk("div", "bs-grid"); } }
      else { if (grid.children.length) { host.appendChild(grid); grid = mk("div", "bs-grid"); } host.appendChild(wrap); }
    });
    if (grid.children.length) host.appendChild(grid);

    var err = mk("p", "bs-err"); err.id = "bs-err";
    host.appendChild(err);

    var nav = mk("div", "bs-nav");
    var back = mk("button", "bs-btn pf-pill", T("back")); back.type = "button";
    back.addEventListener("click", function () {
      if (state.step > 1) { state.step--; render(); }
    });
    var nxt = mk("button", "bs-btn primary pf-pill pf-pill-ink", state.step === list.length ? T("last") : T("next")); nxt.type = "button";
    nxt.addEventListener("click", next);
    if (state.step > 1) nav.appendChild(back);
    nav.appendChild(nxt);
    host.appendChild(nav);
  }

  function next() {
    var list = vis();
    var def = list[state.step - 1];
    var missing = [];
    var firstBad = null;
    def.fields.forEach(function (f) {
      if (!f.req) return;
      var v = val(f.k);
      var ok = Array.isArray(v) ? v.length > 0 : v !== "";
      if (f.k === "contact" && ok) {
        var s = String(v);
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) || s.replace(/[^0-9]/g, "").length >= 8;
      }
      if (!ok) { missing.push(pick(f.label)); if (!firstBad) firstBad = f.k; }
    });
    if (missing.length) {
      var err = document.getElementById("bs-err");
      if (err) err.textContent = T("required").replace("{x}", missing.join(state.lang === "ar" ? "، " : ", "));
      if (firstBad) {
        var n = document.getElementById("bf-" + firstBad);
        if (n) { n.classList.add("bs-bad"); n.focus(); n.scrollIntoView({ block: "center", behavior: "smooth" }); }
      }
      return;
    }
    state.step++;
    save();
    render();
    host.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function summaryRows() {
    var list = vis();
    var out = [];
    list.forEach(function (s) {
      var rows = [];
      s.fields.forEach(function (f) {
        if (f.k === "service") return;
        var v = f.type === "chips" ? labelsOf(f.k).join("، ") : val(f.k);
        if (!v) return;
        rows.push(pick(f.label) + ": " + v);
      });
      if (rows.length) out.push({ title: pick(s.title), rows: rows });
    });
    return out;
  }

  function renderSummary() {
    host.appendChild(mk("h3", "bs-title", T("summary")));
    var box = mk("div", "bs-summary");
    summaryRows().forEach(function (g) {
      var b = mk("div", "bs-block");
      b.appendChild(mk("h4", null, g.title));
      g.rows.forEach(function (r) { b.appendChild(mk("p", null, r)); });
      box.appendChild(b);
    });
    host.appendChild(box);

    var nav = mk("div", "bs-nav");
    var send = mk("button", "bs-btn primary pf-pill pf-pill-ink", T("send")); send.type = "button";
    var again = mk("button", "bs-btn pf-pill", T("again")); again.type = "button";
    var fresh = mk("button", "bs-btn pf-pill", T("newBrief")); fresh.type = "button";
    var status = mk("p", "bs-status");
    send.addEventListener("click", function () { sendBrief(send, status); });
    again.addEventListener("click", function () { state.step = 1; render(); });
    fresh.addEventListener("click", function () {
      state.answers = {}; state.step = 1;
      try { localStorage.removeItem(LS_KEY); } catch (e) {}
      render();
    });
    nav.appendChild(send); nav.appendChild(again); nav.appendChild(fresh);
    host.appendChild(nav);
    host.appendChild(status);
  }

  function buildFD() {
    var fd = new FormData();
    fd.append("نوع الخدمة", val("service") ? labelOf("service", val("service")) : "بريف خدمة");
    fd.append("الاسم", val("name"));
    fd.append("وسيلة التواصل", val("contact"));
    vis().forEach(function (s) {
      s.fields.forEach(function (f) {
        if (f.k === "name" || f.k === "contact" || f.k === "service") return;
        var v = f.type === "chips" ? labelsOf(f.k).join("، ") : val(f.k);
        if (v) fd.append(f.label[0], v);
      });
    });
    fd.append("_template", "table");
    fd.append("_captcha", "false");
    fd.append("_subject", "بريف خدمة: " + (labelOf("service", val("service")) || "") + " — " + (val("name") || ""));
    fd.append("_honey", "");
    return fd;
  }

  function sendBrief(btn, status) {
    btn.disabled = true;
    status.textContent = T("sending");
    var fd = buildFD();
    function ok() { btn.textContent = T("sent"); status.textContent = T("sent"); }
    function fail() { btn.disabled = false; status.textContent = T("err"); }
    fetch(API + "/api/brief", { method: "POST", body: fd })
      .then(function (r) { if (!r.ok) throw new Error("bad"); return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error("bad"); ok(); })
      .catch(function () {
        fetch("https://formsubmit.co/ajax/" + MAIL, { method: "POST", headers: { "Accept": "application/json" }, body: fd })
          .then(function (r) { if (!r.ok) throw new Error("bad"); return r.json(); })
          .then(ok).catch(fail);
      });
  }

  load();
  if (qs.get("lang") === "en") state.lang = "en";
  if (qs.get("service")) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].v === qs.get("service")) state.answers.service = qs.get("service");
  }
  if (qs.get("step")) {
    var n = parseInt(qs.get("step"), 10);
    if (n >= 1 && n <= vis().length + 1) state.step = n;
  }
  if (qs.get("demo") === "1") {
    state.answers.service = qs.get("service") || "cover";
    state.answers.name = "سارة منصور"; state.answers.contact = "sara@example.com";
    state.answers.coverAuthor = "أحمد فؤاد"; state.answers.coverTitle = "الطريق الآخر";
    state.answers.coverType = "novel"; state.answers.coverPages = "٢٤٠"; state.answers.coverSize = "A5";
    state.answers.coverEdition = "الأولى — ١٠٠٠ نسخة"; state.answers.coverAbout = "رواية عن العودة بعد سنين غياب.";
    state.step = vis().length + 1;
  }
  render();
})();
