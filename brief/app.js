/* =====================================================================
   بريف الهوية والمحتوى — مطعم الصمود
   نموذج تفاعلي: أسئلة بالعربي والإنجليزي، خطوات، حفظ تلقائي، وتصدير.
   الشكل والهوية في brand.css + styles.css.
   ===================================================================== */
(function () {
  "use strict";

  var LS_KEY = "alsumoud-brief-v1";
  var VERSION = 1;

  /* ---------------- نصوص الواجهة ---------------- */
  var UI = {
    ar: {
      brandSub: "بريف الهوية والمحتوى",
      eyebrow: "بريف هوية ومحتوى",
      introTitle: "خلّينا نعرف المطعم قبل ما نرسمه.",
      introLead: "جاوب على الأسئلة دي في ٥ دقايق. إجاباتك هي اللي بتحدد الستايل والاتجاه البصري والرؤية اللي الشغل هيتبنى عليها. كل ما كانت أدق، كل ما الشغل طلع أدق.",
      facts: ["<b>٦</b> خطوات", "<b>٥</b> دقايق", "بيتحفظ تلقائي", "بيتبعت لما تدوس ابعت"],
      start: "ابدأ البريف",
      importBtn: "استيراد بريف محفوظ",
      resumeText: "عندك بريف محفوظ على الجهاز ده — تحب تكمّل ولا تبدأ من الأول؟",
      resumeBtn: "كمّل من حيث وقفت",
      restartBtn: "ابدأ من الأول",
      back: "رجوع",
      next: "التالي",
      last: "اعرض النتيجة",
      navNote: "خطوة {a} من {b}",
      railCount: "خطوة {a} من {b}",
      foot: "إجاباتك بتتحفظ على جهازك، والبريف بيتبعت لنا لما تدوس «ابعت البريف»",
      required: "لسه فاضل: {x}",
      minOne: "اختار على الأقل واحد.",
      saved: "اتحفظ",
      copied: "الملخص اتنسخ",
      copyFail: "مش عارف أنسخ — اختار النص وانسخه بإيدك.",
      imported: "البريف اتحمّل",
      importErr: "الملف مش مقروء أو مش بريف محفوظ من الفورم ده.",
      resultTag: "بطاقة التوجه",
      sDirection: "التوجه في سطر",
      sPersonality: "شخصية المكان",
      sAudience: "الجمهور والمناسبة",
      sVisual: "الاتجاه البصري",
      sStyle: "الستايل والخطوط",
      sColors: "الألوان",
      sPlatforms: "المنصات والمحتوى",
      sVision: "الهدف والرؤية",
      sNotes: "ملاحظات وقيود",
      sMeta: "البيانات",
      send: "ابعت البريف",
      sending: "بيبعت…",
      sent: "وصل! البريف اتبعت، وهيرد عليك محمد قريب.",
      sendErr: "الإرسال ماقدرش يكمل. جرّب تاني، أو نزّل الـ JSON وابعته على واتساب.",
      download: "تنزيل البريف (JSON)",
      print: "تنزيل ملخص PDF",
      copy: "نسخ الملخص",
      edit: "تعديل الإجابات",
      fresh: "بريف جديد",
      avoid: "تجنّب",
      prefer: "ألوان مفضلة",
      budgetOpen: "لسه محددتش، مفتوح للاقتراحات",
      budget: "الميزانية المتاحة (اختياري)",
      egp: "ج.م",
      pickBudget: "اختار ميزانيتك",
      open: "مفتوح",
      balanced: "متوازن",
      leans: "أقرب لـ",
      dash: "—",
      date: "التاريخ",
      yes: "أيوه",
      no: "لأ"
    },
    en: {
      brandSub: "Identity & content brief",
      eyebrow: "Identity & content brief",
      introTitle: "Let's know the restaurant before we draw it.",
      introLead: "Five minutes, six steps. Your answers set the style, the visual direction and the vision the work is built on. The sharper your answers, the sharper the work.",
      facts: ["<b>6</b> steps", "<b>5</b> minutes", "Autosaved", "Sends when you press send"],
      start: "Start the brief",
      importBtn: "Import a saved brief",
      resumeText: "You have a saved brief on this device. Continue it or start fresh?",
      resumeBtn: "Continue where I stopped",
      restartBtn: "Start fresh",
      back: "Back",
      next: "Next",
      last: "Show the result",
      navNote: "Step {a} of {b}",
      railCount: "Step {a} of {b}",
      foot: "Your answers stay on your device, and the brief is sent when you press Send",
      required: "Still missing: {x}",
      minOne: "Pick at least one.",
      saved: "Saved",
      copied: "Summary copied",
      copyFail: "Couldn't copy — select the text and copy it manually.",
      imported: "Brief loaded",
      importErr: "That file isn't readable or isn't a brief saved from this form.",
      resultTag: "The direction card",
      sDirection: "Direction in one line",
      sPersonality: "The place's character",
      sAudience: "Audience & occasion",
      sVisual: "Visual direction",
      sStyle: "Style & typography",
      sColors: "Colours",
      sPlatforms: "Platforms & content",
      sVision: "Goal & vision",
      sNotes: "Notes & constraints",
      sMeta: "Details",
      send: "Send the brief",
      sending: "Sending…",
      sent: "Done! The brief was sent, and Mohamad will reply soon.",
      sendErr: "Sending didn't go through. Try again, or download the JSON and send it on WhatsApp.",
      download: "Download brief (JSON)",
      print: "Download summary PDF",
      copy: "Copy the summary",
      edit: "Edit answers",
      fresh: "New brief",
      avoid: "Avoid",
      prefer: "Preferred colours",
      budgetOpen: "Not decided yet, open to suggestions",
      budget: "Available budget (optional)",
      egp: "EGP",
      pickBudget: "Pick your budget",
      open: "Open",
      balanced: "Balanced",
      leans: "Leans",
      dash: "—",
      date: "Date",
      yes: "Yes",
      no: "No"
    }
  };

  function t(key) {
    var v = UI[state.lang][key];
    return v == null ? key : v;
  }

  /* ---------------- الأسئلة ---------------- */
  var STEPS = [
    {
      id: 1,
      title: ["البيانات", "The basics"],
      sub: ["مين بيملأ البريف، واسم المطعم، ونوع المطبخ.", "Who's filling this, the restaurant's name and its cuisine."],
      fields: [
        { k: "name", type: "text", req: true, half: true,
          label: ["اسمك", "Your name"], ph: ["اسمك بالكامل", "Your full name"] },
        { k: "contact", type: "text", req: true, half: true, ltr: true,
          label: ["رقم واتساب أو إيميل", "WhatsApp number or email"],
          ph: ["01xxxxxxxxx / name@mail.com", "01xxxxxxxxx / name@mail.com"] },
        { k: "restaurant", type: "text", req: true, half: true, value: "مطعم الصمود",
          label: ["اسم المطعم", "Restaurant name"], ph: ["اسم المطعم", "The restaurant's name"] },
        { k: "city", type: "text", req: true, half: true,
          label: ["المدينة", "City"], ph: ["مثال: مسقط", "e.g. Muscat"] },
        { k: "cuisine", type: "chips", mode: "multi",
          label: ["نوع المطبخ", "Cuisine"],
          opts: [
            { v: "yemeni", ar: "يمني", en: "Yemeni" },
            { v: "omani", ar: "عماني", en: "Omani" },
            { v: "turkish", ar: "تركي", en: "Turkish" },
            { v: "grill", ar: "مشاوي", en: "Grill" },
            { v: "seafood", ar: "بحري", en: "Seafood" },
            { v: "sweets", ar: "حلويات", en: "Sweets" },
            { v: "coffee", ar: "قهوة", en: "Coffee" },
            { v: "breakfast", ar: "فطار", en: "Breakfast" }
          ] },
        { k: "deadline", type: "text",
          label: ["موعد التسليم المطلوب", "Required deadline"],
          ph: ["مثال: آخر الشهر", "e.g. end of the month"] },
        { k: "budget", type: "budget" }
      ]
    },
    {
      id: 2,
      title: ["المطعم والهوية الحالية", "The place & its current identity"],
      sub: ["حكاية المكان، أشهر أطباقه، فروعه، والهوية اللي شغالة دلوقتي.", "The story, the signature dishes, the branches, and the identity you run today."],
      fields: [
        { k: "about", type: "textarea", req: true,
          label: ["احكيلي عن المطعم في سطرين", "Tell me about the restaurant"],
          ph: ["بقالكم قد إيه، إيه طبيعه المكان، وإيه اللي الناس بتيجي عشانه", "How long you've been open, the place's feel, what people come for"] },
        { k: "dishes", type: "textarea", req: true,
          label: ["أشهر الأطباق اللي الناس بتيجي عشانها", "The dishes people come for"],
          ph: ["أشهر ٣–٥ أطباق، وأي طبق تفتخر بيه", "Your top 3–5 dishes, and the one you're proudest of"] },
        { k: "branches", type: "text", half: true,
          label: ["عدد الفروع وأماكنها", "Branches and locations"],
          ph: ["مثال: فرعين — الخوير والسيب", "e.g. two branches — Al Khuwair and Al Seeb"] },
        { k: "newBranch", type: "text", half: true,
          label: ["في فرع جديد جاي؟", "A new branch coming?"],
          ph: ["لو أيوه، فين وإمتى", "If yes, where and when"] },
        { k: "currentId", type: "select",
          label: ["الهوية الحالية (لوجو وألوان)", "The current identity (logo & colours)"],
          opts: [
            { v: "good", ar: "كاملة ومرضية", en: "Complete and we're happy with it" },
            { v: "needs-work", ar: "موجودة ومحتاجة تطوير", en: "Exists but needs developing" },
            { v: "weak", ar: "ضعيفة أو مفيش هوية واضحة", en: "Weak or no clear identity" }
          ] },
        { k: "idDislike", type: "textarea",
          label: ["إيه اللي مش عاجبك في الهوية الحالية؟", "What don't you like about it?"],
          ph: ["ألوان، لوجو، شكل البوستات، إن مفيش ثبات…", "Colours, logo, the posts' look, no consistency…"] }
      ]
    },
    {
      id: 3,
      title: ["الجمهور والمنافسين", "Audience & competitors"],
      sub: ["مين بيقعد على الترابيزة، وإمتى، ومين اللي بينافسكم.", "Who sits at the table, when, and who you compete with."],
      fields: [
        { k: "audience", type: "chips", mode: "multi",
          label: ["مين جمهوركم؟", "Who is your audience?"],
          opts: [
            { v: "families", ar: "عائلات", en: "Families" },
            { v: "youth", ar: "شباب", en: "Young people" },
            { v: "students", ar: "طلاب", en: "Students" },
            { v: "workers", ar: "موظفين", en: "Professionals" },
            { v: "tourists", ar: "سياح", en: "Tourists" },
            { v: "neighborhood", ar: "سكان الحي", en: "Neighbourhood" },
            { v: "delivery", ar: "توصيل", en: "Delivery" },
            { v: "yemeni-community", ar: "الجالية اليمنية", en: "Yemeni community" }
          ] },
        { k: "occasions", type: "chips", mode: "multi",
          label: ["أهم الأوقات والمناسبات", "Key times & occasions"],
          opts: [
            { v: "lunch", ar: "غداء عائلي", en: "Family lunch" },
            { v: "dinner", ar: "عشا وسهرة", en: "Dinner & late night" },
            { v: "ramadan", ar: "فطار رمضان", en: "Ramadan iftar" },
            { v: "gatherings", ar: "عزايم ومناسبات", en: "Gatherings" },
            { v: "delivery-peak", ar: "ذروة التوصيل", en: "Delivery peaks" },
            { v: "tourism", ar: "موسم سياحي", en: "Tourist season" }
          ] },
        { k: "priceLevel", type: "chips", mode: "single",
          label: ["الفئة السعرية", "Price level"],
          opts: [
            { v: "economy", ar: "اقتصادي", en: "Affordable" },
            { v: "mid", ar: "متوسط", en: "Mid-range" },
            { v: "premium", ar: "راقي", en: "Premium" }
          ] },
        { k: "competitors", type: "textarea",
          label: ["منافسين في نفس المجال", "Competitors in the same space"],
          ph: ["أسماء أو حسابات", "Names or accounts"] },
        { k: "edge", type: "textarea",
          label: ["إيه اللي بيميزكم عنهم؟", "What sets you apart?"],
          ph: ["الأكل، الضيافة، الطعم الأصلي، السعر، المكان…", "The food, hospitality, authentic taste, price, the place…"] },
        { k: "currentFeeling", type: "text",
          label: ["الناس بتوصف المطعم بكلمة إيه دلوقتي؟", "What word do people use for the place now?"],
          ph: ["لو تعرف كلمة واحدة بتتكرر في الكومنتات", "If one word repeats in the comments"] }
      ]
    },
    {
      id: 4,
      title: ["الستايل والاتجاه البصري", "Style & visual direction"],
      sub: ["الشكل اللي في دماغكم: عاجبكم إيه، ومش عاجبكم إيه، والشريط بيوضح الميل ناحية فين.", "The look in your head: what you like, what you don't, and the sliders show which way it leans."],
      fields: [
        { k: "styleLike", type: "chips", mode: "multi",
          label: ["ستايل بصري عاجبكم", "A visual style you like"],
          opts: [
            { v: "luxury", ar: "فخم وذهبي", en: "Luxurious & gold" },
            { v: "heritage", ar: "تراثي يمني", en: "Yemeni heritage" },
            { v: "modern", ar: "عصري ونظيف", en: "Modern & clean" },
            { v: "warm", ar: "دافئ وبيتي", en: "Warm & homely" },
            { v: "street", ar: "جريء وشوارع", en: "Bold & street" },
            { v: "minimal", ar: "مينيمال", en: "Minimal" },
            { v: "photo", ar: "فوتوغرافي واقعي", en: "Real photography" },
            { v: "dark", ar: "غامق ودرامي", en: "Dark & dramatic" }
          ] },
        { k: "axes", type: "axes",
          label: ["الاتجاه", "Direction"],
          axes: [
            { k: "axDetail", a: ["بسيط", "Simple"], b: ["مفصّل", "Detailed"] },
            { k: "axHeritage", a: ["تراثي", "Heritage"], b: ["عصري", "Modern"] },
            { k: "axCalm", a: ["هادي", "Calm"], b: ["جسور", "Bold"] },
            { k: "axPhoto", a: ["صور واقعية", "Real photos"], b: ["رسومات", "Illustration"] }
          ] },
        { k: "colorFams", type: "chips", mode: "multi",
          label: ["عائلة الألوان", "Colour families"],
          opts: [
            { v: "earth", ar: "ترابية", en: "Earthy" },
            { v: "warm", ar: "دافئة", en: "Warm" },
            { v: "gold", ar: "ذهبي / فاخر", en: "Gold / luxury" },
            { v: "navy", ar: "كحلي", en: "Navy" },
            { v: "green", ar: "أخضر", en: "Green" },
            { v: "mono", ar: "أبيض وأسود", en: "Black & white" },
            { v: "vivid", ar: "جريئة / مشبعة", en: "Bold / saturated" }
          ] },
        { k: "colorsPrefer", type: "text",
          label: ["ألوان معينة في دماغكم", "Specific colours in mind"],
          ph: ["أسماء أو أكواد — مثال: عنابي، #7A1F2B", "Names or codes — e.g. burgundy, #7A1F2B"] },
        { k: "colorsAvoid", type: "text",
          label: ["ألوان تجنّبوها", "Colours to avoid"],
          ph: ["مثال: ألوان فسفورية", "e.g. fluorescent colours"] },
        { k: "typeStyles", type: "chips", mode: "multi",
          label: ["اتجاه الخطوط", "Typography direction"],
          opts: [
            { v: "arabic-heritage", ar: "خط عربي تراثي", en: "Heritage Arabic" },
            { v: "arabic-modern", ar: "عربي حديث", en: "Modern Arabic" },
            { v: "latin-geo", ar: "لاتيني هندسي", en: "Geometric Latin" },
            { v: "serif", ar: "سيريف كلاسيكي", en: "Classic serif" }
          ] },
        { k: "mustInclude", type: "text",
          label: ["عناصر لازم تظهر", "Elements that must appear"],
          ph: ["الشعار، الأكل، البخار، الضيافة، الدلة…", "The logo, the food, steam, hospitality, the dallah…"] },
        { k: "refs", type: "textarea",
          label: ["مراجع بتحبوها", "References you like"],
          ph: ["حسابات أو مطاعم شايفين شكلها حلو", "Accounts or restaurants whose look you like"] },
        { k: "avoidList", type: "textarea",
          label: ["حاجات ممنوعة أو مش عاجباكم", "Things to avoid"],
          ph: ["ستايلات، ألوان، كليشيهات، حاجات بتضايقكم", "Styles, colours, clichés, things that put you off"] }
      ]
    },
    {
      id: 5,
      title: ["المنصات والمحتوى", "Platforms & content"],
      sub: ["الشغل هينزل فين، وإيه اللي محتاجينه منه.", "Where the work will live, and what it needs to do."],
      fields: [
        { k: "platforms", type: "chips", mode: "multi", req: true,
          label: ["المنصات", "Platforms"],
          opts: [
            { v: "instagram", ar: "إنستجرام", en: "Instagram" },
            { v: "tiktok", ar: "تيك توك", en: "TikTok" },
            { v: "facebook", ar: "فيسبوك", en: "Facebook" },
            { v: "whatsapp", ar: "واتساب", en: "WhatsApp" },
            { v: "snap", ar: "سناب شات", en: "Snapchat" },
            { v: "maps", ar: "خرائط جوجل", en: "Google Maps" },
            { v: "menu", ar: "منيو", en: "Menu" },
            { v: "signage", ar: "لافتة وواجهة", en: "Signage" },
            { v: "packaging", ar: "تغليف وتيك أواي", en: "Packaging & takeaway" },
            { v: "delivery-apps", ar: "تطبيقات التوصيل", en: "Delivery apps" }
          ] },
        { k: "contentTypes", type: "chips", mode: "multi",
          label: ["أنواع المحتوى المطلوب", "Content you need"],
          opts: [
            { v: "dishes", ar: "صور أطباق", en: "Dish photos" },
            { v: "reels", ar: "ريلز", en: "Reels" },
            { v: "stories", ar: "ستوري", en: "Stories" },
            { v: "offers", ar: "عروض وإعلانات", en: "Offers & ads" },
            { v: "place", ar: "تصوير المكان", en: "The place" },
            { v: "team", ar: "الفريق", en: "The team" },
            { v: "menu-design", ar: "تصميم المنيو", en: "Menu design" },
            { v: "identity", ar: "هوية ولوجو", en: "Identity & logo" }
          ] },
        { k: "goals", type: "chips", mode: "multi", req: true,
          label: ["أهدافكم من المحتوى", "Your content goals"],
          opts: [
            { v: "orders", ar: "زيادة الطلبات", en: "More orders" },
            { v: "awareness", ar: "وعي بالبراند", en: "Brand awareness" },
            { v: "food", ar: "إبراز الأكل", en: "Show the food" },
            { v: "new-branch", ar: "افتتاح فرع جديد", en: "A new branch launch" },
            { v: "premium", ar: "رفع صورة المكان", en: "Lift how the place looks" },
            { v: "loyalty", ar: "ولاء العملاء", en: "Customer loyalty" },
            { v: "competition", ar: "منافسة أقوى", en: "Compete harder" }
          ] },
        { k: "cadence", type: "chips", mode: "single",
          label: ["حجم الشغل", "Scope"],
          opts: [
            { v: "campaign", ar: "حملة واحدة", en: "One campaign" },
            { v: "monthly", ar: "باقة شهرية", en: "Monthly package" },
            { v: "ongoing", ar: "محتوى مستمر", en: "Ongoing content" }
          ] },
        { k: "goalText", type: "textarea",
          label: ["أهم حاجة الشغل ده يحققها", "The one thing this work must achieve"],
          ph: ["مثال: الناس تشوف الأكل وتطلب منه", "e.g. people see the food and order it"] },
        { k: "vision", type: "textarea",
          label: ["رؤية المطعم في سطرين", "The restaurant's vision in two lines"],
          ph: ["شايفين المكان فين بعد سنتين؟", "Where do you see the place in two years?"] },
        { k: "constraints", type: "text",
          label: ["أي قيود أو حاجات إجبارية؟", "Any constraints or must-haves?"],
          ph: ["ألوان إجبارية، لوجو لازم يفضل، شروط من جهة معينة…", "Fixed colours, a logo that must stay, a partner's rules…"] }
      ]
    }
  ];

  /* ---------------- الحالة ---------------- */
  var state = { lang: "ar", step: 0, answers: {} };
  var TOTAL_STEPS = STEPS.length + 1; /* 5 خطوات + النتيجة */

  var $ = function (id) { return document.getElementById(id); };

  function dig(n) {
    if (state.lang !== "ar") return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }

  function fmt(s, a, b) {
    return s.replace("{a}", dig(a)).replace("{b}", dig(b)).replace("{x}", a);
  }

  function pick(pair) {
    return state.lang === "ar" ? pair[0] : pair[1];
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function toast(msg) {
    var box = $("toast");
    box.textContent = msg;
    box.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { box.classList.remove("show"); }, 2200);
  }

  /* ---------------- الحفظ ---------------- */
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({
          v: VERSION, lang: state.lang, step: state.step, answers: state.answers, at: Date.now()
        }));
      } catch (e) {}
    }, 350);
  }

  function loadSaved() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || typeof d !== "object" || !d.answers) return null;
      return d;
    } catch (e) { return null; }
  }

  function hasContent() {
    var a = state.answers;
    for (var k in a) {
      if (!Object.prototype.hasOwnProperty.call(a, k)) continue;
      var v = a[k];
      if (Array.isArray(v) ? v.length : (v != null && String(v).trim() !== "")) return true;
    }
    return false;
  }

  /* ---------------- نصوص الواجهة الثابتة ---------------- */
  function applyShell() {
    $("brandSub").textContent = t("brandSub");
    $("introEyebrow").textContent = t("eyebrow");
    $("introTitle").textContent = t("introTitle");
    $("introLead").textContent = t("introLead");
    $("introFacts").innerHTML = t("facts").map(function (f) { return '<span class="fact">' + f + "</span>"; }).join("");
    $("startBtn").textContent = t("start");
    $("importBtn").textContent = t("importBtn");
    $("resumeText").textContent = t("resumeText");
    $("resumeBtn").textContent = t("resumeBtn");
    $("restartBtn").textContent = t("restartBtn");
    $("backBtn").textContent = t("back");
    $("foot").textContent = t("foot");
    $("printKind").textContent = t("brandSub");
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    $("langBtn").textContent = state.lang === "ar" ? "EN" : "عربي";
  }

  /* ---------------- الشريط ---------------- */
  function renderRail() {
    var rail = $("rail");
    rail.innerHTML = "";
    for (var i = 1; i <= TOTAL_STEPS; i++) {
      var wrap = el("div", "rail-step" + (i < state.step ? " done" : "") + (i === state.step ? " current" : ""));
      wrap.appendChild(el("span", "rail-dot", dig(i)));
      wrap.appendChild(el("span", "rail-line"));
      rail.appendChild(wrap);
    }
    var count = $("railCount");
    count.textContent = state.step >= 1 && state.step <= TOTAL_STEPS
      ? fmt(t("railCount"), state.step, TOTAL_STEPS) : "";
  }

  /* ---------------- حقول ---------------- */
  function fieldValue(k) {
    var v = state.answers[k];
    return v == null ? "" : v;
  }

  function setVal(k, v) {
    state.answers[k] = v;
    save();
  }

  function makeText(f) {
    var wrap = el("div", "field");
    var lab = el("label");
    lab.textContent = pick(f.label);
    if (f.req) { var s = el("span", "req", "*"); lab.appendChild(s); }
    var id = "f-" + f.k;
    lab.setAttribute("for", id);
    wrap.appendChild(lab);

    var input;
    if (f.type === "textarea") {
      input = document.createElement("textarea");
      input.rows = 3;
    } else {
      input = document.createElement("input");
      input.type = "text";
      if (f.ltr) input.classList.add("ltr");
    }
    input.id = id;
    input.name = f.k;
    input.placeholder = pick(f.ph || ["", ""]);
    input.value = fieldValue(f.k);
    input.addEventListener("input", function () { setVal(f.k, input.value); input.classList.remove("bad"); });
    wrap.appendChild(input);
    return wrap;
  }

  function makeSelect(f) {
    var wrap = el("div", "field");
    var lab = el("label");
    lab.textContent = pick(f.label);
    var id = "f-" + f.k;
    lab.setAttribute("for", id);
    wrap.appendChild(lab);

    var sel = document.createElement("select");
    sel.id = id;
    var opt0 = document.createElement("option");
    opt0.value = "";
    opt0.textContent = state.lang === "ar" ? "اختار…" : "Choose…";
    sel.appendChild(opt0);
    f.opts.forEach(function (o) {
      var op = document.createElement("option");
      op.value = o.v;
      op.textContent = state.lang === "ar" ? o.ar : o.en;
      sel.appendChild(op);
    });
    sel.value = fieldValue(f.k) || "";
    sel.addEventListener("change", function () { setVal(f.k, sel.value); });
    wrap.appendChild(sel);
    return wrap;
  }

  function makeChips(f) {
    var wrap = el("div", "field");
    var lab = el("div", "field-label");
    lab.textContent = pick(f.label);
    if (f.req) { var s = el("span", "req", "*"); lab.appendChild(s); }
    wrap.appendChild(lab);

    var box = el("div", "chips");
    var cur = state.answers[f.k];
    var multi = f.mode !== "single";
    var selected = multi ? (Array.isArray(cur) ? cur.slice() : []) : (cur || "");

    f.opts.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = state.lang === "ar" ? o.ar : o.en;
      var on = multi ? selected.indexOf(o.v) > -1 : selected === o.v;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.addEventListener("click", function () {
        if (multi) {
          var i = selected.indexOf(o.v);
          if (i > -1) { selected.splice(i, 1); b.setAttribute("aria-pressed", "false"); }
          else {
            if (f.max && selected.length >= f.max) { toast(state.lang === "ar" ? "أقصى عدد " + dig(f.max) : "Up to " + f.max); return; }
            selected.push(o.v); b.setAttribute("aria-pressed", "true");
          }
          setVal(f.k, selected.slice());
        } else {
          selected = (selected === o.v) ? "" : o.v;
          Array.prototype.forEach.call(box.children, function (c) {
            c.setAttribute("aria-pressed", c === b && selected ? "true" : "false");
          });
          setVal(f.k, selected);
        }
        box.classList.remove("bad");
      });
      box.appendChild(b);
    });
    wrap.appendChild(box);
    return wrap;
  }

  function axisWord(axis, v) {
    var a = state.lang === "ar" ? axis.a[0] : axis.a[1];
    var b = state.lang === "ar" ? axis.b[0] : axis.b[1];
    if (v <= 18) return a;
    if (v <= 42) return t("leans") + " " + a;
    if (v < 58) return t("balanced");
    if (v < 82) return t("leans") + " " + b;
    return b;
  }

  function makeAxes(f) {
    var wrap = el("div", "field");
    var lab = el("div", "field-label");
    lab.textContent = pick(f.label);
    wrap.appendChild(lab);

    var box = el("div", "axes-box");
    f.axes.forEach(function (ax) {
      var row = el("div", "axis");
      var head = el("div", "axis-head");
      var word = el("span", "axis-word");
      head.appendChild(word);
      row.appendChild(head);

      var inp = document.createElement("input");
      inp.type = "range";
      inp.min = "0"; inp.max = "100"; inp.step = "5";
      var v = state.answers[ax.k];
      v = (v == null || v === "") ? 50 : +v;
      inp.value = String(v);
      inp.setAttribute("aria-label", (state.lang === "ar" ? ax.a[0] : ax.a[1]) + " / " + (state.lang === "ar" ? ax.b[0] : ax.b[1]));

      var ends = el("div", "axis-ends");
      ends.appendChild(el("span", null, state.lang === "ar" ? ax.a[0] : ax.a[1]));
      ends.appendChild(el("span", null, state.lang === "ar" ? ax.b[0] : ax.b[1]));

      function paint() {
        inp.style.setProperty("--fill", inp.value + "%");
        word.textContent = axisWord(ax, +inp.value);
      }
      inp.style.setProperty("--fill", v + "%");
      paint();
      inp.addEventListener("input", function () { paint(); setVal(ax.k, +inp.value); });
      row.appendChild(inp);
      row.appendChild(ends);
      box.appendChild(row);
    });
    wrap.appendChild(box);
    return wrap;
  }

  function makeBudget(f) {
    var wrap = el("div", "field");
    var lab = el("div", "field-label");
    lab.textContent = t("budget");
    wrap.appendChild(lab);

    var val = el("div", "budget-val");
    var v = state.answers.budget;
    var open = state.answers.budgetOpen === true;

    var inp = document.createElement("input");
    inp.type = "range";
    inp.min = "0"; inp.max = "25000"; inp.step = "500";
    inp.value = (v == null || v === "" || open) ? "0" : String(v);
    inp.setAttribute("aria-label", t("budget"));

    var scale = el("div", "budget-scale");
    scale.appendChild(el("span", null, dig(0)));
    scale.appendChild(el("span", null, dig((25000).toLocaleString("en-US")) + " " + t("egp")));

    var check = el("label", "check");
    var cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = open;
    check.appendChild(cb);
    check.appendChild(el("span", "box"));
    check.appendChild(el("span", null, t("budgetOpen")));

    function paint() {
      var n = +inp.value;
      inp.style.setProperty("--fill", (n / 25000 * 100) + "%");
      val.textContent = cb.checked ? t("open") : (n > 0 ? dig(n.toLocaleString("en-US")) + " " + t("egp") : t("pickBudget"));
    }
    paint();
    inp.addEventListener("input", function () {
      cb.checked = false;
      state.answers.budgetOpen = false;
      setVal("budget", +inp.value);
      paint();
    });
    cb.addEventListener("change", function () {
      state.answers.budgetOpen = cb.checked;
      if (cb.checked) { inp.value = "0"; setVal("budget", 0); }
      save(); paint();
    });

    wrap.appendChild(val);
    wrap.appendChild(inp);
    wrap.appendChild(scale);
    wrap.appendChild(check);
    return wrap;
  }

  function renderStep() {
    var host = $("steps");
    host.innerHTML = "";
    $("result").hidden = true;
    $("intro").hidden = true;
    $("nav").hidden = false;

    if (state.step < 1 || state.step > STEPS.length) return;
    var def = STEPS[state.step - 1];
    var sec = el("section", "step");
    sec.id = "step-" + def.id;

    sec.appendChild(el("p", "eyebrow", fmt(t("navNote"), state.step, TOTAL_STEPS)));
    sec.appendChild(el("h2", "step-title", pick(def.title)));
    sec.appendChild(el("p", "step-sub", pick(def.sub)));

    var halfs = [];
    function flushHalf() {
      if (!halfs.length) return;
      var g = el("div", "grid-2");
      halfs.forEach(function (n) { g.appendChild(n); });
      sec.appendChild(g);
      halfs = [];
    }

    def.fields.forEach(function (f) {
      if (f.value && state.answers[f.k] == null) state.answers[f.k] = f.value;
      var node;
      if (f.type === "chips") node = makeChips(f);
      else if (f.type === "axes") node = makeAxes(f);
      else if (f.type === "budget") node = makeBudget(f);
      else if (f.type === "select") node = makeSelect(f);
      else node = makeText(f);

      if (f.half) {
        halfs.push(node);
        if (halfs.length === 2) flushHalf();
      } else {
        flushHalf();
        sec.appendChild(node);
      }
    });
    flushHalf();

    var err = el("p", "err-msg");
    err.id = "err";
    sec.appendChild(err);

    host.appendChild(sec);
    renderRail();
    $("nextBtn").textContent = state.step === STEPS.length ? t("last") : t("next");
    $("navNote").textContent = fmt(t("navNote"), state.step, TOTAL_STEPS);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- فهرسة الحقول ---------------- */
  var FIELD = {};
  STEPS.forEach(function (s) {
    s.fields.forEach(function (f) { FIELD[f.k] = f; });
  });

  function labelOf(k, v) {
    var f = FIELD[k];
    if (!f || !f.opts) return v;
    for (var i = 0; i < f.opts.length; i++) {
      if (f.opts[i].v === v) return state.lang === "ar" ? f.opts[i].ar : f.opts[i].en;
    }
    return v;
  }

  function labelsOf(k) {
    var v = state.answers[k];
    if (!v) return [];
    var arr = Array.isArray(v) ? v : [v];
    return arr.map(function (x) { return labelOf(k, x); });
  }

  function val(k) {
    var v = state.answers[k];
    if (Array.isArray(v)) return v.length ? v : "";
    return v == null ? "" : String(v).trim();
  }

  /* ---------------- التحقق ---------------- */
  function validateStep() {
    var def = STEPS[state.step - 1];
    var missing = [];
    var firstBad = null;

    def.fields.forEach(function (f) {
      if (!f.req) return;
      var v = val(f.k);
      var ok = Array.isArray(v) ? v.length > 0 : v !== "";
      if (f.k === "contact" && ok) {
        var s = String(v);
        var isMail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
        var digits = s.replace(/[^0-9]/g, "");
        ok = isMail || digits.length >= 8;
      }
      if (!ok) {
        missing.push(pick(f.label));
        if (!firstBad) firstBad = f.k;
      }
    });

    var err = $("err");
    if (missing.length) {
      err.textContent = fmt(t("required"), missing.join(state.lang === "ar" ? "، " : ", "));
      if (firstBad) {
        var node = document.getElementById("f-" + firstBad);
        if (node) { node.classList.add("bad"); node.scrollIntoView({ block: "center", behavior: "smooth" }); node.focus({ preventScroll: true }); }
        else {
          var f = FIELD[firstBad];
          var host = document.getElementById("step-" + state.step);
          if (host && f) {
            var lab = Array.prototype.filter.call(host.querySelectorAll(".field-label"), function (l) {
              return l.textContent.indexOf(pick(f.label)) === 0;
            })[0];
            if (lab) { var box = lab.parentNode.querySelector(".chips"); if (box) box.classList.add("bad"); }
          }
        }
      }
      return false;
    }
    err.textContent = "";
    return true;
  }

  /* ---------------- النتيجة ---------------- */
  function axisSummary() {
    var f = FIELD.axes;
    var out = [];
    f.axes.forEach(function (ax) {
      var v = state.answers[ax.k];
      v = (v == null || v === "") ? 50 : +v;
      var d = v - 50;
      if (Math.abs(d) < 15) return;
      var word = d > 0 ? (state.lang === "ar" ? ax.b[0] : ax.b[1]) : (state.lang === "ar" ? ax.a[0] : ax.a[1]);
      var pct = Math.round(d > 0 ? v : 100 - v);
      out.push(word + " " + dig(pct) + (state.lang === "ar" ? "٪" : "%"));
    });
    return out;
  }

  function directionLine() {
    var bits = [];
    var rest = val("restaurant"), city = val("city"), cui = labelsOf("cuisine");
    if (rest || city || cui.length) {
      var head = [];
      if (rest) head.push(state.lang === "ar" ? "«" + rest + "»" : rest);
      if (city) head.push(city);
      if (cui.length) head.push(state.lang === "ar" ? "مطبخ " + cui.join(" و") : cui.join(" & ") + " cuisine");
      bits.push(head.join(" · "));
    }
    var style = labelsOf("styleLike");
    if (style.length) bits.push((state.lang === "ar" ? "ستايل: " : "Style: ") + style.join("، "));
    var ax = axisSummary();
    if (ax.length) bits.push((state.lang === "ar" ? "اتجاه: " : "Leans: ") + ax.join("، "));
    var cols = labelsOf("colorFams");
    if (cols.length) bits.push((state.lang === "ar" ? "ألوان: " : "Colours: ") + cols.join("، "));
    var typ = labelsOf("typeStyles");
    if (typ.length) bits.push((state.lang === "ar" ? "خطوط: " : "Type: ") + typ.join("، "));
    var aud = labelsOf("audience");
    if (aud.length) bits.push((state.lang === "ar" ? "جمهور: " : "Audience: ") + aud.join("، "));
    var plats = labelsOf("platforms");
    if (plats.length) bits.push((state.lang === "ar" ? "على " : "On ") + plats.join("، "));
    return bits.join(state.lang === "ar" ? " · " : " · ");
  }

  function block(title, node) {
    var b = el("div", "block");
    if (title) b.appendChild(el("h3", null, title));
    if (node) b.appendChild(node);
    return b;
  }

  function kw(list) {
    var d = el("div", "kw");
    list.forEach(function (x) { d.appendChild(el("span", null, x)); });
    return d;
  }

  function p(text) { return el("p", null, text); }

  function renderResult() {
    var host = $("result");
    host.innerHTML = "";
    host.hidden = false;
    $("steps").innerHTML = "";
    $("nav").hidden = true;
    $("intro").hidden = true;
    state.step = TOTAL_STEPS;
    renderRail();
    $("railCount").textContent = fmt(t("railCount"), TOTAL_STEPS, TOTAL_STEPS);

    var head = el("div", "result-head");
    var left = el("div");
    var logo = document.createElement("img");
    logo.className = "result-logo";
    logo.src = "brand-lockup.png";
    logo.alt = "";
    left.appendChild(logo);
    left.appendChild(el("div", "result-tag", t("resultTag")));
    head.appendChild(left);
    var today = new Date();
    var dstr = today.getDate() + "/" + (today.getMonth() + 1) + "/" + today.getFullYear();
    head.appendChild(el("div", "step-sub", t("date") + ": " + dig(dstr)));
    host.appendChild(head);

    var line = directionLine();
    host.appendChild(block(t("sDirection"), p(line || t("dash"))));

    var pers = labelsOf("priceLevel");
    if (val("currentFeeling")) pers.push("«" + val("currentFeeling") + "»");
    if (pers.length) host.appendChild(block(t("sPersonality"), kw(pers)));

    var aud = labelsOf("audience").concat(labelsOf("occasions"));
    if (aud.length) host.appendChild(block(t("sAudience"), kw(aud)));

    var fAx = FIELD.axes;
    var bars = el("div");
    var visStyle = labelsOf("styleLike");
    if (visStyle.length) bars.appendChild(kw(visStyle));
    fAx.axes.forEach(function (ax) {
      var v = state.answers[ax.k];
      v = (v == null || v === "") ? 50 : +v;
      var row = el("div", "bar-row");
      row.appendChild(el("span", null, (state.lang === "ar" ? ax.a[0] : ax.a[1]) + " / " + (state.lang === "ar" ? ax.b[0] : ax.b[1])));
      var tr = el("div", "bar-track");
      var fl = el("div", "bar-fill");
      fl.style.width = v + "%";
      tr.appendChild(fl);
      row.appendChild(tr);
      row.appendChild(el("span", "bar-val", dig(v) + (state.lang === "ar" ? "٪" : "%")));
      bars.appendChild(row);
    });
    host.appendChild(block(t("sVisual"), bars));

    var sty = labelsOf("typeStyles");
    if (val("mustInclude")) sty.push("· " + val("mustInclude"));
    if (sty.length) host.appendChild(block(t("sStyle"), kw(sty)));

    var colWrap = el("div");
    var colKw = labelsOf("colorFams");
    if (colKw.length) colWrap.appendChild(kw(colKw));
    if (val("colorsPrefer")) colWrap.appendChild(p(t("prefer") + ": " + val("colorsPrefer")));
    if (val("colorsAvoid")) colWrap.appendChild(p(t("avoid") + ": " + val("colorsAvoid")));
    if (colWrap.children.length) host.appendChild(block(t("sColors"), colWrap));

    var pl = labelsOf("platforms").concat(labelsOf("contentTypes")).concat(labelsOf("cadence"));
    if (pl.length) host.appendChild(block(t("sPlatforms"), kw(pl)));

    var vis = el("div");
    if (val("goalText")) vis.appendChild(p(val("goalText")));
    if (val("vision")) {
      var q = el("p", "vision", val("vision"));
      vis.appendChild(q);
    }
    if (vis.children.length) host.appendChild(block(t("sVision"), vis));

    var notes = el("div");
    [["dishes", "الأطباق المميزة", "Signature dishes"],
     ["about", "عن المطعم", "About the place"],
     ["branches", "الفروع", "Branches"],
     ["newBranch", "فرع جديد", "New branch"],
     ["currentId", "الهوية الحالية", "Current identity"],
     ["idDislike", "مش عاجبك في الهوية", "Dislikes in the identity"],
     ["competitors", "منافسين", "Competitors"],
     ["edge", "اللي بيميزكم", "What sets you apart"],
     ["refs", "مراجع", "References"],
     ["avoidList", "ممنوع", "To avoid"],
     ["constraints", "قيود", "Constraints"]
    ].forEach(function (row) {
      var v = val(row[0]);
      if (!v) return;
      if (row[0] === "currentId") v = labelOf("currentId", v);
      notes.appendChild(p((state.lang === "ar" ? row[1] : row[2]) + ": " + v));
    });
    if (notes.children.length) host.appendChild(block(t("sNotes"), notes));

    var meta = el("dl", "meta");
    [["name", "الاسم", "Name"], ["contact", "التواصل", "Contact"], ["restaurant", "المطعم", "Restaurant"],
     ["city", "المدينة", "City"], ["deadline", "التسليم", "Deadline"]].forEach(function (row) {
      var v = val(row[0]);
      if (!v) return;
      var d = el("div");
      d.appendChild(el("dt", null, state.lang === "ar" ? row[1] : row[2]));
      d.appendChild(el("dd", null, v));
      meta.appendChild(d);
    });
    if (state.answers.budgetOpen === true || val("budget") > 0) {
      var d2 = el("div");
      d2.appendChild(el("dt", null, t("budget")));
      d2.appendChild(el("dd", null, state.answers.budgetOpen === true ? t("open") : dig((+val("budget")).toLocaleString("en-US")) + " " + t("egp")));
      meta.appendChild(d2);
    }
    host.appendChild(block(t("sMeta"), meta));

    var acts = el("div", "actions");
    var b0 = el("button", "btn btn-primary", t("send")); b0.type = "button"; b0.id = "sendBtn";
    var b1 = el("button", "btn btn-ghost", t("download")); b1.type = "button"; b1.id = "dlBtn";
    var b2 = el("button", "btn btn-ghost", t("print")); b2.type = "button"; b2.id = "printBtn";
    var b3 = el("button", "btn btn-ghost", t("copy")); b3.type = "button"; b3.id = "copyBtn";
    var b4 = el("button", "btn btn-ghost", t("edit")); b4.type = "button"; b4.id = "editBtn";
    var b5 = el("button", "btn btn-ghost", t("fresh")); b5.type = "button"; b5.id = "freshBtn";
    acts.appendChild(b0);
    [b1, b2, b3, b4, b5].forEach(function (b) { acts.appendChild(b); });
    var st = el("p", "err-msg");
    st.id = "sendStatus";
    host.appendChild(acts);
    host.appendChild(st);
    b0.addEventListener("click", function () { submitBrief(b0, st); });

    b1.addEventListener("click", downloadJSON);
    b2.addEventListener("click", printSummary);
    b3.addEventListener("click", copySummary);
    b4.addEventListener("click", function () { state.step = 1; renderStep(); });
    b5.addEventListener("click", resetAll);

    save();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- الإرسال على إيميل محمد ---------------- */
  var API = "https://portfolio-deliver.mohamad-madih-20.workers.dev";
  var MAIL = "mohamad.madih.20@gmail.com";
  var sentFlag = false;

  function buildFormData() {
    var fd = new FormData();
    fd.append("الاسم", val("name"));
    fd.append("وسيلة التواصل", val("contact"));
    fd.append("نوع الخدمة", "بريف هوية ومحتوى" + (val("restaurant") ? " — " + val("restaurant") : ""));
    STEPS.forEach(function (s) {
      s.fields.forEach(function (f) {
        if (f.type === "budget" || f.k === "name" || f.k === "contact") return;
        var v = Array.isArray(state.answers[f.k]) ? labelsOf(f.k).join("، ") : val(f.k);
        if (f.k === "currentId") v = labelOf("currentId", v);
        if (v) fd.append(f.label[0], v);
      });
    });
    if (state.answers.budgetOpen === true) fd.append("الميزانية المتاحة", "مفتوح للاقتراحات");
    else if (+val("budget") > 0) fd.append("الميزانية المتاحة", (+val("budget")) + " EGP");
    fd.append("ملخص التوجه", plainText());
    fd.append("_template", "table");
    fd.append("_captcha", "false");
    fd.append("_subject", "بريف جديد: " + (val("restaurant") || "") + " — " + (val("name") || ""));
    fd.append("_honey", "");
    return fd;
  }

  function submitBrief(btn, status) {
    if (sentFlag) return;
    btn.disabled = true;
    status.className = "err-msg";
    status.textContent = t("sending");
    var fd = buildFormData();
    function ok() {
      sentFlag = true;
      btn.textContent = t("sent");
      btn.disabled = true;
      status.className = "err-msg";
      status.style.color = "var(--brand-accent)";
      status.textContent = t("sent");
      try { localStorage.setItem(LS_KEY + "-sent", "1"); } catch (e) {}
    }
    function fail() {
      btn.disabled = false;
      status.className = "err-msg";
      status.textContent = t("sendErr");
    }
    fetch(API + "/api/brief", { method: "POST", body: fd })
      .then(function (r) { if (!r.ok) throw new Error("bad"); return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error("bad"); ok(); })
      .catch(function () {
        fetch("https://formsubmit.co/ajax/" + MAIL, { method: "POST", headers: { "Accept": "application/json" }, body: fd })
          .then(function (r) { if (!r.ok) throw new Error("bad"); return r.json(); })
          .then(ok)
          .catch(fail);
      });
  }

  /* ---------------- التصدير ---------------- */
  function slug() {
    var s = val("restaurant") || val("name") || "brief";
    return String(s).replace(/[\\/:*?"<>|]+/g, "").replace(/\s+/g, "-").slice(0, 40) || "brief";
  }

  function stamp() {
    var d = new Date();
    function two(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate());
  }

  function plainText() {
    var L = [];
    var push = function (label, v) { if (v) L.push(label + ": " + v); };
    L.push("— " + t("resultTag") + " —");
    L.push("");
    push(state.lang === "ar" ? "التوجه" : "Direction", directionLine());
    L.push("");
    push(t("sPersonality"), labelsOf("styleLike").join("، "));
    push(t("sAudience"), labelsOf("audience").concat(labelsOf("occasions")).join("، "));
    var ax = [];
    FIELD.axes.axes.forEach(function (a) {
      var v = state.answers[a.k]; v = (v == null || v === "") ? 50 : +v;
      ax.push((state.lang === "ar" ? a.a[0] : a.a[1]) + " " + dig(100 - v) + "% / " + (state.lang === "ar" ? a.b[0] : a.b[1]) + " " + dig(v) + "%");
    });
    push(t("sVisual"), ax.join(" | "));
    push(t("sStyle"), labelsOf("styleLike").concat(labelsOf("typeStyles")).join("، "));
    push(t("sColors"), labelsOf("colorFams").join("، "));
    push(t("prefer"), val("colorsPrefer"));
    push(t("avoid"), val("colorsAvoid"));
    push(t("sPlatforms"), labelsOf("platforms").concat(labelsOf("contentTypes")).concat(labelsOf("cadence")).join("، "));
    push(state.lang === "ar" ? "الهدف" : "Goal", val("goalText"));
    push(t("sVision"), val("vision"));
    L.push("");
    push(state.lang === "ar" ? "الأطباق" : "Dishes", val("dishes"));
    push(state.lang === "ar" ? "الفروع" : "Branches", val("branches"));
    push(state.lang === "ar" ? "الهوية الحالية" : "Current identity", labelOf("currentId", val("currentId")));
    push(state.lang === "ar" ? "مش عاجب في الهوية" : "Identity dislikes", val("idDislike"));
    push(state.lang === "ar" ? "منافسين" : "Competitors", val("competitors"));
    push(state.lang === "ar" ? "اللي بيميزكم" : "Edge", val("edge"));
    push(state.lang === "ar" ? "مراجع" : "References", val("refs"));
    push(state.lang === "ar" ? "ممنوع" : "Avoid", val("avoidList"));
    push(state.lang === "ar" ? "قيود" : "Constraints", val("constraints"));
    L.push("");
    push(state.lang === "ar" ? "الاسم" : "Name", val("name"));
    push(state.lang === "ar" ? "التواصل" : "Contact", val("contact"));
    push(state.lang === "ar" ? "المطعم" : "Restaurant", val("restaurant"));
    push(state.lang === "ar" ? "المدينة" : "City", val("city"));
    push(state.lang === "ar" ? "التسليم" : "Deadline", val("deadline"));
    if (state.answers.budgetOpen === true) push(t("budget"), t("open"));
    else if (+val("budget") > 0) push(t("budget"), (+val("budget")) + " EGP");
    return L.join("\n");
  }

  function downloadJSON() {
    var payload = {
      tool: "alsumoud-brief",
      version: VERSION,
      exported_at: new Date().toISOString(),
      lang: state.lang,
      answers: state.answers,
      summary: { direction: directionLine(), text: plainText() }
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "brief-" + slug() + "-" + stamp() + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
    toast(state.lang === "ar" ? "الملف اتنزّل" : "File downloaded");
  }

  function printSummary() {
    var old = document.title;
    document.title = "brief-" + slug() + "-" + stamp();
    window.print();
    setTimeout(function () { document.title = old; }, 1200);
  }

  function copySummary() {
    var txt = plainText();
    function done() { toast(t("copied")); }
    function fail() { toast(t("copyFail")); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(function () {
        var ta = document.createElement("textarea");
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { fail(); }
        ta.remove();
      });
    } else {
      var ta2 = document.createElement("textarea");
      ta2.value = txt;
      document.body.appendChild(ta2);
      ta2.select();
      try { document.execCommand("copy"); done(); } catch (e) { fail(); }
      ta2.remove();
    }
  }

  function resetAll() {
    state.answers = {};
    state.step = 0;
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    $("result").hidden = true;
    $("nav").hidden = true;
    $("steps").innerHTML = "";
    $("intro").hidden = false;
    $("resume").hidden = true;
    renderRail();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- الاستيراد ---------------- */
  function importFile(file) {
    var r = new FileReader();
    r.onload = function () {
      try {
        var d = JSON.parse(String(r.result));
        var ans = d && d.answers ? d.answers : (d && d.answers === undefined && typeof d === "object" ? d : null);
        if (!ans || typeof ans !== "object") throw new Error("bad");
        state.answers = ans;
        if (d.lang === "en" || d.lang === "ar") state.lang = d.lang;
        applyShell();
        toast(t("imported"));
        renderResult();
      } catch (e) { toast(t("importErr")); }
    };
    r.readAsText(file);
  }

  /* ---------------- التنقل ---------------- */
  function next() {
    if (!validateStep()) return;
    if (state.step >= STEPS.length) { renderResult(); return; }
    state.step++;
    save();
    renderStep();
  }

  function back() {
    if (state.step <= 1) {
      state.step = 0;
      $("steps").innerHTML = "";
      $("nav").hidden = true;
      $("intro").hidden = false;
      renderRail();
      $("railCount").textContent = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    state.step--;
    renderStep();
  }

  /* ---------------- البداية ---------------- */
  var saved = loadSaved();

  function goStart() {
    state.step = 1;
    renderStep();
  }

  function init() {
    var qs = new URLSearchParams(location.search);
    if (qs.get("noanim") === "1") document.body.classList.add("noanim");
    if (qs.get("lang") === "en") state.lang = "en";
    else if (qs.get("lang") === "ar") state.lang = "ar";
    else if (saved && (saved.lang === "en" || saved.lang === "ar")) state.lang = saved.lang;

    if (saved) {
      state.answers = saved.answers || {};
      if (typeof saved.step === "number") state.step = saved.step;
    }

    applyShell();
    renderRail();
    $("railCount").textContent = "";

    if (state.step > 0 && hasContent()) {
      $("resume").hidden = false;
    }

    $("startBtn").addEventListener("click", function () { state.step = 1; renderStep(); });
    $("resumeBtn").addEventListener("click", function () {
      if (state.step >= TOTAL_STEPS) renderResult();
      else if (state.step > 0) renderStep();
      else goStart();
    });
    $("restartBtn").addEventListener("click", resetAll);
    $("importBtn").addEventListener("click", function () { $("fileInput").click(); });
    $("fileInput").addEventListener("change", function (e) {
      if (e.target.files && e.target.files[0]) importFile(e.target.files[0]);
      e.target.value = "";
    });
    $("nextBtn").addEventListener("click", next);
    $("backBtn").addEventListener("click", back);
    $("langBtn").addEventListener("click", function () {
      state.lang = state.lang === "ar" ? "en" : "ar";
      applyShell();
      if (!$("result").hidden) renderResult();
      else if (state.step > 0) renderStep();
      else renderRail();
      save();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) next();
    });

    /* معاينة سريعة: ?demo=1 يملأ إجابات تجريبية ويوريك النتيجة */
    if (qs.get("demo") === "1") {
      state.answers = {
        name: "خالد الهاشمي", contact: "+968 9xxx xxxx", restaurant: "مطعم الصمود", city: "مسقط",
        cuisine: ["yemeni", "omani", "turkish"], deadline: "آخر الشهر",
        about: "مطعم مأكولات يمنية وعمانية وتركية، بقاله سنين في مسقط، والناس بتيجي عشان الطعم الأصلي والضيافة.",
        dishes: "المندي، الحنيذ، المشاوي، الشوربة اليمنية، والشاي العدني",
        branches: "فرعين — الخوير والسيب", newBranch: "فرع جديد في الموالح بداية السنة",
        currentId: "needs-work", idDislike: "الألوان مش ثابتة، والبوستات شكلها مختلف كل مرة",
        audience: ["families", "yemeni-community", "tourists"], occasions: ["lunch", "ramadan", "gatherings"],
        priceLevel: "mid", competitors: "مطاعم يمنية في نفس المنطقة", edge: "الطعم الأصلي والضيافة اليمنية",
        currentFeeling: "أصيل",
        styleLike: ["heritage", "warm", "photo"], axDetail: 55, axHeritage: 40, axCalm: 45, axPhoto: 20,
        colorFams: ["earth", "warm", "gold"], colorsPrefer: "عنابي وذهبي", colorsAvoid: "ألوان فسفورية",
        typeStyles: ["arabic-heritage", "arabic-modern"], mustInclude: "الدلة، البخار، اسم المطعم",
        refs: "حسابات مطاعم يمنية على إنستجرام", avoidList: "ستايل المطاعم السريعة",
        platforms: ["instagram", "tiktok", "menu", "packaging"],
        contentTypes: ["dishes", "reels", "offers", "menu-design"],
        goals: ["orders", "awareness", "food"], cadence: "monthly",
        goalText: "الناس تشوف الأكل وتطلب منه", vision: "إن الصمود يبقى اسم معروف للأكل اليمني في مسقط",
        constraints: "اللوجو الحالي لازم يفضل", budget: 8000, budgetOpen: false
      };
      state.step = TOTAL_STEPS;
      renderResult();
      return;
    }

    if (qs.get("step")) {
      var n = parseInt(qs.get("step"), 10);
      if (n >= 1 && n <= STEPS.length) { state.step = n; renderStep(); }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
