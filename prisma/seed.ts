import "dotenv/config";
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaNeon } from '@prisma/adapter-neon';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL }),
});

type PackageSeed = {
  name: string;
  price: number;
  unit: string;
  sessions: string;
  note: string;
  featured: boolean;
};

type BranchSeed = {
  slug: string;
  name: string;
  landmark: string;
  phone: string;
  phoneIntl: string;
  whatsapp: string;
  waMessage: string;
  mapsUrl: string;
  lat: number;
  lng: number;
  rating: string;
  ratingCount: string;
  packages: PackageSeed[];
  contents?: { key: string; title: string; icon: string; items: string }[];
};

const STANDARD_PACKAGES: PackageSeed[] = [
  { name: 'الباقة الشهرية', price: 250, unit: 'ريال / شهر', sessions: '12 حصة تدريبية', note: '3 أيام في الأسبوع', featured: false },
  { name: 'الباقة الصيفية / شهرين', price: 450, unit: 'ريال', sessions: '24 حصة تدريبية', note: 'وفر 50 ريال واستثمر الاجازة الصيفية', featured: false },
  { name: 'باقة 3 أشهر', price: 650, unit: 'ريال / 3 أشهر', sessions: '36 حصة تدريبية', note: 'وفر 100 ريال واحصل على ميزة ايقاف الاشتراك', featured: true },
];

const BRANCHES: BranchSeed[] = [
  {
    slug: 'nuzhah',
    name: 'فرع النزهة',
    landmark: 'شارع محمد سرور الصبان — بعد النقابة العامة للسيارات',
    phone: '0561825351',
    phoneIntl: '+966561825351',
    whatsapp: '966561825351',
    waMessage: 'السلام عليكم، أرغب بالاستفسار عن التسجيل في فرع النزهة',
    mapsUrl: 'https://share.google/tYsQ4FkIu3pYEHrme',
    lat: 21.4414375,
    lng: 39.7840625,
    rating: '4.8',
    ratingCount: '165+',
    packages: STANDARD_PACKAGES,
  },
  {
    slug: 'buhayrat',
    name: 'فرع البحيرات',
    landmark: 'حي البحيرات — مقابل نكهة الزعفران',
    phone: '0543469746',
    phoneIntl: '+966543469746',
    whatsapp: '966543469746',
    waMessage: 'السلام عليكم، أرغب بالاستفسار عن التسجيل في فرع البحيرات',
    mapsUrl: 'https://share.google/VtPceX6uJ7iXIVJnN',
    lat: 21.471904,
    lng: 39.7836039,
    rating: '5.0',
    ratingCount: '12+',
    packages: STANDARD_PACKAGES,
  },
  {
    slug: 'alfalah',
    name: 'أكاديمية همة الفرسان - الفلاح',
    landmark: 'مجمع مدارس الفلاح الأهلية — الضيافة، مكة المكرمة 24221',
    phone: '0566840860',
    phoneIntl: '+966566840860',
    whatsapp: '966566840860',
    waMessage: 'السلام عليكم، أرغب بالاستفسار عن التسجيل في فرع الفلاح',
    mapsUrl: 'https://maps.app.goo.gl/1MpwXvazGJxhJBCT8',
    lat: 21.4342146,
    lng: 39.8047961,
    rating: '5.0',
    ratingCount: '1+',
    packages: STANDARD_PACKAGES,
    contents: [
      {
        key: 'activities',
        title: 'الأنشطة والخطط',
        icon: 'sparkles',
        items: 'برامج متخصصة في اكتساب المهارات الأساسية\nمباريات ودوريات داخلية بين الفئات',
      },
    ],
  },
];

const STATS = [
  { value: '20', label: 'لاعباً انتقلوا للأندية', star: false },
  { value: '+6', label: 'سنوات خبرة المدربين', star: false },
  { value: '4.8', label: 'تقييم Google Maps', star: true },
];

