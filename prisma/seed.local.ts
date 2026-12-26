import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.package.deleteMany();
  await prisma.branchContent.deleteMany();
  await prisma.branch.deleteMany();
  await prisma.player.deleteMany();
  await prisma.review.deleteMany();
  await prisma.stat.deleteMany();
  await prisma.fAQ.deleteMany();
  await prisma.announcement.deleteMany();
  await prisma.hero.deleteMany();

  const nuzhah = await prisma.branch.create({
    data: {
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
      packages: {
        create: [
          { name: 'الباقة الشهرية', price: 250, unit: 'ريال / شهر', sessions: '12 حصة تدريبية', note: '3 أيام في الأسبوع' },
          { name: 'باقة 3 أشهر', price: 650, unit: 'ريال / 3 أشهر', sessions: '36 حصة تدريبية', note: 'وفّر أكثر مع الاشتراك الفصلي', featured: true },
        ],
      },
    },
  });

  const buhayrat = await prisma.branch.create({
    data: {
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
      packages: {
        create: [
          { name: 'الباقة الشهرية', price: 210, unit: 'ريال / شهر', sessions: '12 حصة تدريبية', note: '3 أيام في الأسبوع' },
          { name: 'باقة 3 أشهر', price: 550, unit: 'ريال / 3 أشهر', sessions: '36 حصة تدريبية', note: 'وفّر أكثر مع الاشتراك الفصلي', featured: true },
        ],
      },
    },
  });

  const alfalah = await prisma.branch.create({
    data: {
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
      packages: {
        create: [
          { name: 'الباقة الشهرية', price: 250, unit: 'ريال / شهر', sessions: '12 حصة تدريبية', note: '3 أيام في الأسبوع' },
          { name: 'باقة 3 أشهر', price: 650, unit: 'ريال / 3 أشهر', sessions: '36 حصة تدريبية', note: 'وفّر أكثر مع الاشتراك الفصلي', featured: true },
        ],
      },
    },
  });

  await prisma.branchContent.create({
    data: {
      branchId: alfalah.id,
      key: 'activities',
      title: 'الأنشطة والخطط',
      icon: 'sparkles',
      items: 'برامج متخصصة في اكتساب المهارات الأساسية\nمباريات ودوريات داخلية بين الفئات',
    },
  });

  await prisma.hero.create({
    data: {
      headline: 'بالهمة تتحقق الأحلام',
      subheading: 'أكاديمية كرة قدم للفئات السنية من 6 إلى 18 سنة — مكة المكرمة',
      bgImageUrl: '/assets/hero.webp',
    },
  });

  await prisma.stat.createMany({
    data: [
      { value: '20', label: 'لاعباً انتقلوا للأندية', star: false },
      { value: '+6', label: 'سنوات خبرة المدربين', star: false },
      { value: '4.8', label: 'تقييم Google Maps', star: true },
    ],
  });

  await prisma.player.createMany({
    data: [
      { name: 'حمزة برناوي', club: 'نادي الأهلي', year: '2009', imageUrl: '/assets/players/hamza-barnawi.webp' },
      { name: 'عبدالإله بدوي', club: 'نادي الأهلي', year: '2008', imageUrl: '/assets/players/abdulelah-badawi.webp' },
      { name: 'بتال المحمادي', club: 'نادي الأهلي', year: '2009', imageUrl: '/assets/players/battal-almahmadi.webp' },
      { name: 'محمد ساكا', club: 'نادي الأهلي', year: '2009', imageUrl: '/assets/players/mohammed-saka.webp' },
      { name: 'إبراهيم المصعبي', club: 'نادي الأهلي', year: '2009', imageUrl: '/assets/players/ibrahim-almusabi.webp' },
      { name: 'عامر الحربي', club: 'نادي الأهلي', year: '2013', imageUrl: '/assets/players/amer-alharbi.webp' },
      { name: 'قصي اليماني', club: 'نادي الوحدة', year: '2010', imageUrl: '/assets/players/qusai-alyamani.webp' },
      { name: 'راشد المولد', club: 'نادي الوحدة', year: '2010', imageUrl: '/assets/players/rashed-almawlad.webp' },
    ],
  });

  await prisma.review.createMany({
    data: [
      { author: 'A.F', text: 'من أفضل الأكاديميات في مكة. لاحظت الاهتمام في ابني والمتابعة مع ولي الأمر في التفاصيل والاهتمام بتطور أداء الطالب.', rating: 5 },
      { author: 'وليد هوساوي', text: 'أكاديمية ممتازة.. تعليم.. أدب.', rating: 5 },
      { author: 'أحمد العبدالله', text: 'من أفضل أكاديميات مكة.', rating: 5 },
      { author: 'ولي أمر', text: 'ما شاء الله، لي أسبوعين في الأكاديمية وتطورت بسرعة، والتمارين جداً ممتازة ومباريات خارجية وداخلية.', rating: 5 },
    ],
  });

  await prisma.fAQ.createMany({
    data: [
      { question: 'ما الأعمار التي تقبلها الأكاديمية؟', answer: 'نستقبل اللاعبين من عمر 6 سنوات حتى 18 سنة، ويتم تقسيمهم إلى فئات عمرية متقاربة لضمان أفضل استفادة.' },
      { question: 'كيف أسجّل ابني في الأكاديمية؟', answer: 'ببساطة تواصل معنا عبر زر الواتساب أو الاتصال في أسفل الشاشة، وسنحدد لك الفئة المناسبة وموعد التدريب لحظة الاشتراك.' },
      { question: 'ما أوقات التدريب؟', answer: 'التدريب من بعد العصر إلى العشاء (4:30 – 9:00 مساءً)، والجمعة إجازة. الوقت الدقيق يعتمد على الفئة العمرية ويُحدد عند التواصل.' },
      { question: 'كم عدد الحصص في الأسبوع؟', answer: '3 حصص تدريبية أسبوعياً: إما (السبت – الاثنين – الأربعاء) أو (الأحد – الثلاثاء – الخميس) حسب الفئة.' },
      { question: 'ماذا يحضر اللاعب معه للتدريب؟', answer: 'ملابس رياضية مريحة، حذاء كرة قدم، جوارب طويلة، وقارورة ماء.' },
    ],
  });

  console.log('Local seed completed:', { nuzhah: nuzhah.id, buhayrat: buhayrat.id, alfalah: alfalah.id });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
