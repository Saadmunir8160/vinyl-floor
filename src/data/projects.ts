import type { LocalizedText } from "@/types";

export type ProjectCategoryId =
  | "all"
  | "vinyl-flooring"
  | "lvt-flooring"
  | "carpet-tiles"
  | "pvc-flooring"
  | "tiles"
  | "epoxy"
  | "commercial"
  | "residential";

export interface ProjectCategory {
  id: ProjectCategoryId;
  label: LocalizedText;
}

export interface ProjectItem {
  id: string;
  slug: string;
  isDemo: true;
  title: LocalizedText;
  city: LocalizedText;
  categories: ProjectCategoryId[];
  installationType: LocalizedText;
  area?: LocalizedText;
  description: LocalizedText;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  completionDetails: LocalizedText;
}

export const projectCategories: ProjectCategory[] = [
  { id: "all", label: { en: "All Projects", ar: "جميع المشاريع" } },
  { id: "vinyl-flooring", label: { en: "Vinyl Flooring", ar: "أرضيات الفينيل" } },
  { id: "lvt-flooring", label: { en: "LVT Flooring", ar: "أرضيات LVT" } },
  { id: "carpet-tiles", label: { en: "Carpet Tiles", ar: "بلاط السجاد" } },
  { id: "pvc-flooring", label: { en: "PVC Flooring", ar: "أرضيات PVC" } },
  { id: "tiles", label: { en: "Tiles", ar: "البلاط" } },
  { id: "epoxy", label: { en: "Epoxy", ar: "الإيبوكسي" } },
  { id: "commercial", label: { en: "Commercial Projects", ar: "مشاريع تجارية" } },
  { id: "residential", label: { en: "Residential Projects", ar: "مشاريع سكنية" } },
];

