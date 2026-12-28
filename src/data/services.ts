import type { LocalizedText } from "@/types";

export interface ServiceDetail {
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  placeholderLabel: LocalizedText;
  installationProcess: LocalizedText[];
  suitableProjects: LocalizedText[];
  benefits: LocalizedText[];
}

export const pricingNote: LocalizedText = {
  en: "Installation pricing is quoted per project and depends on total area, site location across Saudi Arabia, subfloor condition, and specific installation requirements.",
  ar: "يتم تسعير التركيب حسب كل مشروع بناءً على المساحة الإجمالية، وموقع المشروع في المملكة، وحالة السطح، ومتطلبات التركيب الخاصة.",
};

export const servicesData: ServiceDetail[] = [
  {
    slug: "vinyl-flooring",
    title: { en: "Vinyl Flooring", ar: "أرضيات الفينيل" },
    shortDescription: {
      en: "Smooth, seamless sheet and roll vinyl installation for clinics, offices, and residential interiors.",
      ar: "تركيب رولات وألواح الفينيل بسلاسة ودقة للعيادات والمكاتب والمساحات السكنية.",
    },
    fullDescription: {
      en: "We provide dedicated installation services for client-supplied sheet and roll vinyl flooring. Our team prepares the subfloor, aligns seams accurately, and finishes edges cleanly for a hygienic, durable surface.",
      ar: "نقدم خدمات تركيب متخصصة لأرضيات الفينيل (الرولات والألواح) التي يوفرها العميل. يقوم فريقنا بتجهيز السطح ومحاذاة الفواصل بدقة وتشطيب الحواف بشكل نظيف.",
    },
    placeholderLabel: {
      en: "Demo Placeholder — Vinyl Flooring Installation",
      ar: "نموذج عرض — تركيب أرضيات الفينيل",
    },
    installationProcess: [
      { en: "Subfloor inspection, cleaning, and moisture/level check", ar: "فحص السطح وتنظيفه والتأكد من الاستواء" },
      { en: "Layout planning to minimize visible seams", ar: "تخطيط التوزيع لتقليل الفواصل الظاهرة" },
      { en: "Adhesive application and precision sheet fitting", ar: "توزيع المادة اللاصقة وتثبيت الفينيل بدقة" },
      { en: "Rolling, seam finishing, and perimeter trimming", ar: "الضغط بالأسطوانة وتشطيب الفواصل والحواف" },
    ],
    suitableProjects: [
      { en: "Medical clinics & healthcare rooms", ar: "العيادات الطبية والمرافق الصحية" },
      { en: "Corporate offices & corridors", ar: "المكاتب الإدارية والممرات" },
      { en: "Residential kitchens & living areas", ar: "المطابخ وغرف المعيشة السكنية" },
    ],
    benefits: [
      { en: "Clean, tight seams for easier daily maintenance", ar: "فواصل محكمة تسهل التنظيف اليومي" },
      { en: "Proper adhesive bonding to prevent bubbling or lifting", ar: "تثبيت احترافي يمنع الانتفاخ أو الانفصال" },
      { en: "Neat transitions around doorways and fixtures", ar: "تشطيب أنيق عند الأبواب والزوايا" },
    ],
  },
  {
    slug: "lvt-flooring",
    title: { en: "LVT Flooring", ar: "أرضيات LVT" },
    shortDescription: {
      en: "Precision luxury vinyl tile and plank fitting with tight joints and clean perimeter finishing.",
      ar: "تركيب دقيق لألواح وبلاط الفينيل الفاخر مع فواصل محكمة وتشطيب أنيق للحواف.",
    },
    fullDescription: {
      en: "Our LVT installation service covers both glue-down and click-lock luxury vinyl planks and tiles supplied by the client. We focus on straight alignment, balanced plank staggering, and clean perimeter detailing.",
      ar: "تشمل خدمة تركيب LVT الألواح والبلاط الفاخر بنظام اللصق أو التعشيق التي يوفرها العميل، مع التركيز على استقامة الخطوط وتوازن التوزيع.",
    },
    placeholderLabel: {
      en: "Demo Placeholder — LVT Flooring Installation",
      ar: "نموذج عرض — تركيب أرضيات LVT",
    },
    installationProcess: [
      { en: "Subfloor flatness verification and sweeping", ar: "التحقق من استواء السطح وتنظيفه" },
      { en: "Reference line marking and plank stagger layout", ar: "تحديد خطوط المرجع وتوزيع الألواح" },
      { en: "Precision cutting and plank/tile installation", ar: "القص الدقيق وتركيب الألواح والبلاط" },
      { en: "Edge profiling and final surface inspection", ar: "تشطيب الحواف والفحص النهائي للسطح" },
    ],
    suitableProjects: [
      { en: "Villas, apartments & residential interiors", ar: "الفلل والشقق السكنية" },
      { en: "Retail showrooms & boutiques", ar: "المعارض والمتاجر" },
      { en: "Hospitality suites & executive offices", ar: "أجنحة الضيافة والمكاتب التنفيذية" },
    ],
    benefits: [
      { en: "Consistent joint alignment across large rooms", ar: "تناسق الفواصل في المساحات الواسعة" },
      { en: "Reduced material waste through planned cutting", ar: "تقليل الهدر عبر التخطيط المسبق للقص" },
      { en: "Smooth transitions between adjacent rooms", ar: "انتقالات سلسة بين الغرف المتجاورة" },
    ],
  },
  {
    slug: "carpet-tiles",
    title: { en: "Carpet Tiles", ar: "بلاط السجاد" },
    shortDescription: {
      en: "Modular carpet tile installation aligned for corporate offices, hospitality, and commercial halls.",
      ar: "تركيب بلاط السجاد المعياري للمكاتب والشركات وقطاع الضيافة والقاعات التجارية.",
    },
    fullDescription: {
      en: "We install modular carpet tiles for commercial and institutional spaces. Our crew follows directional arrow patterns, ensures tight tile-to-tile contact, and uses appropriate tackifier adhesives for future tile replacement.",
      ar: "نقوم بتركيب بلاط السجاد المعياري للمساحات التجارية والمؤسسية وفق اتجاهات التصميم المحددة وبالتصاق محكم يسهل استبدال البلاط مستقبلاً.",
    },
    placeholderLabel: {
      en: "Demo Placeholder — Carpet Tiles Installation",
      ar: "نموذج عرض — تركيب بلاط السجاد",
    },
    installationProcess: [
      { en: "Center-line chalking for balanced room symmetry", ar: "تحديد خطوط المنتصف لتوازن الغرفة" },
      { en: "Tackifier adhesive application across the floor", ar: "توزيع اللاصق المخصص لبلاط السجاد" },
      { en: "Directional or quarter-turn tile placement", ar: "تركيب البلاط وفق النمط المطلوب" },
      { en: "Perimeter cutting around columns and walls", ar: "القص الدقيق حول الأعمدة والجدران" },
    ],
    suitableProjects: [
      { en: "Corporate headquarters & open-plan offices", ar: "مقار الشركات والمكاتب المفتوحة" },
      { en: "Conference halls & meeting rooms", ar: "قاعات المؤتمرات والاجتماعات" },
      { en: "Hotels, lounges & educational centers", ar: "الفنادق والصالات والمراكز التعليمية" },
    ],
    benefits: [
      { en: "Aligned grid lines with no visible gaps", ar: "خطوط شبكية مستقيمة دون فراغات" },
      { en: "Easy future replacement of individual tiles", ar: "سهولة استبدال أي بلاطة مستقبلاً" },
      { en: "Fast, low-disruption commercial installation", ar: "تنفيذ سريع بأقل تأثير على سير العمل" },
    ],
  },
  {
    slug: "pvc-flooring",
    title: { en: "PVC Flooring", ar: "أرضيات PVC" },
    shortDescription: {
      en: "Durable PVC flooring installation suited for high-traffic commercial and institutional environments.",
      ar: "تركيب أرضيات PVC المتينة المناسبة للمنشآت التجارية والمؤسسية ذات الحركة الكثيفة.",
    },
    fullDescription: {
      en: "Our team installs client-supplied PVC flooring systems engineered for heavy foot traffic. We prioritize strong bonding, flat seams, and clean wall-to-floor transitions.",
      ar: "يقوم فريقنا بتركيب أنظمة أرضيات PVC التي يوفرها العميل والمخصصة للحركة الكثيفة، مع التركيز على قوة التثبيت واستواء الفواصل.",
    },
    placeholderLabel: {
      en: "Demo Placeholder — PVC Flooring Installation",
      ar: "نموذج عرض — تركيب أرضيات PVC",
    },
    installationProcess: [
      { en: "Subfloor cleaning and surface readiness check", ar: "تنظيف السطح والتحقق من جاهزيته" },
      { en: "Dry-laying and acclimation of PVC rolls/tiles", ar: "فرد الأرضية وتهيئتها قبل التثبيت" },
      { en: "Full-spread adhesive bonding", ar: "التثبيت الكامل بالمادة اللاصقة" },
      { en: "Rolling and edge sealing", ar: "الضغط بالأسطوانة وإغلاق الحواف" },
    ],
    suitableProjects: [
      { en: "Schools, universities & training facilities", ar: "المدارس والجامعات ومراكز التدريب" },
      { en: "Retail stores & high-traffic corridors", ar: "المتاجر والممرات ذات الحركة الكثيفة" },
      { en: "Commercial kitchens & service areas", ar: "المناطق التجارية والخدمية" },
    ],
    benefits: [
      { en: "Built to withstand heavy daily foot traffic", ar: "تتحمل الحركة اليومية الكثيفة" },
      { en: "Secure adhesion that resists edge curling", ar: "تثبيت قوي يمنع التفاف الحواف" },
      { en: "Clean, uniform appearance across large zones", ar: "مظهر موحد ونظيف في المساحات الكبيرة" },
    ],
  },
  {
    slug: "tile-installation",
    title: { en: "Tile Installation", ar: "تركيب البلاط" },
    shortDescription: {
      en: "Accurate floor tile alignment, spacing, and grouting for residential and commercial spaces.",
      ar: "تركيب البلاط بدقة عالية في المحاذاة والفواصل والترويب للمساحات السكنية والتجارية.",
    },
    fullDescription: {
      en: "We provide professional floor tile installation for ceramic, porcelain, and stone tiles supplied by the client. Our focus is level placement, consistent grout lines, and clean finishing.",
      ar: "نقدم خدمة تركيب احترافية لبلاط السيراميك والبورسلان والحجر الذي يوفره العميل، مع التركيز على الاستواء وتوحيد الفواصل والتشطيب النظيف.",
    },
    placeholderLabel: {
      en: "Demo Placeholder — Tile Installation",
      ar: "نموذج عرض — تركيب البلاط",
    },
    installationProcess: [
      { en: "Surface leveling and layout grid preparation", ar: "تسوية السطح وتخطيط شبكة التوزيع" },
      { en: "Adhesive/mortar combing and level tile setting", ar: "فرد الغراء وتثبيت البلاط بمستوى موحد" },
      { en: "Spacer alignment for uniform grout joints", ar: "ضبط الفواصل لتوحيد خطوط الترويب" },
      { en: "Grouting and thorough post-installation cleaning", ar: "الترويب والتنظيف الشامل بعد التركيب" },
    ],
    suitableProjects: [
      { en: "Residential villas, lobbies & terraces", ar: "الفلل والمداخل والشرفات" },
      { en: "Commercial lobbies & retail floors", ar: "البهو التجاري وأرضيات المعارض" },
      { en: "Hospitality & public building corridors", ar: "مرافق الضيافة والمباني العامة" },
    ],
    benefits: [
      { en: "Flat, lippage-free tile surfaces", ar: "أسطح مستوية خالية من التفاوت" },
      { en: "Consistent, clean grout lines", ar: "خطوط ترويب متناسقة ونظيفة" },
      { en: "Durable bonding for long-term performance", ar: "تثبيت متين يدوم طويلاً" },
    ],
  },
  {
    slug: "self-leveling",
    title: { en: "Self-Leveling", ar: "التسوية الذاتية" },
    shortDescription: {
      en: "Subfloor self-leveling compound application to achieve a flat, stable base prior to installation.",
      ar: "تطبيق مواد التسوية الذاتية للحصول على سطح مستوٍ وثابت قبل تركيب الأرضيات.",
    },
    fullDescription: {
      en: "A flat subfloor is essential before installing vinyl, LVT, PVC, or carpet tiles. Our self-leveling service prepares uneven concrete slabs to create a smooth, level foundation.",
      ar: "استواء السطح أساسي قبل تركيب الفينيل أو LVT أو PVC أو بلاط السجاد. تعمل خدمة التسوية الذاتية على معالجة الأرضيات الخرسانية غير المستوية لتوفير قاعدة ناعمة ومستوية.",
    },
    placeholderLabel: {
      en: "Demo Placeholder — Self-Leveling Subfloor",
      ar: "نموذج عرض — التسوية الذاتية للأرضيات",
    },
    installationProcess: [
      { en: "Concrete slab cleaning and crack/gap sealing", ar: "تنظيف الخرسانة ومعالجة الشقوق والفجوات" },
      { en: "Primer application for optimal compound bonding", ar: "تطبيق البرايمر لضمان تماسك مادة التسوية" },
      { en: "Controlled mixing and pouring of leveling compound", ar: "خلط وصب مادة التسوية بدقة" },
      { en: "Spiked-roller finishing and curing check", ar: "التمرير بالأسطوانة المسننة وفحص الجفاف" },
    ],
    suitableProjects: [
      { en: "Pre-installation prep for vinyl & LVT", ar: "التجهيز المسبق لتركيب الفينيل وLVT" },
      { en: "Commercial renovations with uneven slabs", ar: "مشاريع التجديد ذات الأرضيات غير المستوية" },
      { en: "Healthcare & office floor upgrades", ar: "تطوير أرضيات المكاتب والمنشآت الصحية" },
    ],
    benefits: [
      { en: "Eliminates dips and unevenness before flooring", ar: "يعالج الانخفاضات وعدم الاستواء قبل التركيب" },
      { en: "Prevents telegraphing through thin vinyl/LVT", ar: "يمنع ظهور عيوب السطح تحت الفينيل" },
      { en: "Creates a reliable base for adhesive bonding", ar: "يوفر قاعدة موثوقة لتماسك المواد اللاصقة" },
    ],
  },
  {
    slug: "epoxy-flooring",
    title: { en: "Epoxy Flooring", ar: "أرضيات الإيبوكسي" },
    shortDescription: {
      en: "Industrial and commercial epoxy floor system application for warehouses, garages, and facilities.",
      ar: "تطبيق أنظمة أرضيات الإيبوكسي للمستودعات والمواقف والمنشآت التجارية والصناعية.",
    },
    fullDescription: {
      en: "We apply client-specified epoxy floor systems for industrial, commercial, and parking environments. Our process emphasizes thorough surface preparation, primer bonding, and even coat application.",
      ar: "نقوم بتطبيق أنظمة أرضيات الإيبوكسي للمستودعات والمواقف والمنشآت التجارية والصناعية، مع التركيز على تجهيز السطح وتطبيق الطبقات بشكل متساوٍ.",
    },
    placeholderLabel: {
      en: "Demo Placeholder — Epoxy Flooring Application",
      ar: "نموذج عرض — تطبيق أرضيات الإيبوكسي",
    },
    installationProcess: [
      { en: "Mechanical surface preparation and dust removal", ar: "تجهيز السطح ميكانيكياً وإزالة الغبار" },
      { en: "Epoxy primer coat application", ar: "تطبيق طبقة الأساس (البرايمر)" },
      { en: "Base and topcoat epoxy application", ar: "تطبيق طبقات الإيبوكسي بالتساوي" },
      { en: "Curing inspection prior to handover", ar: "فحص الجفاف التام قبل التسليم" },
    ],
    suitableProjects: [
      { en: "Warehouses & logistics centers", ar: "المستودعات ومراكز الخدمات اللوجستية" },
      { en: "Parking garages & workshops", ar: "مواقف السيارات والورش" },
      { en: "Commercial storage & utility rooms", ar: "غرف التخزين والمرافق التجارية" },
    ],
    benefits: [
      { en: "Seamless, easy-to-clean industrial surface", ar: "سطح صناعي متصل وسهل التنظيف" },
      { en: "Strong adhesion to properly prepared concrete", ar: "التصاق قوي بالخرسانة المجهزة" },
      { en: "Clean, uniform finish across large bays", ar: "تشطيب نظيف وموحد للمساحات الواسعة" },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((service) => service.slug === slug);
}

export function getRelatedServices(
  currentSlug: string,
  limit = 3
): ServiceDetail[] {
  return servicesData
    .filter((service) => service.slug !== currentSlug)
    .slice(0, limit);
}
