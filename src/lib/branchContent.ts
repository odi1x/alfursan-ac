export type BranchContentRow = {
  id: string;
  key: string;
  title: string;
  icon: string;
  items: string;
  order: number;
};

export type BranchSection = {
  key: string;
  title: string;
  icon: string;
  items: string[];
};

export const CONTENT_KEY_OPTIONS: { key: string; label: string; icon: string; title: string }[] = [
  { key: "ages", label: "الأعمار", icon: "users", title: "الأعمار" },
  { key: "times", label: "أوقات التدريب", icon: "clock", title: "أوقات التدريب" },
  { key: "days", label: "أيام التدريب", icon: "calendar", title: "أيام التدريب" },
  { key: "coaches", label: "كادر التدريب", icon: "shirt", title: "كادر التدريب" },
  { key: "activities", label: "الأنشطة والخطط", icon: "sparkles", title: "الأنشطة والخطط" },
  { key: "custom", label: "قسم مخصص", icon: "star", title: "قسم مخصص" },
];

export const ICON_KEYS = ["users", "clock", "calendar", "shirt", "sparkles", "star", "tag", "pin"];

export const DEFAULT_SECTIONS: { key: string; title: string; icon: string; items: string[] }[] = [
  {
    key: "ages",
    title: "الأعمار",
    icon: "users",
    items: [
      "نستقبل اللاعبين من 6 إلى 18 سنة",
      "تقسيم اللاعبين إلى فئات عمرية متقاربة لضمان أفضل استفادة وتطور",
      "جميع المستويات مرحّب بها: من المبتدئ إلى المتقدم",
    ],
  },
  {
    key: "times",
    title: "أوقات التدريب",
    icon: "clock",
    items: [
      "التدريب يومياً من بعد العصر إلى العشاء (4:30 – 9:00 مساءً)",
      "الجمعة إجازة",
      "كل فئة عمرية لها وقت محدد — تواصل معنا لمعرفة وقت فئة ابنك بدقة",
    ],
  },
  {
    key: "days",
    title: "أيام التدريب",
    icon: "calendar",
    items: [
      "3 أيام تدريبية في الأسبوع لكل لاعب",
      "المجموعة الأولى: السبت — الاثنين — الأربعاء",
      "المجموعة الثانية: الأحد — الثلاثاء — الخميس",
      "يتم تحديد مجموعتك وموعدك الدقيق لحظة الاشتراك حسب الفئة العمرية",
    ],
  },
];

export const COACH_FALLBACK_ITEMS = [
  "مدربون معتمدون بخبرة تتجاوز 6 سنوات في تدريب الفئات السنية",
  "منهجية تدريب حديثة تجمع بين المهارات الفردية واللعب الجماعي",
  "متابعة مستمرة لتطور كل لاعب وتواصل دوري مع ولي الأمر",
  "تخريج لاعبين للأندية السعودية — 20 لاعباً حتى الآن",
];

export function splitItems(items: string): string[] {
  return (items || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function buildBranchSections(contents: BranchContentRow[], coaches: { name: string; bio: string }[]): BranchSection[] {
  const overrides = new Map(contents.map((c) => [c.key, c]));
  const sections: BranchSection[] = [];

  for (const base of DEFAULT_SECTIONS) {
    const override = overrides.get(base.key);
    const items = override ? splitItems(override.items) : base.items;
    sections.push({
      key: base.key,
      title: override?.title?.trim() || base.title,
      icon: override?.icon || base.icon,
      items: items.length > 0 ? items : base.items,
    });
  }

  const coachOverride = overrides.get("coaches");
  const coachItems = coachOverride
    ? splitItems(coachOverride.items)
    : coaches.length > 0
      ? coaches.map((c) => (c.bio ? `${c.name} — ${c.bio}` : c.name))
      : COACH_FALLBACK_ITEMS;

  sections.push({
    key: "coaches",
    title: coachOverride?.title?.trim() || "كادر التدريب",
    icon: coachOverride?.icon || "shirt",
    items: coachItems.length > 0 ? coachItems : COACH_FALLBACK_ITEMS,
  });

  const extras = contents
    .filter((c) => !DEFAULT_SECTIONS.some((d) => d.key === c.key) && c.key !== "coaches")
    .sort((a, b) => a.order - b.order)
    .map((c) => ({
      key: c.key,
      title: c.title.trim(),
      icon: c.icon || "star",
      items: splitItems(c.items),
    }))
    .filter((s) => s.items.length > 0);

  return [...sections, ...extras];
}
