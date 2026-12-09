import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildBranchSections } from "@/lib/branchContent";
import { formatPhoneDisplay } from "@/lib/phone";
import {
  ArrowIcon,
  ChevronDownIcon,
  CompassIcon,
  Icon,
  PhoneIcon,
  PinIcon,
  QuestionIcon,
  StarIcon,
  TagIcon,
} from "@/components/icons";

export const dynamic = "force-dynamic";

type Section = {
  key: string;
  title: string;
  icon: string;
  items: string[];
};

function Section({ section, defaultOpen = false }: { section: Section; defaultOpen?: boolean }) {
  return (
    <details className="bg-surface border border-line rounded-[16px] overflow-hidden group open:border-[rgba(226,7,19,0.45)]" open={defaultOpen}>
      <summary className="list-none flex items-center gap-[14px] p-[18px_20px] cursor-pointer select-none font-display font-semibold text-[1.08rem] [&::-webkit-details-marker]:hidden">
        <span className="w-[38px] h-[38px] shrink-0 grid place-items-center bg-[rgba(226,7,19,0.12)] text-academy-red rounded-[11px]">
          <Icon name={section.icon} className="w-[21px] h-[21px]" />
        </span>
        {section.title}
        <ChevronDownIcon className="ms-auto w-[18px] h-[18px] text-muted transition-transform duration-[250ms] ease group-open:rotate-180" />
      </summary>
      <div className="p-[2px_20px_20px] text-[#DDDEE3] text-[.93rem]">
        <ul className="flex flex-col gap-[10px]">
          {section.items.map((item) => (
            <li
              key={item}
              className="flex gap-[10px] before:content-[''] before:shrink-0 before:w-[7px] before:h-[7px] before:mt-[11px] before:bg-academy-red before:rotate-45"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export default async function BranchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let branch = null;
  let faqs: { id: string; question: string; answer: string }[] = [];
  let coaches: { id: string; name: string; bio: string }[] = [];
  let contents: Parameters<typeof buildBranchSections>[0] = [];
  let allBranches: { id: string; name: string }[] = [];

  try {
    branch = await prisma.branch.findUnique({
      where: { slug },
      include: { packages: { orderBy: { createdAt: "asc" } } },
    });
  } catch (error) {
    console.error("Database connection failed on branch page:", error);
  }

  if (!branch) {
    notFound();
  }

  const [faqResult, coachResult, branchListResult] = await Promise.allSettled([
    prisma.fAQ.findMany(),
    prisma.coach.findMany(),
    prisma.branch.findMany({ select: { id: true, name: true }, orderBy: { createdAt: "asc" } }),
  ]);

  if (faqResult.status === "fulfilled") faqs = faqResult.value;
  if (coachResult.status === "fulfilled") coaches = coachResult.value;
  if (branchListResult.status === "fulfilled") allBranches = branchListResult.value;

  try {
    contents = await prisma.branchContent.findMany({
      where: { branchId: branch.id },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    contents = [];
  }

  const sections = buildBranchSections(contents, coaches);
  const packages = branch.packages;
  const hasLocation = Boolean(branch.mapsUrl) && Boolean(branch.lat) && Boolean(branch.lng);
  const startingPrice = packages.length > 0 ? Math.min(...packages.map((p) => p.price)) : null;

  return (
    <div data-branch={branch.slug} className="pb-[100px]">
      {/* ======================= رأس الفرع ======================= */}
      <header className="relative pt-[26px] pb-[34px] overflow-hidden border-b border-line bg-[radial-gradient(120%_90%_at_85%_-10%,rgba(165,10,18,0.45),transparent_60%),var(--color-surface)]">
        <div className="w-[min(100%,1060px)] mx-auto px-[20px]">
          <Link className="inline-flex items-center gap-[8px] text-muted text-[.85rem] hover:text-academy-red transition-colors duration-200 mb-[18px]" href="/">
            <ArrowIcon className="w-[16px] h-[16px]" />
            الرئيسية
          </Link>
          <div className="flex items-center gap-[18px]">
            <Image className="w-[64px] shrink-0" src="/assets/logo.png" alt="شعار أكاديمية همة الفرسان" width={64} height={102} priority />
            <div>
              <h1 id="branch-name" className="font-display font-[800] text-[clamp(1.6rem,7vw,2.3rem)] leading-[1.3]">{branch.name}</h1>
              {branch.landmark && (
                <div className="text-muted text-[.88rem]" id="branch-landmark">
                  {branch.landmark}
                </div>
              )}
              {branch.rating && (
                <div className="text-academy-gold text-[.82rem] font-semibold mt-[6px] flex items-center gap-[5px]" id="branch-rating">
                  <StarIcon className="w-[14px] h-[14px]" />
                  {branch.rating}
                  {branch.ratingCount && <span className="text-muted font-normal">({branch.ratingCount} تقييم على Google Maps)</span>}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[10px] mt-[18px]">
            {branch.phone && (
              <a
                href={`tel:${branch.phoneIntl}`}
                className="inline-flex items-center gap-[8px] bg-surface-2 border border-line rounded-full px-[14px] py-[8px] text-[.84rem] font-semibold hover:border-academy-red hover:text-academy-red transition-colors duration-200"
                dir="ltr"
              >
                <PhoneIcon className="w-[16px] h-[16px] text-academy-red" />
                {formatPhoneDisplay(branch.phone)}
              </a>
            )}
            {startingPrice !== null && (
              <span className="inline-flex items-center gap-[8px] bg-surface-2 border border-line rounded-full px-[14px] py-[8px] text-[.84rem] font-semibold">
                <TagIcon className="w-[16px] h-[16px] text-academy-red" />
                تبدأ من {startingPrice} ريال
              </span>
            )}
          </div>
        </div>
      </header>

      {/* ======================= تفاصيل الفرع (Accordion) ======================= */}
      <section className="pt-[28px] pb-[20px]">
        <div className="w-[min(100%,1060px)] mx-auto px-[20px]">
          <span className="block font-semibold text-academy-red text-[.88rem] mb-[6px]">كل ما تحتاج معرفته</span>
          <h2 className="font-display font-[800] text-[clamp(1.7rem,8vw,2.4rem)] leading-[1.2] mb-[12px]">تفاصيل الفرع</h2>

          <div className="mt-[26px] flex flex-col gap-[12px]">
            {/* الباقات */}
            <details className="bg-surface border border-line rounded-[16px] overflow-hidden group open:border-[rgba(226,7,19,0.45)]" open>
              <summary className="list-none flex items-center gap-[14px] p-[18px_20px] cursor-pointer select-none font-display font-semibold text-[1.08rem] [&::-webkit-details-marker]:hidden">
                <span className="w-[38px] h-[38px] shrink-0 grid place-items-center bg-[rgba(226,7,19,0.12)] text-academy-red rounded-[11px]">
                  <TagIcon className="w-[21px] h-[21px]" />
                </span>
                الباقات والعروض
                <ChevronDownIcon className="ms-auto w-[18px] h-[18px] text-muted transition-transform duration-[250ms] ease group-open:rotate-180" />
              </summary>
              <div className="p-[2px_20px_20px] text-[#DDDEE3] text-[.93rem]">
                {packages.length > 0 ? (
                  <div className="grid gap-[12px] sm:grid-cols-2" id="pricing-grid">
                    {packages.map((p) => (
                      <div key={p.id} className={`relative bg-surface-2 border ${p.featured ? "border-academy-red" : "border-line"} rounded-[14px] p-[18px]`}>
                        {p.featured && (
                          <span className="absolute top-[14px] end-[14px] bg-academy-red text-white text-[.66rem] font-semibold px-[10px] py-[3px] rounded-full">
                            الأكثر توفيراً
                          </span>
                        )}
                        <div className="font-display font-semibold text-[1rem]">{p.name}</div>
                        <div className="font-display font-[800] text-[2.1rem] text-academy-red leading-[1.25]">
                          {p.price}
                          <small className="text-[.78rem] text-muted font-normal ms-[6px]">{p.unit}</small>
                        </div>
                        <div className="font-semibold text-[.88rem] mt-[2px]">{p.sessions}</div>
                        {p.note && <div className="text-muted text-[.78rem] mt-[2px]">{p.note}</div>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted text-[.9rem]" id="pricing-grid">
                    باقات هذا الفرع قيد التجهيز — تواصل معنا لمعرفة الباقات المتاحة حالياً.
                  </p>
                )}
                <p className="text-muted text-[.78rem] mt-[12px]">الأسعار تخص فرع {branch.name} — الاشتراك والدفع يتمان في الفرع أو عبر التواصل معنا مباشرة.</p>
              </div>
            </details>

            {sections.map((section) => (
              <Section key={section.key} section={section} defaultOpen={section.key === "ages"} />
            ))}

            {/* الأسئلة الشائعة */}
            <details className="bg-surface border border-line rounded-[16px] overflow-hidden group open:border-[rgba(226,7,19,0.45)]">
              <summary className="list-none flex items-center gap-[14px] p-[18px_20px] cursor-pointer select-none font-display font-semibold text-[1.08rem] [&::-webkit-details-marker]:hidden">
                <span className="w-[38px] h-[38px] shrink-0 grid place-items-center bg-[rgba(226,7,19,0.12)] text-academy-red rounded-[11px]">
                  <QuestionIcon className="w-[21px] h-[21px]" />
                </span>
                الأسئلة الشائعة
                <ChevronDownIcon className="ms-auto w-[18px] h-[18px] text-muted transition-transform duration-[250ms] ease group-open:rotate-180" />
              </summary>
              <div className="p-[2px_20px_20px] text-[#DDDEE3] text-[.93rem]">
                <ul className="flex flex-col gap-[10px]" id="faq-body">
                  {faqs.map((f) => (
                    <li key={f.id} className="flex flex-col gap-[2px] before:hidden">
                      <strong className="flex gap-[10px]">
                        <span className="text-academy-red">س:</span>
                        {f.question}
                      </strong>
                      <span className="text-muted">{f.answer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ======================= الموقع ======================= */}
      <section className="pt-[8px] pb-[40px]">
        <div className="w-[min(100%,1060px)] mx-auto px-[20px]">
          <span className="block font-semibold text-academy-red text-[.88rem] mb-[6px]">موقع الفرع</span>
          <h2 className="font-display font-[800] text-[clamp(1.7rem,8vw,2.4rem)] leading-[1.2] mb-[12px]">كيف تصل إلينا؟</h2>

          <div className="mt-[26px] bg-surface border border-line rounded-[16px] overflow-hidden">
            {hasLocation ? (
              <iframe
                className="w-full h-[280px] sm:h-[340px] border-0 block grayscale-[0.15] contrast-[1.05]"
                id="map-frame"
                src={`https://maps.google.com/maps?q=${branch.lat},${branch.lng}&z=16&hl=ar&output=embed`}
                title="خريطة موقع الفرع"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-[10px] text-center px-[24px] py-[52px] bg-surface-2">
                <PinIcon className="w-[30px] h-[30px] text-academy-red" />
                <p className="font-display font-semibold text-[1rem]">سيتم إضافة موقع الفرع على الخريطة قريباً</p>
                <p className="text-muted text-[.85rem]">تواصل معنا الآن وسنرسل لك الموقع مباشرة.</p>
              </div>
            )}

            <div className="p-[18px_20px_20px]">
              {branch.landmark && (
                <div className="text-muted text-[.88rem]" id="map-landmark">
                  {branch.landmark}
                </div>
              )}
              <div className="grid grid-cols-2 gap-[10px] mt-[14px]">
                <a
                  className="flex items-center justify-center gap-[8px] border-[1.5px] border-academy-red rounded-[12px] p-[12px] font-display font-semibold text-[.9rem] transition-colors duration-200 bg-academy-red text-white shadow-[0_8px_22px_rgba(226,7,19,0.3)]"
                  id="btn-directions"
                  href={hasLocation ? `https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}` : `tel:${branch.phoneIntl}`}
                  target={hasLocation ? "_blank" : undefined}
                  rel={hasLocation ? "noopener noreferrer" : undefined}
                >
                  {hasLocation ? <CompassIcon className="w-[18px] h-[18px]" /> : <PhoneIcon className="w-[18px] h-[18px]" />}
                  {hasLocation ? "الاتجاهات" : "اتصل بنا"}
                </a>
                <a
                  className={`flex items-center justify-center gap-[8px] border-[1.5px] border-line rounded-[12px] p-[12px] font-display font-semibold text-[.9rem] transition-colors duration-200 ${
                    hasLocation ? "hover:border-academy-red hover:text-academy-red" : "text-muted opacity-60 pointer-events-none"
                  }`}
                  id="btn-open-maps"
                  href={branch.mapsUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PinIcon className="w-[18px] h-[18px]" />
                  فتح في خرائط Google
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= CTA ختامي ======================= */}
      <section className="text-center bg-[linear-gradient(to_top,var(--color-bg)_0%,rgba(11,11,13,.78)_52%,rgba(11,11,13,.28)_100%),linear-gradient(115deg,rgba(165,10,18,.38),transparent_55%)] pt-[30px] pb-[60px]">
        <div className="w-[min(100%,1060px)] mx-auto px-[20px]">
          <h2 className="font-display font-[800] text-[clamp(1.4rem,6vw,2rem)] leading-[1.2] mb-[12px]">احجز مكان ابنك قبل اكتمال الفئات</h2>
          <p className="text-muted text-[.98rem] leading-[1.6] max-w-[600px] mx-auto">
            تواصل معنا الآن من الأزرار بالأسفل وسنحدد لك الفئة والموعد المناسب في {branch.name}.
          </p>
        </div>
      </section>

      <footer className="border-t border-line pt-[36px] pb-[28px] text-center">
        <Image className="w-[74px] mx-auto mb-[12px] opacity-95" src="/assets/logo.png" alt="" width={74} height={118} />
        <div className="font-display font-semibold text-[1rem]">أكاديمية همة الفرسان الرياضية</div>
        <div className="text-muted text-[.78rem] mt-[4px]">
          مكة المكرمة — {allBranches.map((b) => b.name).join("، ")}
        </div>
      </footer>
    </div>
  );
}