export const demoProjects: ProjectItem[] = [
  {
    id: "demo-1",
    slug: "sample-clinic-vinyl-jeddah",
    isDemo: true,
    title: {
      en: "Sample Medical Clinic Sheet Vinyl",
      ar: "نموذج عيادة طبية — فينيل رولات",
    },
    city: { en: "Jeddah", ar: "جدة" },
    categories: ["vinyl-flooring", "commercial"],
    installationType: {
      en: "Seamless Sheet Vinyl Installation",
      ar: "تركيب فينيل رولات متصل",
    },
    area: { en: "Sample Area: 320 m²", ar: "مساحة تجريبية: 320 م²" },
    description: {
      en: "Demo project entry illustrating subfloor preparation and sheet vinyl fitting for a healthcare clinic layout.",
      ar: "نموذج عرض توضيحي لآلية تجهيز السطح وتركيب رولات الفينيل لعيادة طبية.",
    },
    beforeLabel: {
      en: "Before — Raw Concrete Subfloor (Demo)",
      ar: "قبل — سطح خرساني خام (نموذج)",
    },
    afterLabel: {
      en: "After — Finished Sheet Vinyl (Demo)",
      ar: "بعد — فينيل مركب بالكامل (نموذج)",
    },
    completionDetails: {
      en: "Sample entry demonstrating seam alignment and perimeter finishing.",
      ar: "نموذج يوضح محاذاة الفواصل وتشطيب الحواف.",
    },
  },
  {
    id: "demo-2",
    slug: "sample-villa-lvt-riyadh",
    isDemo: true,
    title: {
      en: "Sample Residential Villa LVT Planks",
      ar: "نموذج فيلا سكنية — ألواح LVT",
    },
    city: { en: "Riyadh", ar: "الرياض" },
    categories: ["lvt-flooring", "residential"],
    installationType: {
      en: "Click-Lock & Glue-Down LVT Fitting",
      ar: "تركيب ألواح LVT بنظام التعشيق واللصق",
    },
    area: { en: "Sample Area: 210 m²", ar: "مساحة تجريبية: 210 م²" },
    description: {
      en: "Demo project entry illustrating balanced plank staggering and clean doorway transitions in a residential villa.",
      ar: "نموذج عرض يوضح توزيع الألواح المتوازن والانتقالات النظيفة عند الأبواب في فيلا سكنية.",
    },
    beforeLabel: {
      en: "Before — Uneven Existing Floor (Demo)",
      ar: "قبل — أرضية غير مستوية (نموذج)",
    },
    afterLabel: {
      en: "After — Aligned LVT Planks (Demo)",
      ar: "بعد — ألواح LVT متناسقة (نموذج)",
    },
    completionDetails: {
      en: "Sample entry demonstrating residential room-to-room continuity.",
      ar: "نموذج يوضح استمرارية التركيب بين الغرف السكنية.",
    },
  },
  {
    id: "demo-3",
    slug: "sample-office-carpet-tiles-jeddah",
    isDemo: true,
    title: {
      en: "Sample Corporate Office Carpet Tiles",
      ar: "نموذج مكتب شركات — بلاط سجاد",
    },
    city: { en: "Jeddah", ar: "جدة" },
    categories: ["carpet-tiles", "commercial"],
    installationType: {
      en: "Modular Carpet Tile Installation",
      ar: "تركيب بلاط سجاد معياري",
    },
    area: { en: "Sample Area: 540 m²", ar: "مساحة تجريبية: 540 م²" },
    description: {
      en: "Demo project entry illustrating quarter-turn modular carpet tile installation for an open-plan office.",
      ar: "نموذج عرض يوضح تركيب بلاط السجاد المعياري لمساحة مكتبية مفتوحة.",
    },
    beforeLabel: {
      en: "Before — Raised Access Floor (Demo)",
      ar: "قبل — أرضية مرتفعة جاهزة (نموذج)",
    },
    afterLabel: {
      en: "After — Modular Carpet Grid (Demo)",
      ar: "بعد — شبكة بلاط السجاد (نموذج)",
    },
    completionDetails: {
      en: "Sample entry demonstrating tackifier bonding and clean column cuts.",
      ar: "نموذج يوضح التثبيت والقص الدقيق حول الأعمدة.",
    },
  },
  {
    id: "demo-4",
    slug: "sample-school-pvc-makkah",
    isDemo: true,
    title: {
      en: "Sample Educational Facility PVC Flooring",
      ar: "نموذج منشأة تعليمية — أرضيات PVC",
    },
    city: { en: "Makkah", ar: "مكة المكرمة" },
    categories: ["pvc-flooring", "commercial"],
    installationType: {
      en: "High-Traffic PVC Roll Installation",
      ar: "تركيب رولات PVC عالية التحمل",
    },
    description: {
      en: "Demo project entry illustrating durable PVC installation for corridors and classrooms.",
      ar: "نموذج عرض يوضح تركيب أرضيات PVC المتينة للممرات والفصول.",
    },
    beforeLabel: {
      en: "Before — Prepared Screed (Demo)",
      ar: "قبل — سطح مجهز (نموذج)",
    },
    afterLabel: {
      en: "After — Installed PVC Flooring (Demo)",
      ar: "بعد — أرضيات PVC مركبة (نموذج)",
    },
    completionDetails: {
      en: "Sample entry demonstrating full-spread adhesive application.",
      ar: "نموذج يوضح التثبيت الكامل بالمادة اللاصقة.",
    },
  },
  {
    id: "demo-5",
    slug: "sample-lobby-tiles-madinah",
    isDemo: true,
    title: {
      en: "Sample Porcelain Floor Tile Installation",
      ar: "نموذج بهو — تركيب بلاط بورسلان",
    },
    city: { en: "Madinah", ar: "المدينة المنورة" },
    categories: ["tiles", "residential"],
    installationType: {
      en: "Large-Format Porcelain Tile Setting",
      ar: "تركيب بلاط بورسلان مقاس كبير",
    },
    description: {
      en: "Demo project entry illustrating level tile placement and uniform grout spacing.",
      ar: "نموذج عرض يوضح استواء البلاط وتوحيد فواصل الترويب.",
    },
    beforeLabel: {
      en: "Before — Concrete Slab (Demo)",
      ar: "قبل — بلاطة خرسانية (نموذج)",
    },
    afterLabel: {
      en: "After — Grouted Porcelain Floor (Demo)",
      ar: "بعد — أرضية بورسلان مروبة (نموذج)",
    },
    completionDetails: {
      en: "Sample entry demonstrating lippage-free tile alignment.",
      ar: "نموذج يوضح استقامة البلاط دون تفاوت.",
    },
  },
  {
    id: "demo-6",
    slug: "sample-warehouse-epoxy-dammam",
    isDemo: true,
    title: {
      en: "Sample Industrial Warehouse Epoxy",
      ar: "نموذج مستودع صناعي — إيبوكسي",
    },
    city: { en: "Dammam", ar: "الدمام" },
    categories: ["epoxy", "commercial"],
    installationType: {
      en: "Multi-Coat Epoxy Floor System",
      ar: "تطبيق نظام إيبوكسي متعدد الطبقات",
    },
    area: { en: "Sample Area: 1,200 m²", ar: "مساحة تجريبية: 1,200 م²" },
    description: {
      en: "Demo project entry illustrating mechanical concrete prep and epoxy coating for an industrial warehouse.",
      ar: "نموذج عرض يوضح تجهيز الخرسانة وتطبيق الإيبوكسي لمستودع صناعي.",
    },
    beforeLabel: {
      en: "Before — Ground Concrete (Demo)",
      ar: "قبل — خرسانة مجهزة (نموذج)",
    },
    afterLabel: {
      en: "After — Seamless Epoxy Coat (Demo)",
      ar: "بعد — طبقة إيبوكسي متصلة (نموذج)",
    },
    completionDetails: {
      en: "Sample entry demonstrating uniform industrial coating.",
      ar: "نموذج يوضح تجانس الطلاء الصناعي.",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return demoProjects.find((project) => project.slug === slug);
}