const PLAYERS = [
  { name: 'حمزة برناوي', club: 'نادي الأهلي', year: '2009', imageUrl: '/assets/players/hamza-barnawi.webp' },
  { name: 'عبدالإله بدوي', club: 'نادي الأهلي', year: '2008', imageUrl: '/assets/players/abdulelah-badawi.webp' },
  { name: 'بتال المحمادي', club: 'نادي الأهلي', year: '2009', imageUrl: '/assets/players/battal-almahmadi.webp' },
  { name: 'محمد ساكا', club: 'نادي الأهلي', year: '2009', imageUrl: '/assets/players/mohammed-saka.webp' },
  { name: 'إبراهيم المصعبي', club: 'نادي الأهلي', year: '2009', imageUrl: '/assets/players/ibrahim-almusabi.webp' },
  { name: 'عامر الحربي', club: 'نادي الأهلي', year: '2013', imageUrl: '/assets/players/amer-alharbi.webp' },
  { name: 'قصي اليماني', club: 'نادي الوحدة', year: '2010', imageUrl: '/assets/players/qusai-alyamani.webp' },
  { name: 'راشد المولد', club: 'نادي الوحدة', year: '2010', imageUrl: '/assets/players/rashed-almawlad.webp' },
  { name: 'عبدالله الشريف', club: 'نادي الوحدة', year: '2011', imageUrl: '/assets/players/abdullah-alsharif.webp' },
  { name: 'عزام الشمراني', club: 'نادي الوحدة', year: '2012', imageUrl: '/assets/players/azzam-alshamrani.webp' },
  { name: 'يزيد بافيل', club: 'نادي الوحدة', year: '2010', imageUrl: '/assets/players/yazeed-bafail.webp' },
  { name: 'عزام الزهراني', club: 'نادي الوحدة', year: '2010', imageUrl: '/assets/players/azzam-alzahrani.webp' },
  { name: 'عبدالله المالكي', club: 'نادي الوحدة', year: '2012', imageUrl: '/assets/players/abdullah-almalki.webp' },
  { name: 'عبدالعزيز العويس', club: 'نادي الوحدة', year: '2011', imageUrl: '/assets/players/abdulaziz-alowais.webp' },
  { name: 'عبدالله أبو حمرا', club: 'نادي الوحدة', year: '2011', imageUrl: '/assets/players/abdullah-abuhamra.webp' },
  { name: 'معن الحربي', club: 'نادي الوحدة', year: '2012', imageUrl: '/assets/players/maan-alharbi.webp' },
  { name: 'عبدالعزيز المحمادي', club: 'نادي الوحدة', year: '2011', imageUrl: '/assets/players/abdulaziz-almahmadi.webp' },
  { name: 'عبدالإله الحربي', club: 'نادي الوحدة', year: '2011', imageUrl: '/assets/players/abdulelah-alharbi.webp' },
  { name: 'صهيب رجب', club: 'نادي الوحدة', year: '2009', imageUrl: '/assets/players/suhaib-rajab.webp' },
  { name: 'عبدالعزيز الشريف', club: 'نادي الوحدة', year: '2010', imageUrl: '/assets/players/abdulaziz-alsharif.webp' },
];

const REVIEWS = [
  { author: 'A.F', text: 'من أفضل الأكاديميات في مكة. لاحظت الاهتمام في ابني والمتابعة مع ولي الأمر في التفاصيل والاهتمام بتطور أداء الطالب.', rating: 5 },
  { author: 'وليد هوساوي', text: 'أكاديمية ممتازة.. تعليم.. أدب.', rating: 5 },
  { author: 'أحمد العبدالله', text: 'من أفضل أكاديميات مكة.', rating: 5 },
  { author: 'ولي أمر', text: 'ما شاء الله، لي أسبوعين في الأكاديمية وتطورت بسرعة، والتمارين جداً ممتازة ومباريات خارجية وداخلية، والكل يلعب ويطلع من التمرين وهو مبسوط ومتحمس للتمارين والمباريات الجاية.', rating: 5 },
  { author: 'لاعب سابق', text: 'صراحة من أفضل الأكاديميات من ناحية الجودة، واهتموا في الدين والصلاة والحفاظ على الأخلاق الحسنة. عشت تجربة أكاديمية الفرسان وكانت من أفضل التجارب.', rating: 5 },
];

