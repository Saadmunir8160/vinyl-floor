import type { LocalizedText } from "@/types";

export interface TrustItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface WhyChooseUsItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProjectPlaceholder {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  location: LocalizedText;
}

export interface CoverageCity {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
}

export const heroContent = {
  eyebrow: {
    en: "Jeddah • All Saudi Arabia",
    ar: "جدة • جميع أنحاء المملكة",
  },
  headline: {
    en: "Professional Flooring Installation Across Saudi Arabia.",
    ar: "تركيب احترافي للأرضيات في جميع أنحاء المملكة العربية السعودية.",
  },
  subtitle: {
    en: "Reliable flooring installation solutions for residential, commercial and industrial projects.",
    ar: "حلول تركيب أرضيات موثوقة للمشاريع السكنية والتجارية والصناعية.",
  },
  primaryCta: {
    en: "Request a Project Quote",
    ar: "اطلب عرض سعر للمشروع",
  },
  secondaryCta: {
    en: "WhatsApp Us",
    ar: "تواصل عبر واتساب",
  },
};

export const trustItems: TrustItem[] = [
  {
    id: "professional-installation",
    title: {
      en: "Professional Installation",
      ar: "تركيب احترافي",
    },
    description: {
      en: "Experienced installation teams following clean subfloor preparation and precise fitting standards.",
      ar: "فرق تركيب متمرسة تلتزم بتجهيز السطح ودقة التنفيذ وفق أعلى المعايير.",
    },
  },
  {
    id: "flexible-capacity",
    title: {
      en: "Flexible Project Capacity",
      ar: "مرونة في حجم المشاريع",
    },
    description: {
      en: "Structured teams adaptable to single-room residential work or multi-floor commercial schedules.",
      ar: "فرق عمل مرنة تتكيف مع المشاريع السكنية الصغيرة أو الجداول التجارية متعددة الطوابق.",
    },
  },
  {
    id: "nationwide-service",
    title: {
      en: "Nationwide Service",
      ar: "تغطية شاملة للمملكة",
    },
    description: {
      en: "Based in Jeddah with mobile installation crews serving clients across Saudi Arabia.",
      ar: "مقرنا في جدة مع فرق تركيب متنقلة لخدمة العملاء في جميع مناطق المملكة.",
    },
  },
  {
    id: "quality-workmanship",
    title: {
      en: "Quality Workmanship",
      ar: "جودة وإتقان العمل",
    },
    description: {
      en: "Attention to seams, edges, transitions, and leveling for a durable, refined finish.",
      ar: "اهتمام دقيق بالفواصل والحواف والتسوية لضمان تشطيب متين ومتقن.",
    },
  },
];

export const servicesHeading = {
  eyebrow: {
    en: "Our Services",
    ar: "خدماتنا",
  },
  title: {
    en: "Specialized Flooring Installation",
    ar: "خدمات تركيب الأرضيات المتخصصة",
  },
  description: {
    en: "We focus exclusively on professional installation—working with your supplied materials to deliver clean, accurate results.",
    ar: "نركز حصرياً على التركيب الاحترافي، ونعمل مع المواد التي توفرونها لتقديم نتائج دقيقة ونظيفة.",
  },
};

