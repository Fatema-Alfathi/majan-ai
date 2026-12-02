// مجان AI — تبديل اللغة بين العربية والإنجليزية.
// العربي هو نص الأصل. t() تترجم الجمل اللي فيها متغيرات، والمراقب يترجم أي نص ثابت يظهر في الصفحة.
(function () {
  const LANG = localStorage.getItem("majan-lang") === "en" ? "en" : "ar";
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "en" ? "ltr" : "rtl";

  const EN = {
    // عام
    "مجـان AI": "Majan AI",
    "المناقصات": "Tenders",
    "التدقيق المالي": "Financial audit",
    "القيمة المحلية المضافة": "In-Country Value",
    "أدخل بيانات الشركة": "Enter company details",
    "المناقصات المناسبة للشركة": "Tenders that fit the company",
    "ر.ع": "OMR",
    "حذف": "Delete",
    "Excel": "Excel",
    "الدرجة {grade}": "Grade {grade}",
    "الدرجة {grade} — {classes}": "Grade {grade} — {classes}",
    // الدرجات
    "ممتازة": "Excellent",
    "الممتازة": "Excellent",
    "الأولى": "First",
    "الثانية": "Second",
    "الثالثة": "Third",
    "الرابعة": "Fourth",
    "جميع الدرجات": "All grades",
    // التصنيفات
    "إنشاءات عامة": "General construction",
    "طرق وجسور وأنفاق": "Roads, bridges & tunnels",
    "مياه وصرف صحي": "Water & sewerage",
    "كهرباء وميكانيك": "Electrical & mechanical",
    "دراسات واستشارات": "Studies & consultancy",
    // المحافظات
    "مسقط": "Muscat",
    "ظفار": "Dhofar",
    "مسندم": "Musandam",
    "البريمي": "Al Buraimi",
    "الداخلية": "Ad Dakhiliyah",
    "شمال الباطنة": "North Al Batinah",
    "جنوب الباطنة": "South Al Batinah",
    "جنوب الشرقية": "South Ash Sharqiyah",
    "شمال الشرقية": "North Ash Sharqiyah",
    "الظاهرة": "Ad Dhahirah",
    "الوسطى": "Al Wusta",
    "غير محددة": "Unspecified",
    "خارج عُمان": "Outside Oman",
    // المصادر
    "إسناد": "Esnad",
    "تندرز عُمان": "Tender Oman",
    "منصة توريد": "Tawreed platform",
    "نماء لتوزيع الكهرباء": "Nama Electricity Distribution",

    // ===== صفحة المناقصات =====
    "مجـان AI — المناقصات المناسبة": "Majan AI — Matching tenders",
    "تبويب المناقصات": "Tenders",
    "الفرص الحية المكتشفة": "Live opportunities",
    "مناقصات مفتوحة مناسبة لبيانات الشركة. إسناد يفتح الإعلان، والمنصة الأصلية تُذكر إذا عُرفت. مناقصات تندرز عُمان تفتح صفحتها هناك.":
      "Open tenders that fit the company profile. Each tender opens on Esnad, Oman's official tendering portal; the original source is shown when known.",
    "بيانات الشركة": "Company profile",
    "هذه البيانات هي أساس المطابقة": "Matching is based on these details",
    "أدخل اسم الشركة وتصنيفاتها وولاياتها لتظهر المناقصات المناسبة": "Enter the company name, classifications and governorates to see matching tenders",
    "{name} · الدرجة {grade} · {classes} · {places}": "{name} · Grade {grade} · {classes} · {places}",
    "كل الولايات": "All governorates",
    "{n} ولايات": "{n} governorates",
    "اسم الشركة": "Company name",
    "الدرجة": "Grade",
    "واتساب الشركة": "Company WhatsApp",
    "التصنيفات": "Classifications",
    "الولايات": "Governorates",
    "احفظ بيانات الشركة": "Save company profile",
    "تم الحفظ على هذا المتصفح.": "Saved in this browser.",
    "مناقصات مناسبة": "Matching tenders",
    "آخر سحب": "Last update",
    "التحديث": "Refresh",
    "كل ساعة": "Every hour",
    "ابحث بالاسم أو المدينة أو الرقم": "Search by title, city or number",
    "نزّل PDF": "Download PDF",
    "أرسل الملف على واتساب": "Send via WhatsApp",
    "الكل": "All",
    "جديدة": "New",
    "خلال 7 أيام": "Within 7 days",
    "المحفوظة": "Saved",
    "المتجاهلة": "Dismissed",
    "المناقصة": "Tender",
    "الولاية": "Governorate",
    "المدينة": "City",
    "حتى": "Deadline",
    "آخر موعد": "Deadline",
    "المتبقي": "Time left",
    "التصنيف": "Classification",
    "المصدر": "Source",
    "عرض المزيد": "Show more",
    "هذه المناقصات ظهرت في آخر سحب ولم تكن في السحب السابق.": "These tenders appeared in the latest update and were not in the previous one.",
    "هذه المناقصات يُغلق تقديمها خلال 7 أيام.": "These tenders close within 7 days.",
    "هذه المناقصات محفوظة على هذا المتصفح، وهي التي تُرسل في الملف.": "These tenders are saved in this browser and are the ones sent in the file.",
    "هذه المناقصات متجاهلة. يمكن استعادتها إلى القائمة.": "These tenders are dismissed. You can restore them to the list.",
    "اختر تصنيفًا واحدًا على الأقل حتى تظهر المناقصات.": "Choose at least one classification to see tenders.",
    "اختر ولاية واحدة على الأقل حتى تظهر المناقصات.": "Choose at least one governorate to see tenders.",
    "تظهر المناقصات المفتوحة للتصنيفات المختارة، بدون تكرار. الملف وواتساب يعتمدان على المحفوظة.": "Open tenders for the chosen classifications, without duplicates. The file and WhatsApp use your saved tenders.",
    "افتح في إسناد": "Open in Esnad",
    "ابحث عنها في إسناد": "Find it in Esnad",
    "انسخ الاسم": "Copy title",
    "نُسخ ✓": "Copied ✓",
    "المصدر: {label}": "Source: {label}",
    "آخر يوم": "Last day",
    "{n} يوم": "{n} days",
    "يوم واحد": "1 day",
    "غير مذكور": "Not stated",
    "الرسوم غير مذكورة": "Fee not stated",
    "الرسوم {fee} ر.ع": "Fee {fee} OMR",
    "الرقم {number} · نُشرت {published} · {fee}": "No. {number} · Published {published} · {fee}",
    "لماذا تناسب": "Why it fits",
    "استعادة": "Restore",
    "محفوظة": "Saved",
    "احتفظ": "Keep",
    "تجاهل": "Dismiss",
    "آخر يوم للتقديم": "last day to apply",
    "متبقي {n} يوماً": "{n} days left",
    "، ودرجتها المعلنة {grades}": ", listed grades: {grades}",
    "ومحافظتها غير مذكورة في المصدر فتأكد منها في الإعلان": "its governorate isn't stated in the source, so check the notice",
    "ومحافظتها {gov} ضمن نطاق الشركة": "its governorate ({gov}) is within the company's area",
    "مناسبة لأن تصنيفها {cls}، {place}، للدرجة {grade}{listed}، والموعد مفتوح ({when}).":
      "It fits because its classification is {cls}, {place}, it is open to grade {grade}{listed}, and it is still open ({when}).",
    "لا توجد مناقصات مناسبة لتنزيلها.": "No matching tenders to download.",
    "جارٍ تجهيز الملف…": "Preparing the file…",
    "نزل ملف فيه {n} مناقصة.": "Downloaded a file of tenders ({n}).",
    "تعذر تجهيز الملف. حاول مرة أخرى.": "Couldn't prepare the file. Please try again.",
    "أدخل رقم واتساب عُمان، مثل 9689XXXXXXX.": "Enter an Omani WhatsApp number, e.g. 9689XXXXXXX.",
    "لا توجد مناقصات مناسبة لإرسالها.": "No matching tenders to send.",
    "قائمة المناقصات المحفوظة لـ {name} في الملف المرفق. أرفق ملف PDF ثم اضغط إرسال.": "Saved tenders for {name} are in the attached file. Attach the PDF, then press send.",
    "قائمة المناقصات المناسبة لـ {name} في الملف المرفق. أرفق ملف PDF ثم اضغط إرسال.": "Matching tenders for {name} are in the attached file. Attach the PDF, then press send.",
    "نزل الملف وانفتحت واتساب. أرفق الملف في المحادثة ثم اضغط إرسال.": "The file downloaded and WhatsApp opened. Attach the file in the chat, then press send.",
    "انفتحت واتساب، وتعذر تجهيز الملف. حاول التنزيل مرة أخرى.": "WhatsApp opened, but the file couldn't be prepared. Try downloading again.",
    "تعذر تحميل أداة الملف": "Couldn't load the file tool",
    // ملف PDF
    "متبقي {n} يوم": "{n} days left",
    "إسناد (ابحث بالاسم)": "Esnad (search by title)",
    "المصدر — {label}": "Source — {label}",
    "حتى {date}": "until {date}",
    "رقم {number}": "No. {number}",
    "الرقم غير مذكور": "Number not stated",
    "الدرجة غير مذكورة": "Grade not stated",
    "مناقصات مناسبة · {date}": "Matching tenders · {date}",
    "{n} مناقصة": "{n} tenders",
    "مجـان AI · صفحة {page} من {pages}": "Majan AI · Page {page} of {pages}",

    // ===== التدقيق المالي =====
    "مجـان AI — التدقيق المالي": "Majan AI — Financial audit",
    "محطة الفحص": "Checkpoint",
    "التدقيق المالي للفواتير": "Invoice audit",
    "قارني سعر الفاتورة بأمر الشراء، والكمية بإيصال المستودع، وصلاحية شهادة القيمة المحلية. السجل يُحفظ على هذا المتصفح.":
      "Compare each invoice price with its purchase order, the quantity with the warehouse receipt, and check the ICV certificate. The log is saved in this browser.",
    "فاتورة جديدة": "New invoice",
    "رقم الفاتورة": "Invoice number",
    "المادة": "Material",
    "حديد": "Steel",
    "إسمنت": "Cement",
    "أخرى": "Other",
    "البيان": "Description",
    "المورد": "Supplier",
    "اسم المورد": "Supplier name",
    "سعر أمر الشراء": "PO price",
    "سعر الفاتورة": "Invoice price",
    "كمية الأمر": "PO quantity",
    "كمية المستودع": "Received quantity",
    "شهادة ICV": "ICV certificate",
    "انتهاء الشهادة": "Certificate expiry",
    "أضيفي الفاتورة للسجل": "Add invoice to log",
    "ارجعي لنموذج البداية": "Reset to sample data",
    "حد التحمّل": "Tolerance",
    "مسار الفحص": "Audit steps",
    "سعر الفاتورة مقابل أمر الشراء": "Invoice price vs purchase order",
    "كمية المستودع مقابل الأمر": "Received quantity vs order",
    "صلاحية شهادة ICV": "ICV certificate validity",
    "اعتماد الصرف أو إيقافه": "Approve or hold payment",
    "انحراف السعر عن أمر الشراء": "Price deviation from PO",
    "سجل الفواتير": "Invoice log",
    "طباعة للمحاسب": "Print for accountant",
    "الفاتورة": "Invoice",
    "الأمر": "PO",
    "الفرق": "Difference",
    "الكمية": "Quantity",
    "القرار": "Decision",
    "كشف أحمر: {n} فاتورة فوق حد التحمّل أو بفرق كمية": "Red flags (over tolerance or quantity mismatch): {n}",
    "تنبيه ICV: {n} فاتورة": "ICV warnings: {n}",
    "فواتير السجل": "Invoices logged",
    "جاهزة للصرف": "Ready to pay",
    "موقوفة": "On hold",
    "بتنبيه شهادة": "Certificate warnings",
    "يُوقف الصرف إذا زاد سعر الفاتورة عن أمر الشراء بأكثر من {limit}%، أو إذا اختلفت كمية المستودع.":
      "Payment is held if the invoice price exceeds the purchase order by more than {limit}%, or if the received quantity differs.",
    "أضيفي فاتورة ليظهر الانحراف.": "Add an invoice to see the deviation.",
    "بدون شهادة": "No certificate",
    "السجل فارغ. أضيفي أول فاتورة من النموذج أعلاه.": "The log is empty. Add the first invoice with the form above.",
    "المستودع استلم {recv} والأمر {po}": "Warehouse received {recv}; the order was {po}",
    "السعر أعلى من الأمر بنسبة {gap}% ({po} ← {price})": "Price is {gap}% above the order ({po} → {price})",
    "شهادة {cert} منتهية": "Certificate {cert} has expired",
    "لا توجد شهادة ICV سارية": "No valid ICV certificate",
    "السعر والكمية والشهادة مطابقة. اعتماد الصرف.": "Price, quantity and certificate match. Approve payment.",
    "أوقف الصرف": "Hold payment",
    "تنبيه ICV": "ICV warning",
    "اعتماد الصرف": "Approve payment",
    "أكملي الرقم والبيان والمورد والسعرين.": "Fill in the number, description, supplier and both prices.",
    "أُضيفت {id} وصار القرار ظاهرًا في السجل.": "{id} was added and its decision is shown in the log.",
    "رجع السجل إلى فواتير البداية. يمكنك حذفها وإدخال فواتير الشركة.": "The log is back to the sample invoices. You can delete them and add the company's own.",
    "أمر الشراء": "PO price",
    "الشهادة": "Certificate",
    "الانتهاء": "Expiry",
    "الفرق٪": "Difference %",
    // بيانات تجريبية
    "إسمنت بورتلاند — طن": "Portland cement — ton",
    "حديد تسليح 16 مم — طن": "Rebar 16 mm — ton",
    "حديد تسليح 12 مم — طن": "Rebar 12 mm — ton",
    "إسمنت بورتلاند": "Portland cement",
    "حديد تسليح 16 مم": "Rebar 16 mm",
    "حديد تسليح 12 مم": "Rebar 12 mm",
    "طن": "ton",
    "حبة": "piece",
    "وحدة": "unit",
    "بلوك أسمنتي 20 سم": "Concrete block 20 cm",
    "إسمنت الجبل": "Al Jabal Cement",
    "الأفق للاستيراد المعدني": "Horizon Metal Imports",
    "النجم للحديد والتجارة": "Al Najm Steel Trading",
    "مصنع السهل للحديد": "Al Sahl Steel Works",
    "الوادي للحصى والرمال": "Al Wadi Aggregates",
    "الريان للكهرباء — مؤسسة عمانية": "Al Rayyan Electrical — Omani SME",
    "نسيم للتكييف": "Naseem Cooling",
    // المخزن
    "مخزن الشركة": "Company inventory",
    "الفواتير المعتمدة أو التي عليها تنبيه ICV تدخل المخزن تلقائيًا بكمية المستودع وسعر الفاتورة. الفواتير الموقوفة لا تدخل. أضيفي باقي المواد والمعدات يدويًا.":
      "Approved invoices, and those with an ICV warning, enter the inventory automatically at the received quantity and invoice price. Invoices on hold don't. Add other materials and equipment by hand.",
    "الوحدة": "Unit",
    "الكمية المتوفرة": "Quantity in stock",
    "تكلفة الوحدة": "Unit cost",
    "أضيفي للمخزن": "Add to inventory",
    "المتوفر": "In stock",
    "القيمة": "Value",
    "من الفواتير": "From invoices",
    "يدوي": "Manual",
    "المخزن فارغ. أضيفي أول مادة من النموذج أعلاه.": "The inventory is empty. Add the first item with the form above.",
    // عرض المناقصة
    "عرض المناقصة": "Tender bid",
    "جاري تحميل المناقصات…": "Loading tenders…",
    "تعذر تحميل المناقصات.": "Couldn't load tenders.",
    "لا توجد مناقصة مفتوحة تناسب بيانات الشركة الحالية. عدّلي التصنيفات أو الولايات من صفحة المناقصات.":
      "No open tender fits the current company profile. Adjust the classifications or governorates on the Tenders page.",
    "{n} مناقصة مفتوحة تناسب الشركة. اختاري مناقصة واكتبي بنود العرض من كراسة الشروط، والصفحة تحسب كم يغطي المخزن وكم لازم يُشترى وسعر العرض.":
      "{n} open tenders fit the company. Pick one and enter the bid items from the tender documents; the page works out what stock covers, what must be bought, and the bid price.",
    "{title} — {gov} · آخر موعد {date}": "{title} — {gov} · deadline {date}",
    "افتحي الإعلان": "Open the notice",
    "سعر العرض": "Bid price",
    "التكلفة": "Cost",
    "الربح المتوقع": "Expected profit",
    "تغطية المخزن للمواد": "Materials covered by stock",
    "البند": "Item",
    "من المخزن": "From stock",
    "سعر شراء الوحدة": "Unit purchase price",
    "يُغطّى من المخزن": "Covered by stock",
    "للشراء": "To buy",
    "شراء من السوق": "Buy from market",
    "وصف البند": "Item description",
    "السعر": "Price",
    "اكتبي سعر الشراء": "Enter the purchase price",
    "مكتمل": "Covered",
    "لا توجد بنود بعد. أضيفي بنود جدول الكميات من كراسة المناقصة.": "No items yet. Add the bill-of-quantities items from the tender documents.",
    "أضيفي بندًا": "Add item",
    "عمالة ونقل ومصاريف أخرى": "Labour, transport & other costs",
    "هامش الربح %": "Profit margin %",
    "تكلفة المواد من المخزن {stock} · مواد للشراء {buy} · مصاريف أخرى {extra} · هامش {margin}%":
      "Materials from stock {stock} · Materials to buy {buy} · Other costs {extra} · Margin {margin}%",
    "نواقص للشراء قبل التنفيذ: {list}": "Shortfall to buy before execution: {list}",
    "بند": "Item",
    "المخزن يغطي كل بنود العرض.": "Stock covers every bid item.",
    "Excel للعرض": "Bid to Excel",
    "طباعة العرض": "Print bid",
    "المادة من المخزن": "Stock material",
    "سعر الشراء": "Purchase price",
    "شراء": "Buy",
    "مصاريف أخرى": "Other costs",
    "سعر العرض (هامش {margin}%)": "Bid price ({margin}% margin)",

    // ===== القيمة المحلية =====
    "مجـان AI — القيمة المحلية المضافة": "Majan AI — In-Country Value",
    "تبويب القيمة المحلية المضافة": "In-Country Value",
    "مؤشر الثقة — القيمة المحلية المضافة": "Trust index — In-Country Value (ICV)",
    "النسبة تُحسب من شهادات الموردين في هذا النموذج. ليست من فواتير الشركة الحقيقية بعد.":
      "The score is calculated from the suppliers' certificates in this demo. It is not yet based on the company's real invoices.",
    "نسبة القيمة المحلية المضافة": "ICV score",
    "الهدف التنافسي": "Competitive target",
    "الفجوة": "Gap",
    "مشتريات 498,000 ر.ع": "Purchases 498,000 OMR",
    "محاكي «ماذا لو»": "What-if simulator",
    "من مورد (أجنبي/ضعيف)": "From supplier (foreign / low ICV)",
    "إلى مورد (محلي)": "To supplier (local)",
    "الحالي": "Current",
    "بعد التحويل": "After switching",
    "الأثر": "Impact",
    "{n} نقطة": "{n} points",
    "تقويم انتهاء الشهادات": "Certificate expiry calendar",
    "تذكير قبل 30 و15 و7 أيام.": "Reminders 30, 15 and 7 days ahead.",
    "بطاقات الشهادات": "Certificate cards",
    "اقتراحات": "Suggestions",
    "جدّد شهادة النجم للحديد أو أوقف الشراء منها. شهادة ICV-DEMO-1188 انتهت في 31 ديسمبر 2025.":
      "Renew Al Najm Steel's certificate or stop buying from them. Certificate ICV-DEMO-1188 expired on 31 December 2025.",
    "حوّل شراء الحديد من الأفق للاستيراد إلى مصنع السهل للحديد لرفع النسبة.":
      "Move steel purchases from Horizon Metal Imports to Al Sahl Steel Works to raise the score.",
    "أبقِ الركام من الوادي للحصى والرمال. المؤسسة العمانية الصغيرة ترفع القيمة المحلية.":
      "Keep buying aggregates from Al Wadi Aggregates. Omani SMEs raise the ICV score.",
    "القيمة المحلية": "ICV",
    "بلغت الهدف": "Target reached",
    "تحت الهدف": "Below target",
    "تنبيه: شهادات منتهية — {names}": "Warning: expired certificates — {names}",
    "لا توجد شهادات منتهية في النموذج.": "No expired certificates in the demo.",
    "منتهية منذ {n} يوماً": "Expired {n} days ago",
    "متبقٍ {n} يوماً": "{n} days left",
    "شهادة منتهية — لا تُحتسب": "Expired certificate — not counted",
    "صحار · حديد تسليح · مواد": "Sohar · Rebar · Materials",
    "مسقط · حديد تسليح · مواد": "Muscat · Rebar · Materials",
    "الرسيل · إسمنت · مواد": "Rusayl · Cement · Materials",
    "صلالة · ركام ورمال · مواد": "Salalah · Aggregates & sand · Materials",
    "السيب · أعمال كهربائية · باطن": "Seeb · Electrical works · Subcontractor",
    "مسقط · تكييف · باطن": "Muscat · HVAC · Subcontractor",
  };

  function t(ar, vars) {
    let text = LANG === "en" && Object.prototype.hasOwnProperty.call(EN, ar) ? EN[ar] : ar;
    if (vars) text = text.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match));
    return text;
  }
  // يجمع قائمة بفاصلة اللغة، ويترجم كل عنصر معروف.
  function tj(list) {
    return (list || []).map((item) => t(item)).join(LANG === "en" ? ", " : "، ");
  }
  window.LANG = LANG;
  window.t = t;
  window.tj = tj;

  if (LANG === "en") {
    const ATTRS = ["placeholder", "title", "data-label", "aria-label"];
    const fixText = (node) => {
      const raw = node.nodeValue;
      const key = raw.trim();
      if (key && Object.prototype.hasOwnProperty.call(EN, key)) node.nodeValue = raw.replace(key, EN[key]);
    };
    const fixElement = (element) => {
      for (const name of ATTRS) {
        const value = element.getAttribute && element.getAttribute(name);
        if (value && Object.prototype.hasOwnProperty.call(EN, value.trim())) element.setAttribute(name, EN[value.trim()]);
      }
    };
    const walk = (root) => {
      if (root.nodeType === Node.TEXT_NODE) return fixText(root);
      if (root.nodeType !== Node.ELEMENT_NODE) return;
      if (root.tagName === "SCRIPT" || root.tagName === "STYLE") return;
      fixElement(root);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        if (node.nodeType === Node.TEXT_NODE) fixText(node);
        else fixElement(node);
        node = walker.nextNode();
      }
    };
    const start = () => {
      document.title = t(document.title.trim());
      walk(document.body);
      new MutationObserver((records) => {
        for (const record of records) {
          if (record.type === "characterData") fixText(record.target);
          else record.addedNodes.forEach(walk);
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    };
    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start, { once: true });
  }

  // زر اللغة في الشريط الجانبي.
  const addToggle = () => {
    const brand = document.querySelector(".sidebar .brand");
    if (!brand || document.querySelector(".lang-toggle")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lang-toggle";
    button.textContent = LANG === "en" ? "العربية" : "English";
    button.setAttribute("aria-label", LANG === "en" ? "التبديل إلى العربية" : "Switch to English");
    button.addEventListener("click", () => {
      localStorage.setItem("majan-lang", LANG === "en" ? "ar" : "en");
      location.reload();
    });
    brand.after(button);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addToggle, { once: true });
  else addToggle();
})();