const FAQS = [
  { question: 'ما الأعمار التي تقبلها الأكاديمية؟', answer: 'نستقبل اللاعبين من عمر 6 سنوات حتى 18 سنة، ويتم تقسيمهم إلى فئات عمرية متقاربة لضمان أفضل استفادة.' },
  { question: 'كيف أسجّل ابني في الأكاديمية؟', answer: 'ببساطة تواصل معنا عبر زر الواتساب أو الاتصال في أسفل الشاشة، وسنحدد لك الفئة المناسبة وموعد التدريب لحظة الاشتراك.' },
  { question: 'ما أوقات التدريب؟', answer: 'التدريب من بعد العصر إلى العشاء (4:30 – 9:00 مساءً)، والجمعة إجازة. الوقت الدقيق يعتمد على الفئة العمرية ويُحدد عند التواصل.' },
  { question: 'كم عدد الحصص في الأسبوع؟', answer: '3 حصص تدريبية أسبوعياً: إما (السبت – الاثنين – الأربعاء) أو (الأحد – الثلاثاء – الخميس) حسب الفئة.' },
  { question: 'ماذا يحضر اللاعب معه للتدريب؟', answer: 'ملابس رياضية مريحة، حذاء كرة قدم، جوارب طويلة، وقارورة ماء.' },
  { question: 'هل التدريب مناسب للمبتدئين؟', answer: 'نعم، نستقبل جميع المستويات من المبتدئ إلى المتقدم، ويُقسّم اللاعبون حسب العمر والمستوى.' },
  { question: 'هل يمكنني زيارة الفرع قبل الاشتراك؟', answer: 'بكل تأكيد، تواصل معنا عبر واتساب وسنرحب بزيارتك خلال أوقات التدريب للاطلاع على الملعب وطريقة التدريب.' },
];

// Idempotent seed: only fills in missing data, never deletes or overwrites
// existing rows. Safe to run against any environment.
async function main() {
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', passwordHash: adminPasswordHash, name: 'Admin' },
  });

  for (const branch of BRANCHES) {
    const { packages, contents, ...branchData } = branch;
    const existing = await prisma.branch.findUnique({ where: { slug: branch.slug } });
    if (existing) {
      console.log(`branch ${branch.slug}: exists, skipped`);
      if (contents) {
        for (const c of contents) {
          await prisma.branchContent.upsert({
            where: { branchId_key: { branchId: existing.id, key: c.key } },
            update: { title: c.title, icon: c.icon, items: c.items },
            create: { ...c, branchId: existing.id },
          });
        }
      }
      continue;
    }
    const created = await prisma.branch.create({ data: branchData });
    await prisma.package.createMany({
      data: packages.map((p) => ({ ...p, branchId: created.id })),
    });
    for (const c of contents ?? []) {
      await prisma.branchContent.create({ data: { ...c, branchId: created.id } });
    }
    console.log(`branch ${branch.slug}: created with ${packages.length} packages`);
  }

  if ((await prisma.stat.count()) === 0) {
    await prisma.stat.createMany({ data: STATS });
    console.log('stats: seeded');
  } else {
    console.log('stats: exists, skipped');
  }

  if ((await prisma.player.count()) === 0) {
    await prisma.player.createMany({ data: PLAYERS });
    console.log('players: seeded');
  } else {
    console.log('players: exists, skipped');
  }

  if ((await prisma.review.count()) === 0) {
    await prisma.review.createMany({ data: REVIEWS });
    console.log('reviews: seeded');
  } else {
    console.log('reviews: exists, skipped');
  }

  if ((await prisma.fAQ.count()) === 0) {
    await prisma.fAQ.createMany({ data: FAQS });
    console.log('faqs: seeded');
  } else {
    console.log('faqs: exists, skipped');
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });