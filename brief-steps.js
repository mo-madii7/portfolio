/* =====================================================================
   بريف الخدمات — خطوات فوق ستايل الموقع (معاينة)
   السلوك من سيستم البريف، والشكل من ستايل الموقع.
   الخدمات: نفس السبع خدمات اللي على صفحة الخدمات، بنفس الأسماء والترتيب.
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
      var cl = clone.querySelector(".collapsible, .pf-collapse-body");
      if (cl) { cl.style.maxHeight = "none"; cl.style.height = "auto"; cl.style.overflow = "visible"; }
    }
  }
  var host = document.getElementById("pf-steps");
  if (!host) return;

  var LS_KEY = "site-services-brief-v2";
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
      summary: "ملخص البريف", again: "تعديل الإجابات",
      newBrief: "بريف جديد", lang: "EN",
      copy: "نسخ الملخص", copied: "اتنسخ", pdf: "تنزيل ملخص PDF",
      pick: "اختار الخدمة…", pickOpen: "الخدمات", close: "اقفل القائمة",
      pickSub: "اضغط على الشريط، هتلاقي كل خدمات الموقع. اختار واحدة والأسئلة هتتبني عليها."
    },
    en: {
      count: "Step {a} of {b}",
      back: "Back", next: "Next", last: "Show the summary",
      send: "Send the brief", sending: "Sending…",
      sent: "Done! The brief was sent, and Mohamad will reply soon.",
      err: "Sending didn't go through. Try again.",
      required: "Still missing: {x}",
      summary: "Brief summary", again: "Edit answers",
      newBrief: "New brief", lang: "عربي",
      copy: "Copy the summary", copied: "Copied", pdf: "Download the summary (PDF)",
      pick: "Pick a service…", pickOpen: "Services", close: "Close the list",
      pickSub: "Tap the bar to see every service on the site. Pick one and the questions follow."
    }
  };

  /* السبع خدمات — منقولة حرفيًا من صفحة الخدمات (نفس الأسماء والترتيب والأرقام) */
  var SERVICES = [
    { v: "logo", num: "٠١", ar: "هويات بصرية وشعارات", en: "Visual identities & logos",
      arD: "شعار، ألوان، خطوط، وتطبيقات كاملة للبراند.", enD: "Logo, colors, typography and full brand applications." },
    { v: "cover", num: "٠٢", ar: "أغلفة كتب", en: "Book covers",
      arD: "وجه وضهر وكعب، لدور نشر وكُتّاب.", enD: "Front, back and spine, for publishers and authors." },
    { v: "social", num: "٠٣", ar: "سوشيال ميديا", en: "Social media",
      arD: "بوستات وحملات وحسابات كاملة بشكل ثابت.", enD: "Posts, campaigns and full accounts with a consistent look." },
    { v: "print", num: "٠٤", ar: "مطبوعات", en: "Print",
      arD: "رول أب، بانرات، كروت، منيوهات وستيكرات.", enD: "Roll-ups, banners, cards, menus and stickers." },
    { v: "video-edit", num: "٠٥", ar: "مونتاج فيديو", en: "Video editing",
      arD: "مونتاج احترافي للمحتوى والإعلانات.", enD: "Professional editing for content and ads." },
    { v: "photo", num: "٠٦", ar: "تصوير", en: "Photography",
      arD: "تصوير منتجات وأشخاص وفعاليات بإضاءة وكادر مدروسين.", enD: "Products, people and events, shot with considered light and framing." },
    { v: "present", num: "٠٧", ar: "بريزنتيشن وإنفوجرافيك", en: "Presentation & infographic",
      arD: "عروض تقديمية وإنفوجرافيك للشركات والمشاريع.", enD: "Presentations and infographics for companies and projects." }
  ];

  /* نوع الشغل داخل كل خدمة — الخيارات الفرعية */
  var TYPES = {
    logo: [
      { v: "logo-only", ar: "لوجو بس", en: "Logo only" },
      { v: "full-id", ar: "هوية بصرية كاملة", en: "Full visual identity" }
    ],
    cover: [
      { v: "ebook", ar: "غلاف إلكتروني", en: "E-book cover" },
      { v: "print", ar: "طباعة كاملة (وش + ظهر + كعب)", en: "Full print (front + back + spine)" },
      { v: "both", ar: "الاتنين مع بعض", en: "Both" }
    ],
    social: [
      { v: "single", ar: "تصميمات مفردة", en: "Single designs" },
      { v: "campaign", ar: "حملة متكاملة", en: "Full campaign" },
      { v: "monthly", ar: "باقة شهرية", en: "Monthly package" }
    ],
    print: [
      { v: "rollup", ar: "رول أب", en: "Roll-up banner" },
      { v: "banner", ar: "بانر", en: "Banner" },
      { v: "cards", ar: "كروت شخصية", en: "Business cards" },
      { v: "flyer", ar: "فلاير / بروشور", en: "Flyer / brochure" },
      { v: "menu", ar: "منيو", en: "Menu" },
      { v: "label", ar: "استيكر منتج", en: "Package label" },
      { v: "shopfront", ar: "واجهة محل", en: "Shop front" },
      { v: "letterhead", ar: "ورق رسمي", en: "Letterhead" },
      { v: "certificate", ar: "شهادة", en: "Certificate" },
      { v: "other", ar: "حاجة تانية", en: "Other" }
    ],
    "video-edit": [
      { v: "reel", ar: "ريل / فيديو قصير", en: "Reel / short video" },
      { v: "ad", ar: "إعلان", en: "Ad" },
      { v: "youtube", ar: "فيديو يوتيوب", en: "YouTube video" },
      { v: "event", ar: "تغطية حدث", en: "Event coverage" },
      { v: "motion", ar: "انترو موشن جرافيك", en: "Motion graphics intro" },
      { v: "other", ar: "حاجة تانية", en: "Other" }
    ],
    photo: [
      { v: "products", ar: "تصوير منتجات", en: "Product photography" },
      { v: "people", ar: "تصوير أشخاص (بورتريه)", en: "People / portrait" },
      { v: "events", ar: "تصوير فعاليات", en: "Event photography" },
      { v: "video", ar: "تصوير فيديو", en: "Video shooting" }
    ],
    present: [
      { v: "deck", ar: "بريزنتيشن عرض تقديمي", en: "Presentation deck" },
      { v: "infographic", ar: "إنفوجرافيك", en: "Infographic" },
      { v: "both", ar: "الاتنين مع بعض", en: "Both" }
    ]
  };

  var STEPS = [
    {
      id: 1, title: ["الخدمة", "The service"], subKey: "pickSub",
      sub: ["اختار الخدمة اللي محتاجها، والأسئلة هتتبني عليها.", "Pick what you need and the questions follow."],
      fields: [{ k: "service", type: "select", req: true, label: ["الخدمة المطلوبة", "The service"] }]
    },
    {
      id: 2, title: ["بياناتك", "Your details"],
      sub: ["مين بيملأ البريف وإزاي نتواصل معاك.", "Who's filling this in and how to reach you."],
      fields: [
        { k: "name", type: "text", req: true, half: true, label: ["اسمك", "Your name"], ph: ["الاسم بالكامل", "Full name"] },
        { k: "contact", type: "text", req: true, half: true, ltr: true, label: ["واتساب أو إيميل", "WhatsApp or email"], ph: ["01xxxxxxxxx / name@mail.com", "01xxxxxxxxx / name@mail.com"] }
      ]
    },
    {
      id: 3, title: ["نوع الشغل", "The kind of work"],
      sub: ["كل خدمة جوّاها أنواع. اختار اللي يناسبك، والأسئلة تتظبط عليه.", "Every service has its own kinds. Pick one and the questions adapt."],
      fields: [{ k: "workType", type: "chips", mode: "single", req: true, typeKey: true, label: ["نوع الشغل المطلوب", "The kind of work needed"] }]
    },

    /* ٠١ هويات بصرية وشعارات */
    {
      id: 4, when: { k: "service", in: ["logo"] },
      title: ["عن النشاط", "About the business"],
      sub: ["اسم النشاط، مجاله، ومين عميله.", "The name, the field, and who it serves."],
      fields: [
        { k: "logoBrand", type: "text", req: true, half: true, label: ["اسم البراند / النشاط", "Brand / business name"], ph: ["الاسم", "The name"] },
        { k: "logoField", type: "text", half: true, label: ["مجال العمل", "Field of work"], ph: ["مطعم، كافيه، متجر…", "restaurant, café, store…"] },
        { k: "logoAbout", type: "textarea", label: ["احكيلي عن النشاط وجمهوره", "About the business and its audience"], ph: ["بيعمل إيه، ومين اللي بيجي له", "What it does, who comes to it"] }
      ]
    },
    {
      id: 5, when: { k: "service", in: ["logo"] },
      title: ["اللوجو والستايل", "Logo & style"],
      sub: ["الستايل والألوان والنص المطلوب.", "The style, the colours, the text."],
      fields: [
        { k: "logoStyle", type: "text", label: ["ستايل اللوجو المفضل", "Preferred logo style"], ph: ["بسيط، خط عربي، رمز…", "minimal, Arabic type, symbol…"] },
        { k: "logoColors", type: "text", half: true, label: ["ألوان مفضلة", "Preferred colours"], ph: ["أسماء أو أكواد", "Names or codes"] },
        { k: "logoAvoid", type: "text", half: true, label: ["ألوان تتجنبها", "Colours to avoid"], ph: ["فسفوري…", "fluorescent…"] },
        { k: "logoText", type: "text", label: ["النص اللي يظهر في اللوجو (والشعار لو فيه)", "Text to appear in the logo (slogan if any)"], ph: ["الاسم + الشعار", "The name + the slogan"] },
        { k: "logoApps", type: "chips", mode: "multi", when: { k: "workType", in: ["full-id"] }, label: ["تطبيقات الهوية المطلوبة", "Identity applications needed"], opts: [
          { v: "cards", ar: "كروت شخصية", en: "Business cards" },
          { v: "social", ar: "قوالب سوشيال", en: "Social templates" },
          { v: "pack", ar: "تغليف / أكياس", en: "Packaging / bags" },
          { v: "sign", ar: "لافتة المحل", en: "Shop sign" },
          { v: "letterhead", ar: "ورق رسمي", en: "Letterhead" },
          { v: "uniform", ar: "يونيفورم", en: "Uniform" }] },
        { k: "logoRefs", type: "textarea", label: ["لوجوهات أو مراجع عاجبانك (لينكات)", "Logos or references you like (links)"], ph: ["لينكات", "Links"] }
      ]
    },

    /* ٠٢ أغلفة كتب */
    {
      id: 6, when: { k: "service", in: ["cover"] },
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
        { k: "coverSize", type: "text", half: true, label: ["مقاس الغلاف (لو معروف)", "Cover size (if known)"], ph: ["A5", "A5"] }
      ]
    },
    {
      id: 7, when: { k: "service", in: ["cover"] },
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
      id: 8, when: { k: "service", in: ["cover"] },
      title: ["الألوان والنصوص", "Colours & text"],
      sub: ["الألوان، والنص على الغلاف.", "Colours, and the text on the cover."],
      fields: [
        { k: "coverColors", type: "text", half: true, label: ["ألوان مفضلة", "Preferred colours"], ph: ["أسماء أو أكواد", "Names or codes"] },
        { k: "coverAvoid", type: "text", half: true, label: ["ألوان تتجنبها", "Colours to avoid"], ph: ["فسفوري", "fluorescent"] },
        { k: "coverFront", type: "textarea", label: ["النص على الغلاف الأمامي", "Text on the front cover"], ph: ["العنوان، اسم المؤلف", "Title, author"] },
        { k: "coverBack", type: "textarea", when: { k: "workType", in: ["print", "both"] }, label: ["النص على الغلاف الخلفي", "Text on the back cover"], ph: ["نبذة، اقتباس، باركود", "Blurb, quote, barcode"] },
        { k: "coverSpine", type: "text", when: { k: "workType", in: ["print", "both"] }, label: ["النص على الكعب", "Text on the spine"], ph: ["العنوان واسم المؤلف", "Title and author"] },
        { k: "coverPaper", type: "text", when: { k: "workType", in: ["print", "both"] }, half: true, label: ["نوع الورق أو التشطيب (لو معروف)", "Paper or finish (if known)"], ph: ["مطفي، سوفت تاتش", "matte, soft touch"] },
        { k: "coverEdition", type: "text", when: { k: "workType", in: ["print", "both"] }, half: true, label: ["الطبعة وعدد النسخ", "Edition and print run"], ph: ["الأولى — ١٠٠٠ نسخة", "first — 1000 copies"] },
        { k: "coverPlatform", type: "chips", mode: "multi", when: { k: "workType", in: ["ebook", "both"] }, label: ["الغلاف الإلكتروني لمين؟", "Where will the e-book cover go?"], opts: [
          { v: "kindle", ar: "كيندل / أمازون", en: "Kindle / Amazon" },
          { v: "pdf", ar: "PDF", en: "PDF" },
          { v: "apple", ar: "Apple Books", en: "Apple Books" },
          { v: "other", ar: "منصة تانية", en: "Another platform" }] }
      ]
    },
    {
      id: 9, when: { k: "service", in: ["cover"] },
      title: ["المراجع واللينك", "References & links"],
      sub: ["مراجع، سلسلة، ولينك الكتاب لو موجود.", "References, series, and a book link if there is one."],
      fields: [
        { k: "coverLink", type: "text", ltr: true, label: ["لينك الكتاب لو موجود", "Book link (if any)"], ph: ["أمازون / جود ريدز / ملف", "Amazon / Goodreads / a file"] },
        { k: "coverSeries", type: "text", label: ["جزء من سلسلة؟", "Part of a series?"], ph: ["اسم السلسلة أو رقم الجزء", "Series name or book number"] },
        { k: "coverRefs", type: "textarea", label: ["مراجع وإلهام (لينكات)", "References and inspiration links"], ph: ["لينكات", "Links"] }
      ]
    },

    /* ٠٣ سوشيال ميديا */
    {
      id: 10, when: { k: "service", in: ["social"] },
      title: ["الصفحة والمنصات", "Page & platforms"],
      sub: ["اسم الصفحة، المنصات، والمقاسات.", "The page, the platforms, the sizes."],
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
      id: 11, when: { k: "service", in: ["social"] },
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
    {
      id: 12, when: { k: "service", in: ["social"] },
      title: ["حجم الشغل", "The scope"],
      sub: ["عدد التصميمات ومدة الشغل.", "How many designs, over how long."],
      fields: [
        { k: "socialCount", type: "text", half: true, req: true, label: ["عدد التصميمات المطلوبة", "Number of designs needed"], ph: ["٨", "8"] },
        { k: "socialCadence", type: "chips", mode: "single", half: true, when: { k: "workType", in: ["monthly"] }, label: ["عدد التصميمات شهريًا", "Designs per month"], opts: [
          { v: "8", ar: "٨ في الشهر", en: "8 a month" },
          { v: "12", ar: "١٢ في الشهر", en: "12 a month" },
          { v: "16", ar: "١٦ في الشهر", en: "16 a month" },
          { v: "custom", ar: "عدد تاني", en: "Another number" }] },
        { k: "socialMonths", type: "text", half: true, when: { k: "workType", in: ["monthly"] }, label: ["مدة التعاقد (بالشهور)", "Contract length (months)"], ph: ["٣", "3"] },
        { k: "socialCampaign", type: "textarea", when: { k: "workType", in: ["campaign"] }, label: ["الحملة عن إيه؟", "What's the campaign about?"], ph: ["المناسبة، العرض، الرسالة", "the occasion, the offer, the message"] }
      ]
    },

    /* ٠٤ مطبوعات */
    {
      id: 13, when: { k: "service", in: ["print"] },
      title: ["المقاس والكمية", "Size & quantity"],
      sub: ["اسم الجهة، المقاس، والكمية.", "The organization, the size, the quantity."],
      fields: [
        { k: "printOrg", type: "text", req: true, half: true, label: ["اسم النشاط / المؤسسة", "Business / organization name"], ph: ["الاسم", "The name"] },
        { k: "printSize", type: "text", half: true, label: ["المقاس (لو معروف)", "Size (if known)"], ph: ["A4، 85×55", "A4, 85×55"] },
        { k: "printQty", type: "text", half: true, label: ["الكمية", "Quantity"], ph: ["١٠٠٠", "1000"] },
        { k: "printSide", type: "chips", mode: "single", half: true, when: { k: "workType", in: ["cards", "flyer", "menu", "certificate", "letterhead"] }, label: ["وجه واحد ولا وشين؟", "One side or two?"], opts: [
          { v: "one", ar: "وجه واحد", en: "One side" },
          { v: "two", ar: "وشين", en: "Two sides" }] }
      ]
    },
    {
      id: 14, when: { k: "service", in: ["print"] },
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

    /* ٠٥ مونتاج فيديو */
    {
      id: 15, when: { k: "service", in: ["video-edit"] },
      title: ["الفيديو", "The video"],
      sub: ["طول الخام، والطول المطلوب، والمنصة.", "Raw length, final length, platform."],
      fields: [
        { k: "veRaw", type: "text", half: true, label: ["طول الخام (تقريبًا)", "Raw footage length (approx.)"], ph: ["٢٠ دقيقة", "20 minutes"] },
        { k: "veFinal", type: "text", half: true, label: ["الطول النهائي المطلوب", "Required final length"], ph: ["٤٥ ثانية", "45 seconds"] },
        { k: "vePlatform", type: "text", label: ["المنصة", "Platform"], ph: ["إنستجرام / يوتيوب", "Instagram / YouTube"] },
        { k: "veCount", type: "text", half: true, label: ["عدد الفيديوهات", "How many videos"], ph: ["١", "1"] }
      ]
    },
    {
      id: 16, when: { k: "service", in: ["video-edit"] },
      title: ["الستايل والتسليم", "Style & delivery"],
      sub: ["ستايل المونتاج، وإيه اللي يظهر على الشاشة.", "The editing style and what's on screen."],
      fields: [
        { k: "veStyle", type: "textarea", label: ["ستايل المونتاج أو مراجع (لينكات)", "Editing style or references (links)"], ph: ["لينكات أو وصف", "Links or a description"] },
        { k: "veOnScreen", type: "text", label: ["محتاج إيه على الشاشة؟", "Needed on screen?"], ph: ["نصوص، سبتايتل، لوجو", "Text, subtitles, logo"] },
        { k: "veVoice", type: "chips", mode: "single", label: ["فيه تعليق صوتي؟", "Any voice-over?"], opts: [
          { v: "yes", ar: "أيوه، محتاج تعليق", en: "Yes, I need one" },
          { v: "mine", ar: "عندي تعليق جاهز", en: "I have one ready" },
          { v: "no", ar: "لأ", en: "No" }] }
      ]
    },

    /* ٠٦ تصوير */
    {
      id: 17, when: { k: "service", in: ["photo"] },
      title: ["التصوير", "The shoot"],
      sub: ["هنصوّر إيه، وفين، وإمتى.", "What we shoot, where, and when."],
      fields: [
        { k: "phWhat", type: "textarea", req: true, label: ["محتاج تصوّر إيه؟", "What do you need shot?"], ph: ["المكان، المنتج، الناس", "The place, the product, the people"] },
        { k: "phLocation", type: "text", half: true, label: ["مكان التصوير", "Shooting location"], ph: ["المدينة والمنطقة", "City and area"] },
        { k: "phDuration", type: "text", half: true, label: ["مدة التصوير المتوقعة", "Expected shoot duration"], ph: ["٤ ساعات", "4 hours"] },
        { k: "phDate", type: "text", label: ["تاريخ التصوير", "Shooting date"], ph: ["الأسبوع الجاي", "next week"] }
      ]
    },
    {
      id: 18, when: { k: "service", in: ["photo"] },
      title: ["التسليم", "Delivery"],
      sub: ["المعدات، وعدد الصور أو الفيديوهات، والتعديل.", "Kit, how many photos or videos, and the editing."],
      fields: [
        { k: "phKit", type: "text", label: ["معدات مطلوبة", "Equipment needed"], ph: ["كاميرا، إضاءة، مايك، درون", "camera, lights, mic, drone"] },
        { k: "phCount", type: "text", half: true, when: { k: "workType", in: ["products", "people", "events"] }, label: ["عدد الصور النهائية", "Number of final photos"], ph: ["٢٠", "20"] },
        { k: "phRetouch", type: "chips", mode: "single", when: { k: "workType", in: ["products", "people", "events"] }, label: ["التعديل المطلوب", "Editing needed"], opts: [
          { v: "light", ar: "تعديل خفيف", en: "Light retouch" },
          { v: "full", ar: "ريتوش كامل", en: "Full retouch" },
          { v: "cutout", ar: "قص خلفية (PNG)", en: "Background cut-out (PNG)" }] },
        { k: "phVideoLen", type: "text", half: true, when: { k: "workType", in: ["video"] }, label: ["مدة الفيديو المطلوبة", "Required video length"], ph: ["٦٠ ثانية", "60 seconds"] },
        { k: "phDeliver", type: "text", when: { k: "workType", in: ["video"] }, label: ["التسليمات", "Deliverables"], ph: ["خام، ولا مع مونتاج؟", "Raw, or with editing?"] },
        { k: "phNotes", type: "textarea", label: ["أي حاجة تانية", "Anything else"], ph: ["ملاحظات", "Notes"] }
      ]
    },

    /* ٠٧ بريزنتيشن وإنفوجرافيك */
    {
      id: 19, when: { k: "service", in: ["present"] },
      title: ["عن العرض", "About the deck"],
      sub: ["الغرض، الجمهور، وعدد الشرائح أو الأقسام.", "The purpose, the audience, how many slides or sections."],
      fields: [
        { k: "prPurpose", type: "chips", mode: "single", label: ["العرض لمين؟", "Who is it for?"], opts: [
          { v: "client", ar: "عرض لعميل", en: "A client pitch" },
          { v: "investor", ar: "مستثمرين", en: "Investors" },
          { v: "internal", ar: "داخلي / فريق", en: "Internal / team" },
          { v: "training", ar: "تعليمي / تدريبي", en: "Training" },
          { v: "marketing", ar: "تسويقي / إعلاني", en: "Marketing" }] },
        { k: "prAudience", type: "text", label: ["الجمهور المستهدف", "Target audience"], ph: ["مين هيشوف العرض", "Who will see it"] },
        { k: "prSlides", type: "text", half: true, label: ["عدد الشرائح أو الأقسام المتوقع", "Expected slides or sections"], ph: ["١٢ شريحة", "12 slides"] },
        { k: "prContent", type: "chips", mode: "single", half: true, label: ["المحتوى جاهز؟", "Is the content ready?"], opts: [
          { v: "yes", ar: "أيوه", en: "Yes" },
          { v: "no", ar: "لأ", en: "No" },
          { v: "partly", ar: "جزئيًا", en: "Partly" }] },
        { k: "prAbout", type: "textarea", label: ["الموضوع بإختصار", "The topic, briefly"], ph: ["بنقدم إيه ولمين", "what it presents and to whom"] }
      ]
    },
    {
      id: 20, when: { k: "service", in: ["present"] },
      title: ["الستايل والمقاس", "Style & format"],
      sub: ["هوية موجودة، ألوان، ومقاس العرض.", "Existing identity, colours, and the format."],
      fields: [
        { k: "prIdentity", type: "chips", mode: "single", label: ["عندك هوية بصرية جاهزة؟", "Do you have a ready visual identity?"], opts: [
          { v: "yes", ar: "أيوه جاهزة", en: "Yes, ready" },
          { v: "no", ar: "لأ، محتاج هوية", en: "No, I need one" }] },
        { k: "prFormat", type: "chips", mode: "multi", label: ["المقاس / المنصة", "Format / platform"], opts: [
          { v: "16x9", ar: "شاشة ١٦:٩", en: "Screen 16:9" },
          { v: "4x3", ar: "شاشة ٤:٣", en: "Screen 4:3" },
          { v: "a4p", ar: "A4 عمودي (PDF)", en: "A4 portrait (PDF)" },
          { v: "a4l", ar: "A4 أفقي (PDF)", en: "A4 landscape (PDF)" },
          { v: "social", ar: "سوشيال (ستوري/بوست)", en: "Social (story/post)" }] },
        { k: "prColors", type: "text", half: true, label: ["ألوان مفضلة", "Preferred colours"], ph: ["أسماء أو أكواد", "Names or codes"] },
        { k: "prAvoid", type: "text", half: true, label: ["ألوان تتجنبها", "Colours to avoid"], ph: ["فسفوري", "fluorescent"] },
        { k: "prRefs", type: "textarea", label: ["عروض أو مراجع عاجبانك (لينكات)", "Decks or references you like (links)"], ph: ["لينكات", "Links"] }
      ]
    }
  ];

  var state = { lang: "ar", step: 1, answers: {}, open: false };
  var FIELD = {};
  STEPS.forEach(function (s) { s.fields.forEach(function (f) { FIELD[f.k] = f; }); });

  function T(k) { return L[state.lang][k]; }
  function pick(p) { return state.lang === "ar" ? p[0] : p[1]; }
  function val(k) {
    var v = state.answers[k];
    if (Array.isArray(v)) return v.length ? v : "";
    return v == null ? "" : String(v).trim();
  }
  function svcOf(v) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].v === v) return SERVICES[i];
    return null;
  }
  function optsFor(f) {
    if (!f) return [];
    if (f.typeKey) return TYPES[val("service")] || [];
    return f.opts || [];
  }
  function labelOf(k, v) {
    var f = FIELD[k];
    if (!f) return v;
    var opts = optsFor(f);
    for (var i = 0; i < opts.length; i++) if (opts[i].v === v) return state.lang === "ar" ? opts[i].ar : opts[i].en;
    if (k === "service") { var s = svcOf(v); if (s) return state.lang === "ar" ? s.ar : s.en; }
    return v;
  }
  function labelsOf(k) {
    var v = state.answers[k];
    if (!v) return [];
    return (Array.isArray(v) ? v : [v]).map(function (x) { return labelOf(k, x); });
  }
  function condOK(w) {
    if (!w) return true;
    if (Array.isArray(w)) return w.every(condOK);
    var v = val(w.k);
    var arr = Array.isArray(v) ? v : (v ? [v] : []);
    return arr.some(function (x) { return w.in.indexOf(x) > -1; });
  }
  function whenOK(w) { return condOK(w); }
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

  /* شريط الخدمات: بار بسهم يفتح قائمة بكل خدمات الموقع */
  function renderSelect(f) {
    var wrap = mk("div", "bs-select");
    var cur = svcOf(val("service"));
    var bar = mk("button", "bs-select-bar");
    bar.type = "button";
    bar.setAttribute("aria-haspopup", "listbox");
    bar.setAttribute("aria-expanded", state.open ? "true" : "false");
    if (cur) bar.appendChild(mk("span", "bs-select-num", cur.num));
    bar.appendChild(mk("span", "bs-select-name", cur ? (state.lang === "ar" ? cur.ar : cur.en) : T("pick")));
    bar.appendChild(mk("span", "bs-select-arrow"));
    bar.addEventListener("click", function () { state.open = !state.open; render(); });
    wrap.appendChild(bar);

    if (state.open) {
      var panel = mk("div", "bs-select-panel");
      panel.setAttribute("role", "listbox");
      panel.setAttribute("aria-label", T("pickOpen"));
      SERVICES.forEach(function (s) {
        var it = mk("button", "bs-opt" + (cur && cur.v === s.v ? " on" : ""));
        it.type = "button";
        it.setAttribute("role", "option");
        it.setAttribute("aria-selected", cur && cur.v === s.v ? "true" : "false");
        it.appendChild(mk("span", "bs-opt-num", s.num));
        var tx = mk("span", "bs-opt-tx");
        tx.appendChild(mk("span", "bs-opt-name", state.lang === "ar" ? s.ar : s.en));
        tx.appendChild(mk("span", "bs-opt-desc", state.lang === "ar" ? s.arD : s.enD));
        it.appendChild(tx);
        it.addEventListener("click", function () {
          if (val("service") !== s.v) { delete state.answers.workType; }
          state.answers.service = s.v;
          state.open = false;
          save();
          render();
        });
        panel.appendChild(it);
      });
      wrap.appendChild(panel);
      var col = wrap.closest ? wrap.closest(".pf-collapsible") : null;
      if (col) { col.style.maxHeight = "none"; col.style.overflow = "visible"; }
    }
    return wrap;
  }
  function escClose(e) {
    if (e.key === "Escape" && state.open) { state.open = false; render(); }
  }

  function renderChips(f) {
    var box = mk("div", "bs-chips");
    var multi = f.mode === "single" ? false : true;
    var cur = state.answers[f.k];
    var sel = multi ? (Array.isArray(cur) ? cur.slice() : []) : (cur || "");
    var opts = optsFor(f);
    opts.forEach(function (o) {
      var b = mk("button", "bs-chip", state.lang === "ar" ? o.ar : o.en);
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
          if (f.k === "workType") { save(); render(); return; }
        }
        save();
      });
      box.appendChild(b);
    });
    return box;
  }

  var siteLang = !!document.getElementById("pf-lang-toggle");
  function pageLang() {
    var l = (document.documentElement.lang || "ar").toLowerCase();
    return l.indexOf("en") === 0 ? "en" : "ar";
  }

  function render() {
    if (siteLang) state.lang = pageLang();
    var list = vis();
    host.innerHTML = "";

    var head = mk("div", "bs-head");
    head.appendChild(mk("span", "bs-count", T("count").replace("{a}", state.step).replace("{b}", list.length + 1)));
    if (!siteLang) {
      var lb = mk("button", "bs-lang", T("lang"));
      lb.type = "button";
      lb.addEventListener("click", function () { state.lang = state.lang === "ar" ? "en" : "ar"; state.open = false; save(); render(); });
      head.appendChild(lb);
    }
    host.appendChild(head);

    var rail = mk("div", "bs-rail");
    for (var i = 1; i <= list.length + 1; i++) {
      rail.appendChild(mk("span", "bs-dot" + (i < state.step ? " done" : (i === state.step ? " cur" : ""))));
    }
    host.appendChild(rail);

    if (state.step > list.length) { renderSummary(); return; }

    var def = list[state.step - 1];
    host.appendChild(mk("h3", "bs-title", pick(def.title)));
    host.appendChild(mk("p", "bs-sub", def.subKey ? T(def.subKey) : pick(def.sub)));

    var grid = mk("div", "bs-grid");
    function flush() { if (grid.children.length) { host.appendChild(grid); grid = mk("div", "bs-grid"); } }
    def.fields.forEach(function (f) {
      if (!condOK(f.when)) return;
      var wrap = mk("div", "bs-field" + (f.half ? " bs-half" : ""));
      var lab = mk("div", "bs-label", pick(f.label));
      if (f.req) lab.appendChild(mk("span", "bs-req", "*"));
      wrap.appendChild(lab);
      if (f.type === "select") { wrap.appendChild(renderSelect(f)); flush(); host.appendChild(wrap); return; }
      if (f.type === "chips") { wrap.appendChild(renderChips(f)); }
      else {
        var inp;
        if (f.type === "textarea") { inp = document.createElement("textarea"); inp.rows = 3; }
        else { inp = document.createElement("input"); inp.type = "text"; if (f.ltr) inp.classList.add("ltr"); }
        inp.id = "bf-" + f.k;
        inp.placeholder = pick(f.ph || ["", ""]);
        inp.value = val(f.k) || "";
        inp.addEventListener("input", function () { state.answers[f.k] = inp.value; save(); inp.classList.remove("bs-bad"); });
        wrap.appendChild(inp);
      }
      if (f.half) { grid.appendChild(wrap); if (grid.children.length === 2) flush(); }
      else { flush(); host.appendChild(wrap); }
    });
    flush();

    var err = mk("p", "bs-err"); err.id = "bs-err";
    host.appendChild(err);

    var nav = mk("div", "bs-nav");
    var back = mk("button", "bs-btn", T("back")); back.type = "button";
    back.addEventListener("click", function () { if (state.step > 1) { state.step--; render(); } });
    var nxt = mk("button", "bs-btn primary", state.step === list.length ? T("last") : T("next")); nxt.type = "button";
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
      if (!f.req || !condOK(f.when)) return;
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
      if (firstBad === "service") { state.open = true; render(); return; }
      if (firstBad) {
        var n = document.getElementById("bf-" + firstBad);
        if (n) { n.classList.add("bs-bad"); n.focus(); n.scrollIntoView({ block: "center", behavior: "smooth" }); }
      }
      return;
    }
    state.step++;
    state.open = false;
    save();
    render();
    host.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function summaryRows() {
    var list = vis();
    var out = [];
    var head = [];
    if (val("service")) head.push(pick(["الخدمة", "Service"]) + ": " + labelOf("service", val("service")));
    if (val("workType")) head.push(labelOf("workType", val("workType")));
    if (head.length) out.push({ title: pick(["الملخص", "Summary"]), rows: head });
    list.forEach(function (s) {
      var rows = [];
      s.fields.forEach(function (f) {
        if (f.k === "service" || f.k === "workType") return;
        if (!condOK(f.when)) return;
        var v = f.type === "chips" ? labelsOf(f.k).join("، ") : val(f.k);
        if (!v) return;
        rows.push(pick(f.label) + ": " + v);
      });
      if (rows.length) out.push({ title: pick(s.title), rows: rows });
    });
    return out;
  }

  function summaryText() {
    var lines = [T("summary"), ""];
    summaryRows().forEach(function (g) {
      lines.push(g.title);
      g.rows.forEach(function (r) { lines.push("• " + r); });
      lines.push("");
    });
    return lines.join("\n").replace(/\n+$/, "");
  }

  function copySummary(btn) {
    var txt = summaryText();
    var old = btn.textContent;
    function done() {
      btn.textContent = T("copied");
      setTimeout(function () { btn.textContent = old; }, 1800);
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(fallback);
    } else { fallback(); }
  }

  function printSummary() {
    var rows = summaryRows();
    var ar = state.lang === "ar";
    function esc(t) {
      return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    var d = new Date();
    var date = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    var body = "";
    rows.forEach(function (g) {
      body += "<section><h2>" + esc(g.title) + "</h2>";
      g.rows.forEach(function (r) {
        var i = r.indexOf(": ");
        var k = i > -1 ? r.slice(0, i) : r;
        var v = i > -1 ? r.slice(i + 2) : "";
        body += "<p><span class='k'>" + esc(k) + "</span><span class='v'>" + esc(v) + "</span></p>";
      });
      body += "</section>";
    });
    var css = "@page{size:A4;margin:14mm}" +
      "body{font-family:Tahoma,'Segoe UI',system-ui,sans-serif;color:#0b1524;margin:0;line-height:1.85}" +
      ".top{height:6px;background:#07294F;border-radius:3px;margin-bottom:18px}" +
      "h1{font-size:22px;margin:0 0 4px;color:#030F22}" +
      ".meta{font-size:11px;color:#5b6a7d;margin:0 0 18px}" +
      "section{margin:0 0 14px;padding:12px 14px;border:1px solid #dfe6ef;border-radius:10px;break-inside:avoid}" +
      "h2{font-size:12px;margin:0 0 8px;color:#0C3E77;letter-spacing:.3px}" +
      "p{margin:0 0 6px;font-size:12px;display:flex;gap:8px}" +
      ".k{color:#5b6a7d;min-width:38%;flex:0 0 auto}" +
      ".v{color:#0b1524;font-weight:600}";
    var html = "<!doctype html><html dir='" + (ar ? "rtl" : "ltr") + "' lang='" + (ar ? "ar" : "en") + "'><head><meta charset='utf-8'><title>" +
      esc(T("summary")) + "</title><style>" + css + "</style></head><body><div class='top'></div><h1>" +
      esc(T("summary")) + "</h1><p class='meta'>" + date + "</p>" + body + "</body></html>";
    var fr = document.createElement("iframe");
    fr.setAttribute("aria-hidden", "true");
    fr.style.cssText = "position:fixed;inset-inline-end:0;bottom:0;width:1px;height:1px;border:0;opacity:0";
    document.body.appendChild(fr);
    var w = fr.contentWindow;
    w.document.open(); w.document.write(html); w.document.close();
    setTimeout(function () {
      try { w.focus(); w.print(); } catch (e) {}
      setTimeout(function () { if (fr.parentNode) fr.parentNode.removeChild(fr); }, 60000);
    }, 350);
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
    var send = mk("button", "bs-btn primary", T("send")); send.type = "button";
    var copy = mk("button", "bs-btn", T("copy")); copy.type = "button";
    var pdf = mk("button", "bs-btn", T("pdf")); pdf.type = "button";
    var again = mk("button", "bs-btn", T("again")); again.type = "button";
    var fresh = mk("button", "bs-btn", T("newBrief")); fresh.type = "button";
    var status = mk("p", "bs-status");
    send.addEventListener("click", function () { sendBrief(send, status); });
    copy.addEventListener("click", function () { copySummary(copy); });
    pdf.addEventListener("click", printSummary);
    again.addEventListener("click", function () { state.step = 1; render(); });
    fresh.addEventListener("click", function () {
      state.answers = {}; state.step = 1;
      try { localStorage.removeItem(LS_KEY); } catch (e) {}
      render();
    });
    nav.appendChild(send); nav.appendChild(copy); nav.appendChild(pdf); nav.appendChild(again); nav.appendChild(fresh);
    host.appendChild(nav);
    host.appendChild(status);
  }

  function buildFD() {
    var fd = new FormData();
    fd.append("نوع الخدمة", val("service") ? labelOf("service", val("service")) : "بريف خدمة");
    if (val("workType")) fd.append("نوع الشغل", labelOf("workType", val("workType")));
    fd.append("الاسم", val("name"));
    fd.append("وسيلة التواصل", val("contact"));
    vis().forEach(function (s) {
      s.fields.forEach(function (f) {
        if (f.k === "name" || f.k === "contact" || f.k === "service" || f.k === "workType") return;
        if (!condOK(f.when)) return;
        var v = f.type === "chips" ? labelsOf(f.k).join("، ") : val(f.k);
        if (v) fd.append(f.label[0], v);
      });
    });
    fd.append("_honey", "");
    fd.append("_template", "table");
    fd.append("_captcha", "false");
    fd.append("_subject", "بريف خدمة: " + (labelOf("service", val("service")) || "") + " — " + (val("name") || ""));
    return fd;
  }

  function classicPost(data) {
    var f = document.createElement("form");
    f.method = "POST";
    f.action = "https://formsubmit.co/" + MAIL;
    f.style.display = "none";
    data.append("_next", location.origin + location.pathname + "?sent=1#pf-brief");
    data.forEach(function (v, k) {
      var i = document.createElement("input");
      i.type = "hidden"; i.name = k; i.value = v;
      f.appendChild(i);
    });
    document.body.appendChild(f);
    f.submit();
  }

  function sendBrief(btn, status) {
    btn.disabled = true;
    status.textContent = T("sending");
    var fd = buildFD();
    var t0 = Date.now();
    function ok() {
      btn.textContent = T("sent"); btn.disabled = true;
      status.textContent = T("sent");
      if (window.pfTrack) { try { window.pfTrack("brief-sent"); } catch (e) {} }
    }
    function emailNow(id) {
      var ctrl = null, timer = null;
      try {
        if (window.AbortController) { ctrl = new AbortController(); timer = setTimeout(function () { ctrl.abort(); }, 30000); }
      } catch (e) {}
      fetch("https://formsubmit.co/ajax/" + MAIL, {
        method: "POST", headers: { "Accept": "application/json" }, body: fd,
        keepalive: true, signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        if (timer) clearTimeout(timer);
        if (!r.ok) throw new Error("bad");
        return r.json();
      }).then(function () {
        if (id) { try { fetch(API + "/api/brief-emailed", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: id }), keepalive: true }); } catch (e) {} }
        ok();
      }).catch(function () {
        if (timer) clearTimeout(timer);
        classicPost(fd);
      });
    }
    var wctrl = null, wtimer = null;
    try {
      if (window.AbortController) { wctrl = new AbortController(); wtimer = setTimeout(function () { wctrl.abort(); }, 8000); }
    } catch (e) {}
    fetch(API + "/api/brief", { method: "POST", body: fd, signal: wctrl ? wctrl.signal : undefined })
      .then(function (r) {
        if (wtimer) clearTimeout(wtimer);
        if (!r.ok) throw new Error("bad");
        return r.json();
      })
      .then(function (j) {
        if (!j || !j.ok) throw new Error("bad");
        ok();
      })
      .catch(function () {
        if (wtimer) clearTimeout(wtimer);
        emailNow(null);
      });
  }

  if (siteLang) {
    try {
      new MutationObserver(function () { state.open = false; render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (e) {}
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.open) { state.open = false; render(); }
  });
  load();
  if (qs.get("lang") === "en") state.lang = "en";
  var qsSvc = qs.get("service");
  if (qsSvc === "video-shoot") qsSvc = "photo";
  if (qsSvc && svcOf(qsSvc)) state.answers.service = qsSvc;
  if (qs.get("type")) state.answers.workType = qs.get("type");
  if (qs.get("open") === "1") state.open = true;
  if (qs.get("demo") === "1") {
    state.answers.name = "سارة منصور"; state.answers.contact = "sara@example.com";
    var dsvc = state.answers.service || "cover";
    state.answers.coverAuthor = "أحمد فؤاد"; state.answers.coverTitle = "الطريق الآخر";
    state.answers.coverType = "novel"; state.answers.coverPages = "٢٤٠"; state.answers.coverSize = "A5";
    state.answers.coverAbout = "رواية عن العودة بعد سنين غياب.";
    if (!state.answers.workType) state.answers.workType = (TYPES[dsvc] && TYPES[dsvc][0]) ? TYPES[dsvc][0].v : "";
  }
  if (qs.get("step")) {
    var n = parseInt(qs.get("step"), 10);
    if (n >= 1 && n <= vis().length + 1) state.step = n;
  }
  render();
  if (qs.get("sent") === "1") {
    var okB = mk("div", "bs-status ok");
    okB.setAttribute("role", "status");
    okB.textContent = T("sent");
    host.insertBefore(okB, host.firstChild);
  }
})();