export const servicesList: ServiceItem[] = [
  {
    id: "vinyl",
    title: { en: "Vinyl Flooring", ar: "أرضيات الفينيل" },
    description: {
      en: "Smooth, seamless sheet and roll vinyl installation for clinics, offices, and residential interiors.",
      ar: "تركيب رولات وألواح الفينيل بسلاسة ودقة للعيادات والمكاتب والمساحات السكنية.",
    },
  },
  {
    id: "lvt",
    title: { en: "LVT Flooring", ar: "أرضيات LVT" },
    description: {
      en: "Precision luxury vinyl tile and plank fitting with tight joints and clean perimeter finishing.",
      ar: "تركيب دقيق لألواح وبلاط الفينيل الفاخر مع فواصل محكمة وتشطيب أنيق للحواف.",
    },
  },
  {
    id: "carpet-tiles",
    title: { en: "Carpet Tiles", ar: "بلاط السجاد" },
    description: {
      en: "Modular carpet tile installation aligned for corporate offices, hospitality, and commercial halls.",
      ar: "تركيب بلاط السجاد المعياري للمكاتب والشركات وقطاع الضيافة والقاعات التجارية.",
    },
  },
  {
    id: "pvc",
    title: { en: "PVC Flooring", ar: "أرضيات PVC" },
    description: {
      en: "Durable PVC flooring installation suited for high-traffic commercial and institutional environments.",
      ar: "تركيب أرضيات PVC المتينة المناسبة للمنشآت التجارية والمؤسسية ذات الحركة الكثيفة.",
    },
  },
  {
    id: "tile",
    title: { en: "Tile Installation", ar: "تركيب البلاط" },
    description: {
      en: "Accurate floor tile alignment, spacing, and grouting for residential and commercial spaces.",
      ar: "تركيب البلاط بدقة عالية في المحاذاة والفواصل والترويب للمساحات السكنية والتجارية.",
    },
  },
  {
    id: "self-leveling",
    title: { en: "Self-Leveling", ar: "التسوية الذاتية" },
    description: {
      en: "Subfloor self-leveling compound application to achieve a flat, stable base prior to installation.",
      ar: "تطبيق مواد التسوية الذاتية للحصول على سطح مستوٍ وثابت قبل تركيب الأرضيات.",
    },
  },
  {
    id: "epoxy",
    title: { en: "Epoxy Flooring", ar: "أرضيات الإيبوكسي" },
    description: {
      en: "Industrial and commercial epoxy floor system application for warehouses, garages, and facilities.",
      ar: "تطبيق أنظمة أرضيات الإيبوكسي للمستودعات والمواقف والمنشآت التجارية والصناعية.",
    },
  },
];

export const whyChooseUsHeading = {
  eyebrow: { en: "Why Choose Us", ar: "لماذا تختارنا" },
  title: {
    en: "Built on Reliability & Clear Execution",
    ar: "نلتزم بالموثوقية ووضوح التنفيذ",
  },
  description: {
    en: "From initial site assessment to final handover, our process is structured to keep your project on schedule.",
    ar: "من المعاينة الأولية للموقع وحتى التسليم النهائي، نعمل وفق خطة منظمة للحفاظ على جدول مشروعك.",
  },
};

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: "workmanship",
    title: { en: "Professional Workmanship", ar: "إتقان واحترافية" },
    description: {
      en: "Dedicated installation specialists focused on clean cuts, proper adhesives, and lasting alignment.",
      ar: "فنيون متخصصون يركزون على دقة القص والمواد اللاصقة المناسبة واستقامة التركيب.",
    },
  },
  {
    id: "coordination",
    title: { en: "Project Coordination", ar: "تنسيق المشاريع" },
    description: {
      en: "Smooth coordination with site engineers, contractors, and property managers to avoid delays.",
      ar: "تنسيق سلس مع مهندسي الموقع والمقاولين ومديري المشاريع لتجنب أي تأخير.",
    },
  },
  {
    id: "reliability",
    title: { en: "Dependable Scheduling", ar: "الالتزام بالمواعيد" },
    description: {
      en: "Clear timelines and disciplined on-site execution tailored to your handover requirements.",
      ar: "جداول زمنية واضحة وتنفيذ منضبط في الموقع يتوافق مع متطلبات التسليم.",
    },
  },
  {
    id: "communication",
    title: { en: "Direct Communication", ar: "تواصل مباشر" },
    description: {
      en: "Responsive updates via WhatsApp and direct site supervision throughout every phase.",
      ar: "تحديثات سريعة عبر واتساب وإشراف مباشر في الموقع خلال جميع مراحل العمل.",
    },
  },
];

export const projectsHeading = {
  eyebrow: { en: "Featured Projects", ar: "مشاريع مختارة" },
  title: {
    en: "Installation Showcase",
    ar: "معرض أعمال التركيب",
  },
  description: {
    en: "Demo placeholders below represent our installation categories until real project photography is added.",
    ar: "النماذج أدناه توضح فئات التركيب لدينا كصور تجريبية لحين إضافة صور المشاريع الفعلية.",
  },
};

export const projectPlaceholders: ProjectPlaceholder[] = [
  {
    id: "proj-1",
    title: { en: "Commercial Office Carpet & LVT", ar: "مكاتب تجارية — سجاد وLVT" },
    category: { en: "Demo Placeholder", ar: "نموذج عرض تجريبي" },
    location: { en: "Jeddah", ar: "جدة" },
  },
  {
    id: "proj-2",
    title: { en: "Medical Facility Seamless Vinyl", ar: "منشأة طبية — فينيل غير ملحوم" },
    category: { en: "Demo Placeholder", ar: "نموذج عرض تجريبي" },
    location: { en: "Riyadh", ar: "الرياض" },
  },
  {
    id: "proj-3",
    title: { en: "Industrial Warehouse Epoxy", ar: "مستودع صناعي — إيبوكسي" },
    category: { en: "Demo Placeholder", ar: "نموذج عرض تجريبي" },
    location: { en: "Dammam", ar: "الدمام" },
  },
];

export const projectScaleContent = {
  eyebrow: { en: "Project Scale", ar: "نطاق وحجم المشاريع" },
  title: {
    en: "From Single Spaces to Large-Scale Commercial Sites",
    ar: "من المساحات الفردية إلى المشاريع التجارية الكبرى",
  },
  description: {
    en: "Whether you need a focused residential installation or a coordinated multi-zone commercial rollout, our team scales to match your site requirements without compromising precision.",
    ar: "سواء كنت بحاجة إلى تركيب أرضيات لمساحة سكنية محددة أو تنفيذ مشروع تجاري متعدد المناطق، يتكيف فريقنا مع متطلبات موقعك دون المساس بالدقة.",
  },
  points: [
    {
      en: "Residential villas, apartments, and private renovations",
      ar: "الفلل والشقق السكنية وأعمال التجديد الخاصة",
    },
    {
      en: "Corporate offices, retail showrooms, and hospitality venues",
      ar: "المكاتب الإدارية والمعارض التجارية ومرافق الضيافة",
    },
    {
      en: "Warehouses, clinics, and institutional facilities",
      ar: "المستودعات والعيادات والمنشآت المؤسسية",
    },
  ],
};

export const coverageHeading = {
  eyebrow: { en: "Service Coverage", ar: "نطاق التغطية" },
  title: {
    en: "Serving Jeddah & All Regions of Saudi Arabia",
    ar: "نخدم جدة وجميع مناطق المملكة العربية السعودية",
  },
  description: {
    en: "Headquartered in Jeddah, we deploy installation teams across major Saudi cities and regional project sites.",
    ar: "انطلاقاً من مقرنا في جدة، نرسل فرق التركيب إلى المدن الرئيسية ومواقع المشاريع في كافة أنحاء المملكة.",
  },
};

export const coverageCities: CoverageCity[] = [
  {
    id: "jeddah",
    name: { en: "Jeddah", ar: "جدة" },
    role: { en: "Primary Hub", ar: "المقر الرئيسي" },
  },
  {
    id: "riyadh",
    name: { en: "Riyadh", ar: "الرياض" },
    role: { en: "Central Region", ar: "المنطقة الوسطى" },
  },
  {
    id: "makkah",
    name: { en: "Makkah", ar: "مكة المكرمة" },
    role: { en: "Western Region", ar: "المنطقة الغربية" },
  },
  {
    id: "madinah",
    name: { en: "Madinah", ar: "المدينة المنورة" },
    role: { en: "Western Region", ar: "المنطقة الغربية" },
  },
  {
    id: "dammam",
    name: { en: "Dammam", ar: "الدمام" },
    role: { en: "Eastern Province", ar: "المنطقة الشرقية" },
  },
  {
    id: "nationwide",
    name: { en: "All Saudi Arabia", ar: "جميع مناطق المملكة" },
    role: { en: "Nationwide Dispatch", ar: "تغطية شاملة" },
  },
];

export const finalCtaContent = {
  title: {
    en: "Need a Flooring Installation Team?",
    ar: "هل تبحث عن فريق لتركيب الأرضيات؟",
  },
  subtitle: {
    en: "Request a Project Quote Today.",
    ar: "اطلب عرض سعر لمشروعك اليوم.",
  },
  button: {
    en: "Request a Project Quote",
    ar: "اطلب عرض سعر عبر واتساب",
  },
};
