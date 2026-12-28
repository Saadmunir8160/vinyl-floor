import type { LocalizedText } from "@/types";

export interface PartnerBenefit {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface PartnershipStep {
  step: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface PartnerAudience {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const partnersHero = {
  eyebrow: {
    en: "B2B Installation Partner Program",
    ar: "برنامج شركاء التركيب للأعمال",
  },
  title: {
    en: "Your Trusted Flooring Installation Partner in Saudi Arabia.",
    ar: "شريكك الموثوق لتركيب الأرضيات في المملكة العربية السعودية.",
  },
  subtitle: {
    en: "We support flooring shops, material suppliers, interior designers, and contractors with reliable installation teams across the Kingdom.",
    ar: "ندعم محلات الأرضيات وموردي المواد وشركات التصميم الداخلي والمقاولين بفرق تركيب موثوقة في جميع أنحاء المملكة.",
  },
  primaryCta: {
    en: "Submit Partner Inquiry",
    ar: "إرسال طلب شراكة",
  },
  whatsappCta: {
    en: "WhatsApp Us",
    ar: "تواصل عبر واتساب",
  },
};

export const partnerBenefitsHeading = {
  eyebrow: { en: "Partner Benefits", ar: "مزايا الشراكة" },
  title: {
    en: "Why Businesses Work With MunirAhmed",
    ar: "لماذا تتعاون الشركات مع منير أحمد",
  },
};

export const partnerBenefits: PartnerBenefit[] = [
  {
    id: "capacity",
    title: {
      en: "Additional Installation Team Capacity",
      ar: "طاقة تركيب إضافية لفريقك",
    },
    description: {
      en: "Scale your installation output during busy periods without adding permanent overhead.",
      ar: "وسّع قدرتك التنفيذية خلال فترات الذروة دون أعباء تشغيلية دائمة.",
    },
  },
  {
    id: "project-size",
    title: {
      en: "Support for Small and Large Projects",
      ar: "دعم المشاريع الصغيرة والكبيرة",
    },
    description: {
      en: "From single-room retail orders to multi-floor commercial fit-outs.",
      ar: "من الطلبات السكنية والتجارية الصغيرة إلى المشاريع متعددة الطوابق.",
    },
  },
  {
    id: "coordination",
    title: {
      en: "Flexible Project Coordination",
      ar: "تنسيق مرن للمشاريع",
    },
    description: {
      en: "Scheduled site visits aligned with your material delivery and handover timelines.",
      ar: "جدولة زيارات الموقع بما يتوافق مع مواعيد توريد المواد والتسليم.",
    },
  },
  {
    id: "workmanship",
    title: {
      en: "Professional Workmanship",
      ar: "إتقان وجودة التنفيذ",
    },
    description: {
      en: "Clean subfloor preparation, accurate fitting, and neat finishing that reflects well on your brand.",
      ar: "تجهيز نظيف للسطح وتركيب دقيق وتشطيب متقن يعكس جودة علامتك التجارية.",
    },
  },
  {
    id: "nationwide",
    title: {
      en: "Nationwide Project Availability",
      ar: "تغطية في جميع مناطق المملكة",
    },
    description: {
      en: "Based in Jeddah with installation crews available for projects across Saudi Arabia.",
      ar: "مقرنا في جدة مع فرق تركيب جاهزة للمشاريع في كافة مناطق المملكة.",
    },
  },
  {
    id: "communication",
    title: {
      en: "Direct Communication",
      ar: "تواصل مباشر وسريع",
    },
    description: {
      en: "Clear WhatsApp and on-site coordination with project managers and store teams.",
      ar: "تنسيق مباشر عبر واتساب وفي الموقع مع مديري المشاريع وفرق المبيعات.",
    },
  },
];

export const partnershipStepsHeading = {
  eyebrow: { en: "How Partnership Works", ar: "آلية العمل المشترك" },
  title: {
    en: "A Clear 6-Step Collaboration Process",
    ar: "خطوات واضحة للتعاون في 6 مراحل",
  },
};

export const partnershipSteps: PartnershipStep[] = [
  {
    step: 1,
    title: { en: "Partner contacts us", ar: "يتواصل الشريك معنا" },
    description: {
      en: "Reach out via the inquiry form or WhatsApp with your business details.",
      ar: "تواصل معنا عبر نموذج الشراكة أو واتساب مع بيانات شركتك.",
    },
  },
  {
    step: 2,
    title: { en: "Project details are shared", ar: "مشاركة تفاصيل المشروع" },
    description: {
      en: "Share flooring type, approximate area, city, and target schedule.",
      ar: "تحديد نوع الأرضية والمساحة التقريبية والمدينة والجدول الزمني.",
    },
  },
  {
    step: 3,
    title: { en: "Scope and rate are discussed", ar: "مناقشة النطاق والتكلفة" },
    description: {
      en: "We review installation requirements and align on project-based pricing.",
      ar: "مراجعة متطلبات التركيب والاتفاق على تسعير مناسب للمشروع.",
    },
  },
  {
    step: 4,
    title: { en: "Team availability is confirmed", ar: "تأكيد جاهزية الفريق" },
    description: {
      en: "Installation dates and crew allocation are confirmed for your site.",
      ar: "تأكيد مواعيد التركيب وتخصيص فريق العمل للموقع.",
    },
  },
  {
    step: 5,
    title: { en: "Installation work begins", ar: "بدء أعمال التركيب" },
    description: {
      en: "Our team executes subfloor prep and installation with regular updates.",
      ar: "يباشر فريقنا تجهيز السطح والتركيب مع تحديثات مستمرة.",
    },
  },
  {
    step: 6,
    title: {
      en: "Project completion and handover",
      ar: "اكتمال المشروع والتسليم",
    },
    description: {
      en: "Final walkthrough and clean site handover to your team or client.",
      ar: "فحص نهائي وتسليم الموقع بشكل نظيف لفريقك أو عميلك.",
    },
  },
];

export const whoCanPartnerHeading = {
  eyebrow: { en: "Who Can Partner", ar: "الفئات المستهدفة" },
  title: {
    en: "Built for Flooring Businesses & Project Teams",
    ar: "مصمم لمتاجر الأرضيات وفرق المشاريع",
  },
};

export const partnerAudiences: PartnerAudience[] = [
  {
    id: "shops",
    title: { en: "Vinyl Flooring Shops", ar: "محلات أرضيات الفينيل" },
    description: {
      en: "Offer reliable installation alongside your flooring sales.",
      ar: "قدّم خدمة تركيب موثوقة لعملائك مع مبيعات الأرضيات.",
    },
  },
  {
    id: "suppliers",
    title: { en: "Flooring Material Suppliers", ar: "موردو مواد الأرضيات" },
    description: {
      en: "Connect your commercial buyers with dedicated installation crews.",
      ar: "اربط عملاءك التجاريين بفرق تركيب متخصصة.",
    },
  },
  {
    id: "showrooms",
    title: { en: "Flooring Showrooms", ar: "معارض الأرضيات" },
    description: {
      en: "Seamless post-sale installation coordination for showroom clients.",
      ar: "تنسيق سلس لتركيب الأرضيات لعملاء المعرض بعد الشراء.",
    },
  },
  {
    id: "interior-design",
    title: { en: "Interior Design Companies", ar: "شركات التصميم الداخلي" },
    description: {
      en: "Accurate execution that respects your design layout and finishes.",
      ar: "تنفيذ دقيق يحترم مخططات التصميم والتشطيبات.",
    },
  },
  {
    id: "fit-out",
    title: { en: "Fit-Out Contractors", ar: "مقاولو التجهيز الداخلي" },
    description: {
      en: "Specialized flooring subcontractors for commercial and retail fit-outs.",
      ar: "فرق تركيب متخصصة لمشاريع التجهيز التجاري والمكتبي.",
    },
  },
  {
    id: "construction",
    title: { en: "Construction Contractors", ar: "شركات المقاولات" },
    description: {
      en: "Dependable flooring installation support for residential and industrial builds.",
      ar: "دعم موثوق لتركيب الأرضيات في المشاريع السكنية والصناعية.",
    },
  },
  {
    id: "project-managers",
    title: { en: "Project Managers", ar: "مديرو المشاريع" },
    description: {
      en: "Clear scheduling, direct reporting, and disciplined site execution.",
      ar: "جداول واضحة وتقارير مباشرة وتنفيذ منضبط في الموقع.",
    },
  },
];

export const partnersCta = {
  title: {
    en: "Let's Build Long-Term Business Relationships.",
    ar: "لنبني علاقات عمل طويلة الأمد.",
  },
  subtitle: {
    en: "Reach out to discuss upcoming flooring installation requirements anywhere in Saudi Arabia.",
    ar: "تواصل معنا لمناقشة متطلبات تركيب الأرضيات لمشاريعك القادمة في أي مكان بالمملكة.",
  },
  button: {
    en: "WhatsApp Us",
    ar: "تواصل عبر واتساب",
  },
};
