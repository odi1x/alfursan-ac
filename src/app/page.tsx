import { getClubColorClass } from "@/lib/clubColors";
import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, StarIcon, StarOutlineIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

const EMPHASIS_WORD = "تتحقق";

type EmphasisPart = { value: string; emphasis: boolean };

function splitEmphasis(text: string): EmphasisPart[] {
  const parts = text.includes("**")
    ? text.split(/(\*\*[^*]+\*\*)/g)
    : text.split(new RegExp(`(${EMPHASIS_WORD})`));

  return parts
    .filter((part) => part.length > 0)
    .map((part) =>
      part.startsWith("**") && part.endsWith("**")
        ? { value: part.slice(2, -2), emphasis: true }
        : { value: part, emphasis: part === EMPHASIS_WORD },
    );
}

function Headline({ text }: { text: string }) {
  return (
    <>
      {splitEmphasis(text).map((part, index) =>
        part.emphasis ? (
          <em key={index} className="text-academy-red-light not-italic">
            {part.value}
          </em>
        ) : (
          <span key={index}>{part.value}</span>
        ),
      )}
    </>
  );
}

export default async function Home() {
  const hero = await prisma.hero.findFirst();
  const stats = await prisma.stat.findMany();
  const players = await prisma.player.findMany();
  const branches = await prisma.branch.findMany({
    include: { packages: { orderBy: { createdAt: "asc" } } },
    orderBy: { createdAt: "asc" },
  });
  const reviews = await prisma.review.findMany();

  const heroHeadline = hero?.headline || "بالهمة تتحقق الأحلام";
  const heroSubheading = hero?.subheading || "أكاديمية كرة قدم للفئات السنية من 6 إلى 18 سنة — مكة المكرمة";
  const heroBgImage = hero?.bgImageUrl || "/assets/hero.webp";

  const announcements = await prisma.announcement.findMany({
    orderBy: { date: 'desc' },
    take: 3
  });

  const totalReviews = branches.reduce((sum, b) => sum + (parseInt((b.ratingCount || "").replace(/\D/g, ""), 10) || 0), 0);
  const branchCount = branches.length;

  return (
    <>
      {/* ======================= Hero ======================= */}
      <header className="relative pt-[10vh] sm:pt-[12vh] pb-[32px] sm:pb-[40px] px-0 overflow-hidden min-h-[480px] sm:min-h-[580px] border-b border-line flex flex-col">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-[center_28%] before:content-[''] before:absolute before:inset-0 before:bg-[linear-gradient(to_top,var(--color-bg)_0%,rgba(11,11,13,.78)_52%,rgba(11,11,13,.28)_100%),linear-gradient(115deg,rgba(165,10,18,.38),transparent_55%)]"
          style={{ backgroundImage: `url('${heroBgImage}')` }}
          role="img"
          aria-label="لاعبون من أكاديمية همة الفرسان أثناء التدريب"
        />
        <div className="relative z-10 w-[min(100%,1060px)] mx-auto px-[20px] flex flex-col items-center justify-center text-center flex-grow mt-[20px]">
          <Image className="w-[120px] sm:w-[180px] opacity-100 drop-shadow-xl mx-auto mb-[12px] sm:mb-[20px]" src="/assets/logo.png" alt="شعار أكاديمية همة الفرسان" width={180} height={288} priority />
          <h1 className="text-white font-display text-balance text-[clamp(1.5rem,6.5vw,2.2rem)] sm:text-[clamp(2.2rem,8vw,3.5rem)] font-[900] leading-[1.2] mb-[8px] sm:mb-[12px] drop-shadow-md">
            أكاديمية همة الفرسان الرياضية
          </h1>
          <p className="font-display font-[900] text-balance text-[clamp(1.45rem,6vw,2.1rem)] sm:text-[clamp(1.9rem,5vw,2.5rem)] leading-[1.2] mb-[8px] sm:mb-[12px] text-white">
            <Headline text={heroHeadline} />
          </p>
          <p className="text-body font-display text-[0.9rem] sm:text-[1.3rem] max-w-[600px] mx-auto mb-[24px] sm:mb-[36px] px-[10px] drop-shadow-md">
            {heroSubheading}
          </p>
          <a className="inline-flex items-center justify-center font-display font-bold text-[1.1rem] sm:text-[1.2rem] rounded-full px-[36px] sm:px-[48px] min-h-[56px] sm:min-h-[64px] bg-academy-red text-white shadow-[0_8px_32px_rgba(226,7,19,0.4)] transition-transform duration-200 active:scale-95" href="#branches">اختر فرعك وابدأ</a>
        </div>
      </header>

      {/* ======================= الإعلانات ======================= */}
      {announcements.length > 0 && (
        <div className="bg-academy-red text-white py-[12px] overflow-hidden relative z-20">
          <div className="w-[min(100%,1060px)] mx-auto px-[20px]">
            <div className="flex gap-[20px] overflow-x-auto scrollbar-none snap-x snap-mandatory">
              {announcements.map(a => (
                <div key={a.id} className="flex-none whitespace-nowrap text-[.9rem] font-medium flex items-center gap-[8px]">
                  <span className="bg-white/20 px-2 py-0.5 rounded text-xs">جديد</span>
                  {a.title} — {a.content}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================= الإنجازات (شريط الثقة) ======================= */}
      <div className="border-b border-line relative z-10 bg-bg">
        <div className="w-[min(100%,1060px)] mx-auto px-[20px] py-[16px] sm:py-[22px] grid grid-cols-3 gap-[10px] divide-x divide-x-reverse divide-line text-center">
          {stats.map((s, i) => (
            <div key={i}>
              <div className="font-display font-[800] text-[1.6rem] text-academy-red-light mb-[2px] tracking-tight tabular-nums flex items-center justify-center gap-[4px]">
                {s.value}
                {s.star ? <StarIcon className="w-[1rem] h-[1rem] text-academy-gold" /> : ""}
              </div>
              <div className="text-muted text-[.74rem] font-medium leading-[1.3] max-w-[120px] mx-auto">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ======================= اللاعبون المنتقلون ======================= */}
      <section id="players" className="pt-[36px] sm:pt-[54px] pb-[40px] sm:pb-[60px] overflow-hidden" aria-labelledby="players-title">
        <div className="w-[min(100%,1060px)] mx-auto px-[20px] mb-[16px] sm:mb-[26px]">
          <h2 className="font-display font-[800] text-[clamp(1.7rem,8vw,2.4rem)] leading-[1.2] mb-[12px] text-balance" id="players-title">لاعبونا المنتقلون للأندية</h2>
          <p className="text-muted text-[.98rem] leading-[1.6] max-w-[600px]">20 لاعباً تدرّبوا عندنا واليوم يمثلون أندية الأهلي والوحدة في الفئات السنية.</p>
        </div>
        <div className="flex gap-[12px] px-[20px] pb-[12px] w-max animate-infinite-scroll hover:animation-paused active:animation-paused">
          {/* Double map to simulate infinite scrolling without complex JS for now, matching static visual layout */}
          {[...players, ...players].map((p, i) => (
            <article key={i} className="flex-none basis-[136px] sm:basis-[190px] bg-surface border border-line rounded-[16px] overflow-hidden" aria-hidden={i >= players.length ? 'true' : undefined}>
              <div className="bg-[#dcdcdc] relative w-full aspect-square">
                {p.imageUrl ? (
                  <Image className="w-full h-full object-cover" src={p.imageUrl} alt={i >= players.length ? "" : "اللاعب " + p.name} width={184} height={183} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-surface-2 text-muted text-xs">لا توجد صورة</div>
                )}
              </div>
              <div className="p-[10px] sm:p-[14px] pt-[2px] text-center">
                <div className="font-display font-semibold text-[.9rem] sm:text-[1rem] leading-[1.5] mt-2">{p.name}</div>
                <span className={`inline-block mt-[4px] sm:mt-[6px] text-[.7rem] sm:text-[.74rem] font-semibold px-[8px] py-[2px] sm:px-[12px] sm:py-[3px] rounded-full text-white ${getClubColorClass(p.club)}`}>{p.club}</span>
                <span className="block text-muted text-[.68rem] sm:text-[.72rem] mt-[4px] sm:mt-[5px]">مواليد {p.year}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="w-[min(100%,1060px)] mx-auto px-[20px]">
          <span className="flex items-center gap-[8px] text-muted text-[.78rem] mt-[6px]">
            <span className="inline-flex animate-nudge">
              <ArrowIcon className="w-[15px] h-[15px] text-academy-red-light rotate-180" />
            </span>
            الشريط يتحرك تلقائياً — المسه للتوقف وتصفّحه بنفسك
          </span>
        </div>
      </section>

      {/* ======================= الفروع ======================= */}
      <section id="branches" className="bg-surface pt-[36px] sm:pt-[54px] pb-[40px] sm:pb-[60px]" aria-labelledby="branches-title">
        <div className="w-[min(100%,1060px)] mx-auto px-[20px]">
          <h2 className="font-display font-[800] text-[clamp(1.7rem,8vw,2.4rem)] leading-[1.2] mb-[12px] text-balance" id="branches-title">اختر الفرع الأقرب لك</h2>
          <p className="text-muted text-[.98rem] leading-[1.6] max-w-[600px]">{branchCount} فروع في مكة المكرمة — كل التفاصيل داخل صفحة الفرع: الأسعار، المواعيد، الموقع على الخريطة — ثم تواصل بضغطة واحدة.</p>

          <div className="grid gap-[12px] sm:gap-[16px] mt-[16px] sm:mt-[26px] sm:grid-cols-2" id="branch-grid">
            {branches.map((b) => {
              const startingPrice = b.packages.length > 0 ? Math.min(...b.packages.map((p) => p.price)) : null;

              return (
                <Link
                  key={b.id}
                  className="relative block bg-surface-2 border border-line rounded-[16px] py-[16px] px-[16px] sm:py-[24px] sm:px-[22px] overflow-hidden transition-colors duration-200 hover:border-[rgba(226,7,19,0.55)] active:border-academy-red before:content-[''] before:absolute before:inset-y-0 before:start-0 before:w-[6px] before:bg-gradient-to-b before:from-academy-red before:to-academy-red-deep"
                  href={`/branch/${b.slug}`}
                >
                  <div className="font-display font-bold text-[1.2rem] sm:text-[1.35rem]">{b.name}</div>
                  {b.landmark && (
                    <div className="text-muted text-[.85rem] sm:text-[.88rem] mt-[4px] leading-[1.5] line-clamp-2">{b.landmark}</div>
                  )}
                  {b.rating && (
                    <div className="inline-flex items-center gap-[6px] mt-[8px] sm:mt-[12px] text-[.78rem] sm:text-[.82rem] text-academy-gold font-semibold">
                      <StarIcon className="w-[14px] h-[14px]" />
                      <span className="tabular-nums">{b.rating}</span>
                      {b.ratingCount && <span className="text-muted font-normal">({b.ratingCount} تقييم على Google)</span>}
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-[10px] mt-[12px] sm:mt-[18px]">
                    <span className="font-display font-semibold text-academy-red-light text-[.9rem] sm:text-[.98rem] tabular-nums">
                      {startingPrice !== null ? `تبدأ من ${startingPrice} ريال` : "الأسعار والمواعيد والموقع"}
                    </span>
                    <ArrowIcon className="w-[18px] h-[18px] shrink-0 text-academy-red-light rotate-180" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================= التقييمات ======================= */}
      <section id="reviews" className="pt-[36px] sm:pt-[54px] pb-[40px] sm:pb-[60px]" aria-labelledby="reviews-title">
        <div className="w-[min(100%,1060px)] mx-auto px-[20px] flex flex-col gap-[4px]">
          <h2 className="font-display font-[800] text-[clamp(1.7rem,8vw,2.4rem)] leading-[1.2] text-balance" id="reviews-title">ماذا قالوا عنا؟</h2>
          {totalReviews > 0 && (
            <div className="inline-flex items-center gap-[10px] mt-[14px] bg-surface border border-line rounded-[12px] px-[16px] py-[10px] w-fit">
              <b className="font-display text-[1.3rem] text-academy-gold flex items-center gap-[5px] tabular-nums">
                4.8 <StarIcon className="w-[1.05rem] h-[1.05rem]" />
              </b>
              <span className="text-muted text-[.8rem]">
                من +{totalReviews} تقييم حقيقي
                <br />
                على Google Maps
              </span>
            </div>
          )}
        </div>
        <div className="flex gap-[12px] sm:gap-[14px] overflow-x-auto px-[20px] pt-[16px] sm:pt-[24px] pb-[10px] snap-x snap-mandatory scrollbar-none">
          {reviews.map((r) => (
            <article key={r.id} className="flex-none basis-[min(82vw,330px)] bg-surface border border-line rounded-[16px] p-[16px] sm:p-[20px] flex flex-col gap-[8px] sm:gap-[10px]">
              <div className="flex items-center gap-[3px] text-academy-gold" role="img" aria-label={`${r.rating} من 5 نجوم`}>
                {Array.from({ length: r.rating }, (_, i) => (
                  <StarIcon key={i} className="w-[15px] h-[15px]" />
                ))}
                {Array.from({ length: 5 - r.rating }, (_, i) => (
                  <StarOutlineIcon key={`o-${i}`} className="w-[15px] h-[15px]" />
                ))}
              </div>
              <p className="text-[.9rem] text-body">{r.text}</p>
              <div className="mt-auto text-muted text-[.78rem] font-semibold">{r.author} — عبر Google Maps</div>
            </article>
          ))}
        </div>
      </section>

      {/* ======================= CTA ختامي ======================= */}
      <section className="py-[48px] sm:py-[80px] relative border-t border-line overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(226,7,19,0.25)_0%,var(--color-bg)_70%)] -z-10" />
        <div className="w-[min(100%,1060px)] mx-auto px-[20px] text-center relative z-10">
          <h2 className="text-[clamp(1.8rem,6vw,3rem)] font-display font-[900] mb-[12px] sm:mb-[20px] text-balance">جاهز لتكون البطل القادم؟</h2>
          <p className="text-body font-display text-[1rem] sm:text-[1.2rem] max-w-[600px] mx-auto mb-[24px] sm:mb-[40px]">انضم إلى مئات اللاعبين الذين بدأوا رحلتهم الاحترافية معنا. سجل الآن واحجز مكانك.</p>
          <a className="inline-flex items-center justify-center font-display font-bold text-[1.1rem] sm:text-[1.2rem] rounded-full px-[36px] sm:px-[48px] min-h-[56px] sm:min-h-[64px] bg-academy-red text-white shadow-[0_8px_32px_rgba(226,7,19,0.4)] transition-transform duration-200 active:scale-95" href="#branches">انضم للأكاديمية الآن</a>
        </div>
      </section>

      <footer className="border-t border-line pt-[24px] sm:pt-[36px] pb-[80px] sm:pb-[100px] text-center">
        <Image className="w-[74px] mx-auto mb-[12px] opacity-95" src="/assets/logo.png" alt="" width={74} height={118} />
        <div className="font-display font-semibold text-[1rem]">أكاديمية همة الفرسان الرياضية</div>
        <div className="text-muted text-[.78rem] mt-[4px]">مكة المكرمة — {branches.map((b) => b.name).join("، ")}</div>
      </footer>
    </>
  );
}
