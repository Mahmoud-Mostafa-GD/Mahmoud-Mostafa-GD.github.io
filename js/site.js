/* =========================================================
   Mahmoud Mostafa — Portfolio V3 · "Editorial Noir"
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad2 = n => String(n).padStart(2, '0');
  const isMobile = () => innerWidth <= 820;
  const WA = 'https://wa.me/201014119539';

  /* ---------------------------------------------------------
     LANGUAGE — <head> sets <html lang="ar" dir="rtl"> before paint;
     here every [data-ar] swaps to its Arabic copy before anything is split or measured
     --------------------------------------------------------- */
  const AR = document.documentElement.lang === 'ar';
  const T = (en, ar) => (AR ? ar : en);
  const hasAr = s => /[؀-ۿ]/.test(s);
  if (AR) {
    $$('[data-ar]').forEach(el => { el.innerHTML = el.dataset.ar; });
    $$('[data-ar-label]').forEach(el => el.setAttribute('aria-label', el.dataset.arLabel));
    $$('[data-ar-href]').forEach(el => el.setAttribute('href', el.dataset.arHref));
    $$('[data-ar-lang]').forEach(el => el.setAttribute('lang', el.dataset.arLang));
  }
  // keep the section you were reading when switching language
  $$('.lang').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const next = AR ? 'en' : 'ar';
    try { localStorage.setItem('lang', next); } catch (_) {}
    location.href = `${location.pathname}?lang=${next}${location.hash}`;
  }));
  const CAT = { 'All': 'الكل', 'Social Media': 'سوشيال ميديا', 'Print': 'مطبوعات', 'Packaging': 'تغليف', 'Identity': 'هوية بصرية' };
  const NEED = { 'Social media designs': 'تصاميم سوشيال ميديا', 'Print design': 'تصاميم مطبوعات', 'Packaging design': 'تصميم تغليف',
    'Logo / brand identity': 'شعار وهوية بصرية', 'AI video ad': 'إعلان فيديو بالذكاء الاصطناعي', 'Something else': 'شيء آخر' };
  const cat = d => T(d, CAT[d] || d);

  /* ---------------------------------------------------------
     DATA — 19 projects
     --------------------------------------------------------- */
  const S = (c, list) => list.map(n => `assets/social/c${c}-${n}.webp`);
  const seq = n => [...Array(n)].map((_, i) => i + 1);
  const pk = n => `assets/pack/pk-${pad2(n)}.webp`;
  const pr = n => `assets/print/${n}.webp`;
  const vi = n => `assets/identity/${n}.webp`;

  const P = [
    { key: 'anvil', d: 'Social Media', name: 'Anvil Healthcare', full: 'Anvil Healthcare Solutions', items: S(7, [1, 3, 4, 7, 8, 6, 5, 2]), cover: 'assets/social/c7-5.webp', cols: 2,
      desc: 'Course launches and recruitment campaigns for a healthcare training provider — RCM, medical coding and mapping programs told through clean blue visuals, bold 3D metaphors and a clear bilingual hierarchy.',
      meta: [['Industry', 'Healthcare Education'], ['Deliverables', 'Social Media · Banners'], ['Format', 'Mixed formats']] },
    { key: 'zoy', d: 'Social Media', name: 'Zone Of Youth', items: S(8, [2, 5, 3, 1, 4, 9, 7, 6, 8]), cover: 'assets/social/c8-2.webp',
      desc: 'Awareness content for a multi-specialty wellness center in Sheikh Zayed — physical therapy, body recovery, clinical nutrition, non-surgical body contouring and skin & hair care — unified by a calm royal-blue palette, photo-real 3D compositing and bilingual headlines.',
      meta: [['Industry', 'Wellness · Physical Therapy · Aesthetics'], ['Deliverables', 'Social Media · Awareness Campaign'], ['Format', '1080 × 1440']] },
    { key: 'rehab', d: 'Social Media', name: 'El Rehab Scan', items: S(1, seq(9)), cover: 'assets/social/c1-1.webp',
      desc: 'A promotional social campaign for a CT & MRI diagnostic center — monthly offers, awareness posts and service highlights on a calm clinical teal palette, with photo-real compositing that makes medical technology feel human.',
      meta: [['Industry', 'CT & MRI Radiology'], ['Deliverables', 'Social Media Campaign'], ['Format', '1080 × 1440']] },
    { key: 'bio', d: 'Social Media', name: 'BioInformaTech', full: 'BioInformaTech Solutions', items: S(2, seq(9)), cover: 'assets/social/c2-1.webp',
      desc: 'Tech-forward visuals for a bioinformatics, molecular docking and AI company — turning complex science into bold, scroll-stopping ideas with glowing 3D metaphors and a crisp blue–green system.',
      meta: [['Industry', 'Biotech · AI · Data Science'], ['Deliverables', 'Social Media · 3D Concepts'], ['Format', '1080 × 1080']] },
    { key: 'majestic', d: 'Social Media', name: 'Majestic Clinic', items: S(3, seq(9)), cover: 'assets/social/c3-1.webp',
      desc: 'Friendly, trust-building content for a dental clinic — real-life moments, clear Arabic headlines and a deep-blue identity that keeps every post instantly recognizable in the feed.',
      meta: [['Industry', 'Dental Care'], ['Deliverables', 'Social Media Campaign'], ['Format', '1080 × 1350']] },
    { key: 'premium', d: 'Social Media', name: 'Premium Care', full: 'Premium Care Polyclinic', items: S(4, seq(9)), cover: 'assets/social/c4-1.webp',
      desc: 'A warm, premium visual language for a multi-specialty polyclinic — soft beige and gold tones, elegant typography and empathetic storytelling across every specialty.',
      meta: [['Industry', 'Multi-Specialty Healthcare'], ['Deliverables', 'Social Media Campaign'], ['Format', '1080 × 1440']] },
    { key: 'innova', d: 'Social Media', name: 'Innova', items: S(5, [3, 1, 2, 4, 5, 6, 7, 8, 9]), cover: 'assets/social/c5-3.webp',
      desc: 'Offer-driven posts for a physical therapy & slimming center — package promotions, session breakdowns and bold numerals that make every deal easy to read at a glance.',
      meta: [['Industry', 'Physical Therapy · Slimming'], ['Deliverables', 'Offers · Social Media'], ['Format', '1080 × 1440']] },
    { key: 'eitqan', d: 'Social Media', name: 'Eitqan', items: S(6, seq(6)), cover: 'assets/social/c6-1.webp',
      desc: 'Clean corporate content for an accounting firm — sharp questions, professional imagery and a confident red accent that positions the brand as the expert advisor.',
      meta: [['Industry', 'Finance · Accounting'], ['Deliverables', 'Corporate Social Media'], ['Format', '1080 × 1440']] },

    { key: 'signs', d: 'Print', name: 'Signage & Banners', items: ['sign-04', 'sign-01', 'sign-02', 'sign-07', 'sign-03', 'sign-05', 'sign-08', 'sign-06'].map(pr).concat([pk(37), pk(8)]), cover: pr('sign-04'), cols: 2,
      desc: 'Large-format signage for clinics, labs, pharmacies, law offices and retail — bold Arabic typography and high-contrast layouts built to be read from across the street.',
      meta: [['Clients', 'Labs · Clinics · Pharmacies · Retail'], ['Deliverables', 'Shop signs · Billboards · Banners'], ['Format', 'Large format print']] },
    { key: 'folders', d: 'Print', name: 'Brochures & Folders', items: ['folder-01', 'folder-02', 'folder-03', 'folder-04'].map(pr), cover: pr('folder-01'), cols: 2,
      desc: 'Bi-fold brochures and folders that turn a full service list into a clean, structured read — strong covers, clear hierarchy and contact details that are impossible to miss.',
      meta: [['Clients', 'Al Mostakbal · Dina Lab · Mega Lab · Eamar'], ['Deliverables', 'Bi-fold brochures · Folders'], ['Format', 'A4 spread']] },
    { key: 'cards', d: 'Print', name: 'Business Cards', items: ['card-01', 'card-02', 'card-03', 'card-04'].map(pr).concat([pk(9), pk(10)]), cover: pr('card-01'), cols: 2,
      desc: 'Business cards and stationery for print shops, pharmacies, retail and professionals — clean front-and-back systems with a clear contact hierarchy.',
      meta: [['Clients', 'PrintXel · Bedier · Magdy Pharmacy · Mazaya'], ['Deliverables', 'Business cards · Stationery'], ['Format', '9 × 5.5 cm']] },

    { key: 'bottles', d: 'Packaging', name: 'Fertilizer Bottles', items: [18, 19, 20, 21, 22, 24, 25, 26, 27, 29].map(pk), cover: pk(20),
      desc: 'A full range of liquid-fertilizer bottle labels — each product with its own color and bold bilingual naming, held together by one label system so the range reads as a family on the shelf.',
      meta: [['Industry', 'Agriculture · Fertilizers'], ['Deliverables', 'Bottle labels · Range system'], ['Pieces', '10 products']] },
    { key: 'bags', d: 'Packaging', name: 'Bags & Sachets', items: [12, 0, 1, 4, 2, 16, 13, 15, 17, 23, 28, 30].map(pk), cover: pk(12),
      desc: 'Bags, sacks and sachets for fertilizer and food products — strong product naming, clear usage information and shelf impact at every pack size.',
      meta: [['Industry', 'Agriculture · Food'], ['Deliverables', 'Bags · Sacks · Sachets'], ['Pieces', '12 designs']] },
    { key: 'boxes', d: 'Packaging', name: 'Labels & Boxes', items: [3, 6, 7, 11, 14, 32, 31, 33, 34, 35, 36, 5].map(pk), cover: pk(33),
      desc: 'Labels, boxes and buckets that extend a product range across every format while keeping the brand instantly recognizable.',
      meta: [['Industry', 'Agriculture · Retail'], ['Deliverables', 'Labels · Boxes · Buckets'], ['Pieces', '12 designs']] },

    { key: 'sg', d: 'Identity', name: 'Services Gate', items: ['sg-hero', 'sg-idea', 'sg-shape', 'sg-colors', 'sg-fonts', 'sg-pattern', 'sg-social', 'sg-stationery', 'sg-cards', 'sg-cardmock', 'sg-notebook', 'sg-id', 'sg-flat'].map(vi), cover: vi('sg-stationery'), cols: 1,
      desc: 'A complete identity for an app that brings Saudi government services into one place — a palm-and-gate symbol, a calm green & blue palette, a custom pattern and a full system of stationery, ID and digital applications.',
      meta: [['Client', 'Services Gate App · KSA'], ['Deliverables', 'Logo · Guidelines · Stationery'], ['Colors', '#38B48B · #007F3E · #005C99'], ['Typeface', 'DIN Next LT Arabic']] },
    { key: 'union', d: 'Identity', name: 'Union Fertilizers', items: ['u-hero', 'u-fields', 'u-mono', 'u-idea', 'u-sketch', 'u-palette', 'u-pattern'].map(vi), cover: vi('u-fields'), cols: 1,
      desc: 'A badge logo that joins a handshake, a sprouting leaf and a drop of water — partnership and growth in one mark — with a bold orange & green palette and a repeat pattern for packaging and app icons.',
      meta: [['Client', 'Union Fertilizers'], ['Deliverables', 'Logo · Palette · Pattern · Icons'], ['Colors', '#F7941D · #007F3E']] },
    { key: 'crown', d: 'Identity', name: 'Crown Wedding', full: 'Crown Wedding Party', items: [8, 0, 1, 2, 3, 4, 5, 6, 7].map(n => vi('crown-' + n)), cover: vi('crown-8'), cols: 2,
      desc: 'A crown set on a ship’s wheel for a yacht wedding-party brand — presented in color, monochrome, invert, sketch and paper mockup.',
      meta: [['Client', 'Crown Wedding Party'], ['Deliverables', 'Logo · Variations · Mockups']] },
    { key: 'lemon', d: 'Identity', name: 'Lemon Tree Spa', items: ['lemon-main', 'lemon-0', 'lemon-1', 'lemon-2'].map(vi), cover: vi('lemon-main'), cols: 2,
      desc: 'A bilingual monogram logo system for a spa — main, secondary and concept boards in cream, sand and deep teal.',
      meta: [['Client', 'Lemon Tree Spa'], ['Deliverables', 'Logo system · Palette'], ['Colors', '#FFF2D9 · #BCA37F · #113946']] },
    { key: 'ghazl', d: 'Identity', name: 'GHAZL Furniture', items: [vi('ghazl-room'), 'assets/logos/ghazl-logo.webp', vi('ghazl-sketch')], cover: vi('ghazl-room'), cols: 1,
      desc: 'A furniture mark that turns the letter G into a cabinet — taken from first sketch to a wall mockup in a real interior.',
      meta: [['Client', 'GHAZL Furniture'], ['Deliverables', 'Logo · Sketch · Mockup']] }
  ];

  // Arabic copy per project (written for Arabic readers, not word-for-word): name (if not a brand), description, meta
  const P_AR = {
    anvil: { desc: 'إطلاق كورسات وحملات توظيف لجهة تدريب في المجال الطبي — برامج إدارة دورة الإيرادات والترميز الطبي تُروى بلون أزرق نظيف، وأفكار 3D جريئة، وتسلسل واضح باللغتين.',
      meta: [['المجال', 'تعليم طبي'], ['المطلوب', 'سوشيال ميديا · بانرات'], ['المقاس', 'مقاسات متعددة']] },
    rehab: { desc: 'حملة سوشيال لمركز أشعة مقطعية ورنين — عروض شهرية وبوستات توعية وإبراز للخدمات، بلون تركوازي هادئ ودمج صور واقعي يجعل التقنية الطبية أقرب للناس.',
      meta: [['المجال', 'أشعة CT و MRI'], ['المطلوب', 'حملة سوشيال ميديا'], ['المقاس', '1080 × 1440']] },
    bio: { desc: 'تصاميم بروح تقنية لشركة معلوماتية حيوية وذكاء اصطناعي — علوم معقدة تتحول لأفكار جريئة تلفت النظر، بمجسمات 3D مضيئة ونظام ألوان أزرق وأخضر.',
      meta: [['المجال', 'تقنية حيوية · AI · علوم بيانات'], ['المطلوب', 'سوشيال ميديا · أفكار 3D'], ['المقاس', '1080 × 1080']] },
    majestic: { desc: 'محتوى ودود يبني الثقة لعيادة أسنان — لحظات حقيقية، وعناوين عربية واضحة، وهوية زرقاء عميقة تجعل كل بوست معروفًا من أول نظرة.',
      meta: [['المجال', 'طب الأسنان'], ['المطلوب', 'حملة سوشيال ميديا'], ['المقاس', '1080 × 1350']] },
    premium: { desc: 'لغة بصرية دافئة وفاخرة لمجمع عيادات متعدد التخصصات — درجات البيج والذهبي، وخطوط أنيقة، وحكايات إنسانية لكل تخصص.',
      meta: [['المجال', 'رعاية صحية متعددة التخصصات'], ['المطلوب', 'حملة سوشيال ميديا'], ['المقاس', '1080 × 1440']] },
    innova: { desc: 'بوستات عروض لمركز علاج طبيعي وتخسيس — باقات وتفاصيل جلسات وأرقام كبيرة تجعل كل عرض مفهومًا من نظرة.',
      meta: [['المجال', 'علاج طبيعي · تخسيس'], ['المطلوب', 'عروض · سوشيال ميديا'], ['المقاس', '1080 × 1440']] },
    eitqan: { desc: 'محتوى مؤسسي نظيف لمكتب محاسبة — أسئلة مباشرة، وصور احترافية، ولمسة حمراء واثقة تقدّم العلامة كمستشار خبير.',
      meta: [['المجال', 'مالية · محاسبة'], ['المطلوب', 'سوشيال ميديا للشركات'], ['المقاس', '1080 × 1440']] },
    zoy: { desc: 'محتوى توعوي لمركز متعدد التخصصات في الشيخ زايد — علاج طبيعي، وتأهيل الجسم، وتغذية علاجية، ونحت الجسم بدون جراحة، وعلاج البشرة والشعر — بلون أزرق ملكي هادئ، ودمج صور 3D واقعي، وعناوين بالعربي والإنجليزي.',
      meta: [['المجال', 'علاج طبيعي · تغذية · تجميل'], ['المطلوب', 'سوشيال ميديا · حملة توعية'], ['المقاس', '1080 × 1440']] },
    signs: { name: 'لافتات وبانرات', desc: 'لافتات كبيرة لعيادات ومعامل وصيدليات ومكاتب محاماة ومحلات — خطوط عربية جريئة وتباين عالٍ يُقرأ من الرصيف المقابل.',
      meta: [['العملاء', 'معامل · عيادات · صيدليات · محلات'], ['المطلوب', 'لافتات · بيلبوردات · بانرات'], ['المقاس', 'طباعة كبيرة']] },
    folders: { name: 'بروشورات وفولدرات', desc: 'بروشورات وفولدرات تحوّل قائمة خدمات طويلة لقراءة منظمة — أغلفة قوية وتسلسل واضح وبيانات تواصل لا تضيع.',
      meta: [['العملاء', 'المستقبل · دينا لاب · ميجا لاب · إعمار'], ['المطلوب', 'بروشورات · فولدرات'], ['المقاس', 'A4 مفتوح']] },
    cards: { name: 'كروت بيزنس', desc: 'كروت بيزنس وأدوات مكتبية لمطابع وصيدليات ومحلات ومهنيين — وجه وظهر بنظام واضح لبيانات التواصل.',
      meta: [['العملاء', 'PrintXel · بدير · صيدلية مجدي · مزايا'], ['المطلوب', 'كروت بيزنس · أدوات مكتبية'], ['المقاس', '9 × 5.5 سم']] },
    bottles: { name: 'عبوات أسمدة', desc: 'مجموعة كاملة من ملصقات عبوات الأسمدة السائلة — لكل منتج لونه واسمه الواضح باللغتين، ونظام ملصق واحد يجعل المجموعة عائلة واحدة على الرف.',
      meta: [['المجال', 'زراعة · أسمدة'], ['المطلوب', 'ملصقات عبوات · نظام مجموعة'], ['القطع', '10 منتجات']] },
    bags: { name: 'أكياس وأظرف', desc: 'أكياس وشكائر وأظرف لمنتجات أسمدة وأغذية — اسم منتج قوي، ومعلومات استخدام واضحة، وحضور على الرف في كل حجم.',
      meta: [['المجال', 'زراعة · أغذية'], ['المطلوب', 'أكياس · شكائر · أظرف'], ['القطع', '12 تصميم']] },
    boxes: { name: 'ملصقات وعلب', desc: 'ملصقات وعلب وجرادل تمدّ خط المنتجات لكل الأشكال مع الحفاظ على علامة معروفة من أول نظرة.',
      meta: [['المجال', 'زراعة · تجزئة'], ['المطلوب', 'ملصقات · علب · جرادل'], ['القطع', '12 تصميم']] },
    sg: { name: 'بوابة الخدمات', desc: 'هوية كاملة لتطبيق يجمع الخدمات الحكومية السعودية في مكان واحد — رمز نخلة وبوابة، وألوان خضراء وزرقاء هادئة، ونقش خاص، ونظام كامل للأدوات المكتبية والبطاقات والتطبيقات الرقمية.',
      meta: [['العميل', 'تطبيق بوابة الخدمات · السعودية'], ['المطلوب', 'شعار · دليل هوية · أدوات مكتبية'], ['الألوان', '#38B48B · #007F3E · #005C99'], ['الخط', 'DIN Next LT Arabic']] },
    union: { name: 'الاتحاد للأسمدة', desc: 'شعار على شكل شارة يجمع مصافحة وورقة نبات وقطرة ماء — الشراكة والنمو في علامة واحدة — بألوان برتقالي وأخضر جريئة ونقش متكرر للتغليف وأيقونات التطبيق.',
      meta: [['العميل', 'الاتحاد للأسمدة'], ['المطلوب', 'شعار · ألوان · نقش · أيقونات'], ['الألوان', '#F7941D · #007F3E']] },
    crown: { desc: 'تاج فوق دفة سفينة لعلامة حفلات زفاف على اليخوت — معروض بالألوان، وبالأبيض والأسود، ومعكوسًا، وكاسكتش، وعلى موك أب ورقي.',
      meta: [['العميل', 'Crown Wedding Party'], ['المطلوب', 'شعار · نسخ متعددة · موك أب']] },
    lemon: { desc: 'نظام شعار مونوجرام باللغتين لسبا — لوحات للشعار الرئيسي والثانوي والفكرة بألوان الكريمي والرملي والتركوازي الغامق.',
      meta: [['العميل', 'Lemon Tree Spa'], ['المطلوب', 'نظام شعار · ألوان'], ['الألوان', '#FFF2D9 · #BCA37F · #113946']] },
    ghazl: { name: 'غزل للأثاث', desc: 'شعار لمعرض أثاث يحوّل حرف G إلى دولاب — من أول اسكتش حتى موك أب على حائط في مكان حقيقي.',
      meta: [['العميل', 'غزل للأثاث'], ['المطلوب', 'شعار · اسكتش · موك أب']] }
  };
  if (AR) P.forEach(p => { const a = P_AR[p.key]; if (!a) return; if (a.name) { p.name = a.name; p.full = a.name; } p.desc = a.desc; p.meta = a.meta; });

  const HIGHLIGHTS = [
    ['assets/social/c7-5.webp', 'anvil'], [pr('sign-04'), 'signs'], [pk(20), 'bottles'], [vi('sg-stationery'), 'sg'],
    ['assets/social/c4-1.webp', 'premium'], [pr('folder-01'), 'folders'], [vi('u-fields'), 'union'], ['assets/social/c2-1.webp', 'bio'],
    [vi('crown-8'), 'crown'], [pr('card-01'), 'cards'], [pk(12), 'bags'], ['assets/social/c5-3.webp', 'innova'], ['assets/social/c8-2.webp', 'zoy']
  ];

  const MARKS = [
    { src: 'assets/logos/ghazl-logo.webp', name: 'GHAZL', c: '#000' },
    { src: 'assets/logos/quicker.webp', name: 'Quicker', c: '#fff', fit: 'contain' },
    { src: vi('crown-4'), name: 'Crown', c: '#000' },
    { src: 'assets/logos/lawyer.webp', name: 'Shaker A. Samie', c: '#fff', y: '28%' },
    { src: vi('u-hero'), name: 'Union Fertilizers', c: '#fff' },
    { src: vi('techno-0'), name: 'Techno Valley', c: '#3C6B35' },
    { src: vi('sg-hero'), name: 'Services Gate', c: '#fff', y: '35%' },
    { src: vi('lemon-main'), name: 'Lemon Tree Spa', c: '#113946', fit: 'contain' }
  ];

  /* ---------------------------------------------------------
     TEXT SPLITTING
     --------------------------------------------------------- */
  // [data-chars] → one .ch per letter (spaces become non-breaking so they keep width)
  $$('[data-chars]').forEach(el => {
    const t = el.textContent.trim();
    if (hasAr(t)) { el.innerHTML = `<span class="ch" style="--c:0">${t}</span>`; return; }
    el.innerHTML = [...t].map((c, i) => `<span class="ch" style="--c:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  });
  // [data-split] → words rise out of a mask; an <i> moves as one unit so its foil gradient stays intact
  $$('[data-split]').forEach(el => {
    let k = 0;
    const wrap = html => `<span class="sw"><span class="si" style="--k:${k++}">${html}</span></span>`;
    const out = [];
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; out.push(/\s/.test(w) ? ' ' : wrap(w)); });
      } else if (n.nodeName === 'BR') out.push('<br>');
      else out.push(wrap(n.outerHTML));
    });
    el.innerHTML = out.join('');
  });
  // roll-over links
  $$('[data-hover]').forEach(el => {
    const tn = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    if (!tn) return;
    const t = tn.textContent.trim();
    const box = document.createElement('span');
    box.style.cssText = 'position:relative;display:block;overflow:hidden';
    box.innerHTML = `<span class="rl">${t}</span><span class="rl" aria-hidden="true">${t}</span>`;
    el.replaceChild(box, tn);
  });

  /* ---------------------------------------------------------
     FIT TEXT — hero name & LET'S TALK
     --------------------------------------------------------- */
  const w100 = el => { el.style.fontSize = '100px'; return el.getBoundingClientRect().width; };
  const talk = $('#talk');
  // Where the ink of a word actually sits inside its line box (line-height 1).
  // Lama Condensed caps overshoot the em box, so we measure instead of guessing.
  const gctx = document.createElement('canvas').getContext('2d');
  function ink(text, size) {
    gctx.font = `900 ${size}px Cond`;
    const m = gctx.measureText(text);
    const half = (size - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2;
    return { top: half + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent, bottom: half + m.fontBoundingBoxAscent + m.actualBoundingBoxDescent };
  }
  function fitAll() {
    const h1 = $('#hw1'), h2 = $('#hw2'), arch = $('.hero__arch'), name = $('.hero__name');
    const W = name.clientWidth, vh = innerHeight;
    const r1 = w100(h1) / 100, r2 = w100(h2) / 100;             // word width per px of font-size
    const t1 = h1.textContent, t2 = h2.textContent;
    const a = ink(t1, 100), b = ink(t2, 100);
    const GAP = 0.07;                                            // gap between the two words (em)
    const k = (a.bottom - a.top + b.bottom - b.top) / 100 + GAP; // ink height of both lines (em)
    let s, H;
    const gap=parseFloat(getComputedStyle(name).columnGap)||0;
    s=(0.97*W-gap)/(Math.max(r1,r2)+0.74*k);
    H=s*k;
    h1.style.fontSize = h2.style.fontSize = s + 'px';
    const i1 = ink(t1, s), i2 = ink(t2, s), pad = 6;
    h1.style.marginTop = (pad - i1.top) + 'px';                                   // ink starts `pad` below the top
    h2.style.marginTop = (s * GAP - ((s - i1.bottom) + i2.top)) + 'px';           // even gap between words
    arch.style.height = H + 'px'; arch.style.width = H * 0.74 + 'px';
    arch.style.marginTop = isMobile() ? '' : pad + 'px';                          // top of arch = top of ink
  }

  /* ---------------------------------------------------------
     CLOCK
     --------------------------------------------------------- */
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' });
  const tickClock = () => { const t = fmt.format(new Date()); $('#clock').textContent = t; $('#clock2').textContent = t; };
  tickClock(); setInterval(tickClock, 15000);

  /* ---------------------------------------------------------
     STATEMENT — word by word
     --------------------------------------------------------- */
  const st = $('[data-words]');
  const GOLD = new Set(AR ? ['فاخرة', 'بوضوح', 'الكاملة.'] : ['premium', 'clearly', 'identities.']);
  st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w${GOLD.has(w.replace(/[—,،]/g, '')) ? ' gold' : ''}">${w}</span>`).join(' ');
  const words = $$('.w', st);

  /* ---------------------------------------------------------
     INDEX
     --------------------------------------------------------- */
  $('[data-count="19"]').dataset.count=P.length;
  const list = $('.index__list');
  const filters = $('.index__filters');
  const groups = ['All', 'Social Media', 'Print', 'Packaging', 'Identity'];
  filters.innerHTML = groups.map((g, i) => {
    const n = g === 'All' ? P.length : P.filter(p => p.d === g).length;
    return `<button class="filt${i ? '' : ' on'}" data-g="${g}">${cat(g)}<sup>${pad2(n)}</sup></button>`;
  }).join('');

  function renderIndex(g) {
    const rows = P.map((p, i) => ({ p, i })).filter(x => g === 'All' || x.p.d === g);
    list.innerHTML = rows.map(({ p, i }, k) => `
      <li style="--k:${k}">
        <button class="row" data-i="${i}">
          <img class="row__thumb" src="${p.cover}" alt="" loading="lazy">
          <span class="row__n">${pad2(i + 1)}</span>
          <span class="row__name">${p.name}</span>
          <span class="row__cat">${cat(p.d)}</span>
          <span class="row__pcs">${pad2(p.items.length)} ${T('pcs', 'قطعة')}</span>
          <span class="row__arrow"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg></span>
        </button>
      </li>`).join('');
  }
  renderIndex('All');
  filters.addEventListener('click', e => {
    const b = e.target.closest('.filt'); if (!b) return;
    $$('.filt', filters).forEach(f => f.classList.toggle('on', f === b));
    list.classList.remove('in');
    renderIndex(b.dataset.g);
    void list.offsetWidth;
    list.classList.add('in');
  });
  list.addEventListener('click', e => { const r = e.target.closest('.row'); if (r) openCase(+r.dataset.i); });

  // floating preview that follows the cursor and leans with its speed
  const peek = $('.peek'), peekIn = $('.peek__in');
  const peekImgs = {};
  let mx = innerWidth / 2, my = innerHeight / 2;
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  function peekShow(i) {
    const src = P[i].cover;
    if (!peekImgs[src]) { const im = new Image(); im.src = src; im.alt = ''; peekIn.appendChild(im); peekImgs[src] = im; }
    Object.values(peekImgs).forEach(im => im.classList.toggle('on', im === peekImgs[src]));
    peek.classList.add('on');
  }
  if (fine) {
    list.addEventListener('mouseover', e => { const r = e.target.closest('.row'); if (r) peekShow(+r.dataset.i); });
    list.addEventListener('mouseleave', () => peek.classList.remove('on'));
  }

  /* ---------------------------------------------------------
     HIGHLIGHTS (pinned horizontal)
     --------------------------------------------------------- */
  const hs = $('.hscroll'), track = $('.hscroll__track'), hbar = $('.hscroll__bar span');
  track.insertAdjacentHTML('beforeend', HIGHLIGHTS.map(([src, key], k) => {
    const p = P.find(x => x.key === key);
    return `<figure class="hl" data-key="${key}"><div class="hl__img"><img src="${src}" alt="${p.name}" decoding="async"></div><figcaption><b>${pad2(k + 1)}</b>${p.full || p.name} — ${cat(p.d)}</figcaption></figure>`;
  }).join(''));
  $$('.hl', track).forEach(f => f.addEventListener('click', () => openCase(P.findIndex(p => p.key === f.dataset.key))));
  let hDist = 0;
  function layoutH() {
    if (isMobile()) { hs.style.height = ''; hDist = 0; track.style.transform = ''; return; }
    hDist = Math.max(0, track.scrollWidth - innerWidth);
    hs.style.height = (hDist + innerHeight) + 'px';
  }
  $$('img', track).forEach(im => im.addEventListener('load', layoutH));

  /* ---------------------------------------------------------
     MARKS
     --------------------------------------------------------- */
  $('#marks').innerHTML = MARKS.map((m, i) => `
    <button class="mark" style="--c:${m.c};${m.fit ? `--fit:${m.fit};` : ''}${m.y ? `--y:${m.y};` : ''}" data-i="${i}" aria-label="${m.name} logo">
      <img src="${m.src}" alt="${m.name} logo" loading="lazy"><span><i>${pad2(i + 1)}</i>${m.name}</span>
    </button>`).join('');
  $$('.mark').forEach(b => b.addEventListener('click', () => zoom(MARKS[+b.dataset.i].src)));

  /* ---------------------------------------------------------
     CASE OVERLAY
     --------------------------------------------------------- */
  const cs = $('.case'), csScroll = $('.case__scroll'), gal = $('.case__gallery');
  let cur = -1;
  const galIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); galIO.unobserve(e.target); } }), { root: csScroll, threshold: 0.05 });

  function fillCase(i) {
    cur = (i + P.length) % P.length;
    const p = P[cur], nx = P[(cur + 1) % P.length];

    if(location.hash!=='#project/'+p.key) history.replaceState(history.state,'','#project/'+p.key);
    $('.case__no').textContent = `${pad2(cur + 1)} / ${pad2(P.length)}`;
    $('.case__crumb').textContent = `${cat(p.d)} — ${p.full || p.name}`;
    $('.case__cat').textContent = `${cat(p.d)} · ${pad2(p.items.length)} ${T('pieces', 'قطعة')}`;
    $('.case__title').textContent = p.full || p.name;
    $('.case__desc').textContent = p.desc;
    $('.case__meta').innerHTML = p.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    gal.className = 'case__gallery cols-' + (p.cols || 3);
    gal.innerHTML = p.items.map(s => s.endsWith('.mp4') ? '<video style="width:100%;margin-bottom:20px" controls playsinline preload="metadata" src="'+s+'"></video>' : `<button aria-label="${T('Zoom image', 'تكبير الصورة')}"><img src="${s}" alt="${p.name}" loading="lazy" decoding="async"></button>`).join('');
    $$('button', gal).forEach(b => { galIO.observe(b); b.addEventListener('click', () => zoom($('img', b).src)); });
    $('.case__following b').textContent = nx.full || nx.name;
    $('.case__hire').dataset.need = p.d === 'Social Media' ? 'Social media designs' : p.d === 'Print' ? 'Print design' : p.d === 'Packaging' ? 'Packaging design' : 'Logo / brand identity';
    csScroll.scrollTop = 0;
  }
  function openCase(i) {
    clearTimeout(closeTimer);
    if(!location.hash.startsWith('#project/')) history.pushState({project:true,from:location.hash},'','#project/'+P[i].key);
    fillCase(i);
    cs.hidden = false;
    document.body.classList.add('lock');
    requestAnimationFrame(() => requestAnimationFrame(() => cs.classList.add('open')));
    peek.classList.remove('on');
    setTimeout(() => $('.case__close').focus({preventScroll:true}), 50);
  }
  let closeTimer;
  function syncCase(){
    const i=P.findIndex(p=>'#project/'+p.key===location.hash);
    if(i>=0){ if(cs.hidden || !cs.classList.contains('open') || cur!==i) openCase(i); }
    else if(!cs.hidden) closeCase();
  }
  addEventListener('hashchange',syncCase);
  addEventListener('load',syncCase);
  $('.copyProject').onclick=async e=>{
    const b=e.currentTarget;
    try {await navigator.clipboard.writeText(location.href);b.textContent=T('Copied ✓','تم النسخ ✓');setTimeout(()=>b.textContent=T('Copy project link','نسخ رابط المشروع'),1800)}
    catch{prompt(T('Project link','رابط المشروع'),location.href)}
  };
  function closeCase() {
    clearTimeout(swapTimer);csScroll.style.opacity=1;
    if(location.hash.startsWith('#project/')) history.replaceState(null,'',location.pathname+location.search+(history.state?.from||''));
    gal.querySelectorAll('video').forEach(v=>v.pause());
    cs.classList.remove('open');
    document.body.classList.remove('lock');
    closeTimer=setTimeout(() => { cs.hidden = true; gal.innerHTML = ''; }, 900);
  }
  let swapTimer;
  function swapCase(i) {
    clearTimeout(swapTimer);
    csScroll.style.transition = 'opacity .3s'; csScroll.style.opacity = 0;
    swapTimer=setTimeout(() => { fillCase(i); csScroll.style.opacity = 1; }, 300);
  }
  $('.case__close').addEventListener('click', closeCase);
  $('.case__prev').addEventListener('click', () => swapCase(cur - 1));
  $('.case__next').addEventListener('click', () => swapCase(cur + 1));
  $('.case__following').addEventListener('click', () => swapCase(cur + 1));
  $('.case__hire').addEventListener('click', e => { pickNeed(e.currentTarget.dataset.need); closeCase(); });

  /* zoom */
  const zm = $('.zoom'), zmImg = $('img', zm);
  function zoom(src) { zmImg.src = src; zm.hidden = false; requestAnimationFrame(() => zm.classList.add('on')); document.body.classList.add('lock'); }
  function unzoom() { zm.classList.remove('on'); setTimeout(() => { zm.hidden = true; }, 350); if (cs.hidden) document.body.classList.remove('lock'); }
  zm.addEventListener('click', unzoom);

  document.addEventListener('keydown', e => {
    if (!zm.hidden) { if (e.key === 'Escape') unzoom(); return; }
    if (cs.hidden) { if (e.key === 'Escape' && document.body.classList.contains('menu')) setMenu(false); return; }
    if (e.key === 'Escape') closeCase();
    if (e.key === 'ArrowRight') swapCase(cur + 1);
    if (e.key === 'ArrowLeft') swapCase(cur - 1);
  });

  /* ---------------------------------------------------------
     BRIEF → WhatsApp with the need pre-filled
     --------------------------------------------------------- */
  const waGo = $('#waGo');
  function pickNeed(need) {
    $$('.chip').forEach(c => c.classList.toggle('is-on', c.dataset.need === need));
    const msg = AR ? `أهلًا محمود، حابب أتكلم معاك بخصوص: ${NEED[need] || need}` : `Hi Mahmoud, I'd like to talk about: ${need}`;
    const url = `${WA}?text=${encodeURIComponent(msg)}`;
    waGo.href = url; talk.href = url;
  }
  $$('.chip').forEach(c => c.addEventListener('click', () => pickNeed(c.dataset.need)));
  $$('.card__cta').forEach(a => a.addEventListener('click', () => pickNeed(a.dataset.need)));
  pickNeed($('.chip.is-on').dataset.need);

  /* ---------------------------------------------------------
     REEL
     --------------------------------------------------------- */
  const reel = $('#fullReel'), reelSec = $('.reel'), reelFrame = $('.reel__frame');
  // With a YouTube ID the player is only created on click (click-to-load keeps the page light and cookie-free until then)
  const ytRaw = (reelFrame.dataset.yt || '').trim();
  const ytId = (ytRaw.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1] || (/^[\w-]{11}$/.test(ytRaw) ? ytRaw : '');
  $('.reel__btn').addEventListener('click', () => {
    reelSec.classList.add('playing');
    if (ytId) {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&cc_load_policy=0&iv_load_policy=3`;
      f.title = 'Mahmoud Mostafa — Showreel 2026';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      reelFrame.appendChild(f);
      return;
    }
    reel.controls = true; reel.play();
  });
  reel.addEventListener('ended', () => { reelSec.classList.remove('playing'); reel.controls = false; });

  /* ---------------------------------------------------------
     AI VIDEO — muted loops play while on screen; click opens the full video with sound
     --------------------------------------------------------- */
  const AIV = [
    ['erth-city', 'ERTH', 'Giant bottle over El Bagour', 'Perfume · CGI ad', 'إرث', 'زجاجة عملاقة فوق الباجور', 'عطور · إعلان CGI'],
    ['fishdoor-anniversary', 'Fish Door', 'Anniversary', 'Restaurant · Mascot', 'فش دور', 'العيد السنوي', 'مطعم · شخصية العلامة'],
    ['roastery', 'The Roastery', 'Flavoured coffee', 'Product · Packaging', 'ذا روستري', 'قهوة بالنكهات', 'منتج · تغليف'],
    ['erth-coral', 'ERTH', 'Nude Coral Diamond', 'Perfume · Product', 'إرث', 'Nude Coral Diamond', 'عطور · منتج'],
    ['fishdoor-mazmaza', 'Fish Door', 'The Mazmaza platter', 'Restaurant · Mascot', 'فش دور', 'صينية المزمزة', 'مطعم · شخصية العلامة'],
    ['macaroni-pasta', 'Macaroni', 'Creamy penne', 'Food · Menu', 'ماكاروني', 'بيني بالكريمة', 'أكل · منيو'],
    ['fishdoor-catch', 'Fish Door', 'Fresh catch', 'Restaurant · Mascot', 'فش دور', 'صيد اليوم', 'مطعم · شخصية العلامة'],
    ['macaroni-grill', 'Macaroni', 'Grilled chicken', 'Food · Menu', 'ماكاروني', 'فراخ مشوية', 'أكل · منيو'],
    ['macaroni-keeta', 'Macaroni × Keeta', '20% off promo', 'Food · Offer', 'ماكاروني × كيتا', 'خصم 20%', 'أكل · عرض']
  ].map(([k, b, t, d, ba, ta, da]) => (AR ? [k, ba, ta, da] : [k, b, t, d]));
  const aivGrid = $('#aivGrid');
  aivGrid.innerHTML = AIV.map(([k, brand, title, kind], i) =>
    `<button class="vid" data-i="${i}" aria-label="${T('Play', 'تشغيل')} ${brand} — ${title}">
      <img src="media/ai/${k}.webp" alt="" loading="lazy">
      <video muted loop playsinline preload="none" data-src="media/ai/${k}-loop.mp4"></video>
      <span class="vid__ai">AI</span>
      <span class="vid__play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="vid__cap"><b>${brand}</b><span>${title}</span></span>
    </button>`).join('') +
    `<a href="#contact" class="vid vid--cta" data-need="AI video ad">
      <span class="vid__ai">${T('Next', 'التالي')}</span>
      <b>${T('Your brand<br><i>next.</i>', 'علامتك<br><i>التالية.</i>')}</b>
      <span>${T('Get an AI video ad', 'اطلب إعلان فيديو AI')} <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
    </a>`;
  const vids = $$('.vid:not(.vid--cta)', aivGrid);
  $('.vid--cta', aivGrid).addEventListener('click', e => pickNeed(e.currentTarget.dataset.need));
  const aivCta = $('.vid--cta', aivGrid);
  aivCta.style.transitionDelay = '320ms';
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { aivCta.classList.add('in'); o.disconnect(); } }, { threshold: 0.2 }).observe(aivCta);
  vids.forEach((v, i) => { v.style.transitionDelay = `${(i % 5) * 80}ms`; });
  const loopIO = new IntersectionObserver(es => es.forEach(e => {
    const card = e.target, vd = $('video', card);
    if (e.isIntersecting) {
      card.classList.add('in');
      if (reduce) return;
      if (!vd.src) vd.src = vd.dataset.src;
      vd.play().then(() => card.classList.add('playing')).catch(() => {});
    } else if (vd.src) { vd.pause(); }
  }), { threshold: 0.35 });
  vids.forEach(v => loopIO.observe(v));

  const vb = $('.vbox'), vbVid = $('video', vb);
  let vbCur = 0;
  function showVid(i) {
    vbCur = (i + AIV.length) % AIV.length;
    const [k, brand, title, kind] = AIV[vbCur];
    vbVid.poster = `media/ai/${k}.webp`; vbVid.src = `media/ai/${k}.mp4`;
    $('.vbox__cap b', vb).textContent = `${brand} — ${title}`;
    $('.vbox__cap span', vb).textContent = kind;
    vbVid.play().catch(() => {});
  }
  function openVid(i) {
    vids.forEach(v => { const d = $('video', v); if (d.src) d.pause(); });
    vb.hidden = false; requestAnimationFrame(() => vb.classList.add('on'));
    document.body.classList.add('lock'); showVid(i);
  }
  function closeVid() {
    vbVid.pause(); vb.classList.remove('on');
    setTimeout(() => { vb.hidden = true; vbVid.removeAttribute('src'); vbVid.load(); }, 350);
    document.body.classList.remove('lock');
    vids.forEach(v => { const d = $('video', v); if (d.src && v.getBoundingClientRect().top < innerHeight) d.play().catch(() => {}); });
  }
  vids.forEach(v => v.addEventListener('click', () => openVid(+v.dataset.i)));
  $('.vbox__close').addEventListener('click', closeVid);
  $('.vbox__prev').addEventListener('click', () => showVid(vbCur - 1));
  $('.vbox__next').addEventListener('click', () => showVid(vbCur + 1));
  vb.addEventListener('click', e => { if (e.target === vb) closeVid(); });
  vbVid.addEventListener('ended', () => showVid(vbCur + 1));
  document.addEventListener('keydown', e => {
    if (vb.hidden) return;
    if (e.key === 'Escape') closeVid();
    if (e.key === 'ArrowRight') showVid(vbCur + 1);
    if (e.key === 'ArrowLeft') showVid(vbCur - 1);
  });

  /* ---------------------------------------------------------
     REVEALS + COUNTERS
     --------------------------------------------------------- */
  const rvSel = ['.statement .label', '.index__head .label', '.aiv__head .label', '.aiv__note', '.index__filters', '.services__head .label', '.services__note',
    '.process__head .label', '.about__text .label', '.about__lead', '.about__table', '.about__text > .btn', '.marks__head .label',
    '.brief', '.fact', '.step', '.values__head .label', '.values__note', '.val', '.contact__cols > div', '.contact__top > .label'];
  $$(rvSel.join(',')).forEach(el => el.classList.add('rv'));
  [['.fact', 120], ['.step', 140], ['.val', 90], ['.contact__cols > div', 90]].forEach(([s, d]) => $$(s).forEach((el, i) => { el.style.transitionDelay = `${i * d}ms`; }));
  $$('.mark').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 90}ms`; });

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target;
    t.classList.add('in');
    $$('[data-count]', t).forEach(countUp);
    if (t.matches('.mark')) setTimeout(() => { t.style.transitionDelay = ''; }, 1400);
    io.unobserve(t);
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, [data-split], .index__list, .about__img, .mark, .contact__big').forEach(el => io.observe(el));
  function countUp(el) {
    const to = +el.dataset.count, t0 = performance.now(), dur = reduce ? 1 : 1800;
    const step = now => {
      const k = clamp((now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------
     SCROLL + FRAME LOOP
     --------------------------------------------------------- */
  const top = $('.top'), prog = $('.progress span'), cards = $$('.card'), steps = $('.steps'), stepEls = $$('.step');
  const hw1 = $('#hw1'), hw2 = $('#hw2'), clientsView = $('.clients__view'), compare = $('.compare');
  let lastY = scrollY, vel = 0, skew = 0;
  const contactSection = document.getElementById('contact');
  function onScroll() {
    document.body.classList.toggle('readingContact',contactSection.getBoundingClientRect().top < innerHeight - 100);
    const y = scrollY, vh = innerHeight;
    if (Math.abs(y - lastY) > 4) peek.classList.remove('on');
    top.classList.toggle('solid', y > 40);
    top.classList.toggle('away', y > lastY + 2 && y > 600 && !document.body.classList.contains('menu'));
    vel = y - lastY; lastY = y;
    if (compare) compare.classList.toggle('on', y > vh * 0.9 && y < document.documentElement.scrollHeight - vh * 1.6);
    prog.style.transform = `scaleX(${clamp(y / (document.documentElement.scrollHeight - vh))})`;

    // hero name drifts apart as you leave
    if (!reduce && !isMobile() && y < vh * 1.2) {
      hw1.style.transform = `translate3d(${y * 0.036}px,0,0)`;
      hw2.style.transform = `translate3d(${y * 0.018}px,0,0)`;
    }

    // statement words light up
    const r = st.getBoundingClientRect();
    const lit = Math.round(clamp((vh * 0.82 - r.top) / (r.height + vh * 0.25)) * words.length);
    words.forEach((w, i) => w.classList.toggle('lit', i < lit));

    // pinned horizontal
    if (hDist > 0) {
      const k = clamp(-hs.getBoundingClientRect().top / hDist);
      track.style.transform = `translate3d(${-k * hDist}px,0,0)`;
      hbar.style.transform = `scaleX(${k})`;
    }

    // stacked service cards: the one being covered shrinks back and dims
    if (!isMobile()) cards.forEach((c, i) => {
      const nx = cards[i + 1];
      const cov = nx ? clamp(1 - (nx.getBoundingClientRect().top - c.getBoundingClientRect().top) / (vh * 0.7)) : 0;
      c.style.setProperty('--cov', cov.toFixed(3));
    });

    // process line draws itself
    const sr = steps.getBoundingClientRect();
    const sp = clamp((vh * 0.8 - sr.top) / (vh * 0.55));
    steps.style.setProperty('--p', sp.toFixed(3));
    stepEls.forEach((s, i) => s.classList.toggle('on', sp >= (isMobile() ? i / 4 : i / 3.2) + 0.02));

    // reel grows to full width
    if (!isMobile()) {
      const k = clamp((vh - reelSec.getBoundingClientRect().top) / (vh * 0.9));
      reelFrame.style.setProperty('--s', (0.84 + k * 0.16).toFixed(4));
    }
  }
  addEventListener('scroll', onScroll, { passive: true });

  // A deliberate pause control keeps pointer hover from stopping the client names.
  const pauseClients = document.querySelector('#pauseClients');
  const clientTrack = document.querySelector('.clients__track');
  let pausedClients = false;
  try {pausedClients = localStorage.getItem('mmPauseClients') === 'yes'}catch{}
  function showClientState(){
    clientTrack.style.animationPlayState = pausedClients ? 'paused' : 'running';
    const label = pausedClients ? T('Play brand ticker','تشغيل شريط العلامات') : T('Pause brand ticker','إيقاف شريط العلامات');
    pauseClients.setAttribute('aria-label',label);
    pauseClients.title=label;
    pauseClients.textContent=pausedClients?'▶':'Ⅱ';
  }
  pauseClients.onclick=()=>{
    pausedClients=!pausedClients;
    try{localStorage.setItem('mmPauseClients',pausedClients?'yes':'no')}catch{}
    showClientState();
  };
  showClientState();

  // per-frame: velocity skew, cursor, peek, hero spotlight
  const cursor = $('.cur'), ring = $('.cur__ring'), dot = $('.cur__dot'), ringLab = $('em', ring);
  const hero = $('.hero');
  let rx = mx, ry = my, dx = mx, dy = my, px = mx, py = my, lastMX = mx, sx = innerWidth * 0.7, sy = innerHeight * 0.4;
  (function frame() {
    vel *= 0.9;
    skew = lerp(skew, clamp(vel * 0.25, -9, 9), 0.12);
    if (Math.abs(skew) < 0.01) skew = 0;
    if (!reduce) {
      clientsView.style.transform = `skewX(${(-skew).toFixed(2)}deg)`;
      track.style.setProperty('--skew', `${(-skew * 0.6).toFixed(2)}deg`);
    }
    if (fine) {
      dx = lerp(dx, mx, 0.5); dy = lerp(dy, my, 0.5);
      rx = lerp(rx, mx, 0.16); ry = lerp(ry, my, 0.16);
      dot.style.transform = `translate3d(${dx}px,${dy}px,0)`;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      px = lerp(px, mx, 0.14); py = lerp(py, my, 0.14);
      const v = clamp((mx - lastMX) * 0.6, -14, 14); lastMX = lerp(lastMX, mx, 0.2);
      peek.style.transform = `translate3d(${px + 40}px,${py - peek.offsetWidth * 0.62}px,0) rotate(${v}deg)`;
      sx = lerp(sx, mx, 0.08); sy = lerp(sy, my + scrollY, 0.08);
      hero.style.setProperty('--mx', sx + 'px'); hero.style.setProperty('--my', sy + 'px');
    }
    requestAnimationFrame(frame);
  })();

  /* ---------------------------------------------------------
     CURSOR STATES
     --------------------------------------------------------- */
  if (fine && !reduce) {
    addEventListener('mousemove', () => cursor.classList.add('on'), { passive: true, once: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('on'));
    document.addEventListener('mouseenter', () => cursor.classList.add('on'));
    document.addEventListener('mouseover', e => {
      const t = e.target;
      const big = t.closest('.row, .hl, .mark, .vid, .case__gallery button');
      const link = t.closest('a, button, .chip');
      cursor.classList.toggle('big', !!big);
      cursor.classList.toggle('link', !big && !!link);
      cursor.classList.toggle('hide', !!t.closest('.reel__btn, .reel video, .zoom, .vbox'));
      if (big) ringLab.textContent = t.closest('.case__gallery button, .mark') ? T('Zoom', 'تكبير') : t.closest('.hl') ? T('View', 'عرض') : t.closest('.vid') ? T('Play', 'تشغيل') : T('Open', 'فتح');
    });
  }

  /* ---------------------------------------------------------
     MICRO-INTERACTIONS
     --------------------------------------------------------- */
  if (fine && !reduce) {
    // magnetic buttons
    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const b = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.3}px,${(e.clientY - b.top - b.height / 2) * 0.4}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
    // service cards: spotlight follows the pointer
    $$('.card').forEach(c => c.addEventListener('mousemove', e => {
      const b = c.getBoundingClientRect();
      c.style.setProperty('--cx', `${e.clientX - b.left}px`); c.style.setProperty('--cy', `${e.clientY - b.top}px`);
    }));
    // logo tiles tilt in 3D
    $$('.mark').forEach(m => {
      m.addEventListener('mousemove', e => {
        const b = m.getBoundingClientRect();
        const ax = (e.clientX - b.left) / b.width - 0.5, ay = (e.clientY - b.top) / b.height - 0.5;
        m.style.transform = `perspective(800px) rotateX(${-ay * 12}deg) rotateY(${ax * 12}deg) translateZ(0)`;
      });
      m.addEventListener('mouseleave', () => { m.style.transform = ''; });
    });
    // hero portrait leans toward the pointer
    const arch = $('.hero__arch');
    hero.addEventListener('mousemove', e => {
      const ax = e.clientX / innerWidth - 0.5, ay = e.clientY / innerHeight - 0.5;
      arch.style.transform = `perspective(900px) rotateY(${ax * 10}deg) rotateX(${-ay * 8}deg)`;
    });
    hero.addEventListener('mouseleave', () => { arch.style.transform = ''; });
  }

  /* ---------------------------------------------------------
     MENU
     --------------------------------------------------------- */
  const mb = $('.top__menu');
  function setMenu(on) {
    document.body.classList.toggle('menu', on); document.body.classList.toggle('lock', on);
    mb.setAttribute('aria-expanded', on); $('span', mb).textContent = on ? T('Close', 'إغلاق') : T('Menu', 'القائمة');
    $('.sheet').setAttribute('aria-hidden', !on);
  }
  mb.addEventListener('click', () => setMenu(!document.body.classList.contains('menu')));
  $$('.sheet a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------------------------------------------------------
     RESIZE
     --------------------------------------------------------- */
  let rz;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { fitAll(); layoutH(); onScroll(); }, 120); });

  /* ---------------------------------------------------------
     INTRO CURTAIN
     --------------------------------------------------------- */
  (() => {
    const out = $('#count'), bar = $('.curtain__bar span');
    let fast=reduce;
    try {fast ||= !!localStorage.getItem('mmSeen3');localStorage.setItem('mmSeen3','1')}catch{}
    document.body.classList.toggle('returning',fast);
    let n = 0, ready = false, done = false;
    const fontsReady = (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { ready = true; });
    const timer = setInterval(() => {
      n = Math.min(ready ? 100 : 86, n + (ready ? 6 : 3));
      out.textContent = pad2(n); bar.style.width = n + '%';
      if (n >= 100) finish();
    }, 22);
    function finish() {
      if (done) return; done = true;
      clearInterval(timer);
      out.textContent = '100'; bar.style.width = '100%';
      fitAll(); layoutH(); onScroll();
      setTimeout(() => {
        document.body.classList.add('is-ready');
        setTimeout(() => document.body.classList.remove('is-loading'), 900);
      }, fast?0:80);
    }
    fontsReady.then(() => { fitAll(); layoutH(); });
    if(fast) fontsReady.then(finish);setTimeout(finish, fast?350:1800);
  })();


  /* ---------------------------------------------------------
     PIXEL BUDDY — a full-body pixel-art Mahmoud who lives in the page.
     He stands on the top edge of a section (PERCHES), strolls along it, comes over
     to your pointer, jumps to the next section as you scroll (or drops to the bottom
     of the screen when there's nowhere to stand), talks in a speech bubble and waves.
     One letter = one pixel (colours in PX). Rows 0–26 = body, legs drawn separately.
     --------------------------------------------------------- */
  (() => {
    const PX = {
      K: '#0a0807', H: '#201a17', h: '#362d27', t: '#f2c6a8', S: '#e2aa8a', s: '#c08468', l: '#ecc0a8',
      G: '#161210', L: '#f3d677', E: '#1c1410', M: '#281f1a', m: '#966a56', B: '#403028',
      T: '#f7f2e8', r: '#a05246', W: '#ece8f0', N: '#1f2538', n: '#131725', b: '#303850',
      Z: '#cdcdd4', z: '#787882', P: '#2c2c34', Q: '#1a1412',
    };
    const BODY = [
      '....KKKKKKKKKK....',
      '..KKHHHHHhhhHHKK..',
      '.KHHHHhhhhHHHHHHK.',
      'KHHHHHHHHHHHHHHHHK',
      'KHHHHHHHHHHHHHHHHK',
      'KHHHtttttttttHHHHK',
      'KHHSSSSSSSSSSSSHHK',
      'KHSHHHSSSSSSHHHSHK',
      'KHGGGGGGGGGGGGGGHK',
      'sSGllllGSSGllllGSs',
      'sSGllllGSSGllllGSs',
      'sSGGGGGGSSGGGGGGSs',
      'KSSSSSSSsSSSSSSSsK',
      'KmSSSMMMMMMMMSSsmK',
      'KmmSSMTTTTTTMSsmmK',
      '.KmmmSSBBBBSSsmmK.',
      '..KKmmmBBBBmmmKK..',
      '....KKKKBBKKKK....',
      '...KKNNWWWWNNKK...',
      '..KNNNNKWWKNNNNK..',
      '.KNNNNNNZzNNNNNNK.',
      'KbnNNNNNZzNNNNNnNK',
      'KbnNNNNNZzNNNNNnNK',
      'KbnNNNNNZzNNNNNnNK',
      'KSnNNNNNZzNNNNNnSK',
      'KSKnnnnnnnnnnnnKSK',
      '.KKPPPPPPPPPPPPKK.',
    ];
    const LEG = [['.KPPPPK', '.KPPPPK', '.KPPPPK', 'KQQQQQK', 'KKKKKK.'],     // left, columns 2–8
                 ['KPPPPK.', 'KPPPPK.', 'KPPPPK.', 'KQQQQQK', '.KKKKKK']];    // right, columns 9–15
    // right arm raised (row, first column, pixels); mirrored for the left arm
    const ARM = [[9, 19, 'KKK'], [10, 18, 'KSSSK'], [11, 18, 'KSSSK'], [12, 19, 'KSK'],
      ...[13, 14, 15, 16, 17, 18, 19, 20].map(r => [r, 19, 'KNK']), [21, 16, 'NNNNNK'], [22, 17, 'KKKK']];
    const LENS = [3, 11];                       // lens interiors: columns 3–6 and 11–14, rows 9–10
    const W = 30, H = 34, OX = 6, OY = 1;       // canvas: 6px margin each side for raised arms
    const FEET = OY + 32;                       // canvas row under the shoes

    const PERCHES = [
      ['.hero__base', 'Hi, I\'m Mahmoud 👋 welcome!', 'أهلًا، أنا محمود 👋 مرحبًا بك!'],
      ['.clients'],
      ['.statement'],
      ['.facts', '10 years of design — and counting', 'عشر سنوات من التصميم — والعدّ مستمر'],
      ['#work .index__head', 'Pick any project — it opens a full case study', 'اختر أي مشروع — يفتح لك بكل تفاصيله'],
      ['#ai .aiv__head', 'AI video ads — tap one to play with sound 🔊', 'إعلانات فيديو بالذكاء الاصطناعي — اضغط للتشغيل 🔊'],
      ['#services .services__head', 'Need one of these? I\'m available now', 'تحتاج واحدة منها؟ أنا متاح الآن'],
      ['#process .process__head', 'Four simple steps — no headache', 'أربع خطوات بسيطة — بلا تعقيد'],
      ['#pack .studioInfo'],
      ['#about .about__text', 'Yep, that\'s me 😄', 'نعم، هذا أنا 😄'],
      ['.marks__head'],
      ['.reel__frame', 'My reel — hit play ▶', 'فيديو أعمالي — شغّله ▶'],
      ['.contact__top', 'Let\'s talk! Tap me 💬', 'يلا نتكلم! اضغط عليّ 💬'],
    ].map(([sel, en, ar]) => ({ el: $(sel), line: en && T(en, ar), wave: sel === '.contact__top' || sel === '.hero__base' })).filter(p => p.el);

    // ---------- DOM ----------
    const box = document.createElement('div');
    box.className = 'buddy';
    box.innerHTML = `<button class="buddy__me" type="button" aria-label="${T('Say hi to Mahmoud', 'قل مرحبًا لمحمود')}"><canvas width="${W}" height="${H}"></canvas></button>`;
    const bubble = document.createElement('div');
    bubble.className = 'buddy__bubble'; bubble.setAttribute('role', 'status'); bubble.setAttribute('aria-live', 'polite');
    bubble.innerHTML = '<p></p>';
    document.body.append(box, bubble);
    const closeBuddy=document.createElement('button');
    closeBuddy.className='hideBuddy'; closeBuddy.setAttribute('aria-label',T('Hide character','إخفاء الشخصية'));
    closeBuddy.textContent='×';
    box.append(closeBuddy);
    const toggle=$('#buddySwitch');
    let hidden=false;
    try{hidden=localStorage.getItem('buddy3')==='off'}catch{}
    function displayBuddy(){
      document.body.classList.toggle('noBuddy',hidden);
      toggle.textContent=hidden?T('+ Show buddy','+ إظهار الشخصية'):T('× Hide buddy','× إخفاء الشخصية');
      toggle.setAttribute('aria-pressed',String(!hidden));
      toggle.setAttribute('aria-label',hidden?T('Show character','إظهار الشخصية'):T('Hide character','إخفاء الشخصية'));
    }
    displayBuddy();
    closeBuddy.onclick=()=>toggle.click();
    toggle.onclick=()=>{hidden=!hidden;displayBuddy();try{localStorage.setItem('buddy3',hidden?'off':'on')}catch{}};
    let prop='',lastActivity=performance.now();
    for(const type of ['pointermove','scroll','keydown']) addEventListener(type,()=>{lastActivity=performance.now()},{passive:true});
    const cv = $('canvas', box), ctx = cv.getContext('2d'), say = $('p', bubble);
    const smallQ = matchMedia('(max-width: 820px)');
    let S = smallQ.matches ? 2 : 3;
    smallQ.addEventListener('change', () => { S = smallQ.matches ? 2 : 3; });

    // ---------- drawing ----------
    function put(g, x, y, c) { const row = g[y]; if (row && x >= 0 && x < row.length) g[y] = row.slice(0, x) + c + row.slice(x + 1); }
    function stamp(g, x, y, str) { [...str].forEach((c, i) => { if (c !== '.') put(g, x + i, y, c); }); }
    function draw(p) {
      const g = Array.from({ length: H }, () => '.'.repeat(W));
      // body (the head bobs 1px when breathing)
      BODY.forEach((row, y) => stamp(g, OX, OY + y + (p.bob && y < 18 ? 1 : 0), row));
      // legs: lift = 1 left / 2 right, tuck = both
      LEG.forEach((leg, i) => {
        const up = p.tuck || p.lift === i + 1 ? 1 : 0;
        leg.forEach((row, j) => stamp(g, OX + 2 + i * 7, OY + 27 + j - up, row));
      });
      // raised arms (the hanging hand on that side goes away)
      const arm = (side, dx) => {
        for (let y = 22; y < 26; y++) { put(g, OX + (side ? 16 : 1), OY + y, 'K'); put(g, OX + (side ? 17 : 0), OY + y, '.'); }
        ARM.forEach(([r, c, str], i) => {
          const sh = i < 4 ? dx : 0;
          if (side) stamp(g, OX + c + sh, OY + r, str);
          else stamp(g, OX + 17 - (c + str.length - 1) - sh, OY + r, [...str].reverse().join(''));
        });
      };
      if (p.armR >= 0) arm(1, p.armR);
      if (p.armL >= 0) arm(0, p.armL);
      // eyes
      const hy = OY + (p.bob ? 1 : 0);
      for (const lx0 of LENS) {
        const ex = OX + lx0 + 1 + p.lx;
        if (p.happy) { put(g, ex, hy + 9, 'E'); put(g, ex + 1, hy + 9, 'E'); put(g, ex - 1, hy + 10, 'E'); put(g, ex + 2, hy + 10, 'E'); }
        else if (p.blink) { put(g, ex, hy + 10, 's'); put(g, ex + 1, hy + 10, 's'); }
        else { put(g, ex, hy + 10 + p.ly, 'E'); put(g, ex + 1, hy + 10 + p.ly, 'E'); }
        if (p.glint >= 0) put(g, OX + lx0 + p.glint, hy + 9, 'L');
        else put(g, OX + lx0, hy + 9, 'L');
      }
      // mouth: 0 smile · 1 open · 2 closed
      if (p.mouth === 1) stamp(g, OX + 6, hy + 14, 'TKKKKT');
      if (p.mouth === 2) stamp(g, OX + 6, hy + 14, 'rrrrrr');
      if(p.prop==='camera'){
        ['..KKKK...','KKzzzzKKK','KTLKKKzzK','KzKWTZKzK','KzzKKKzzK','KKKKKKKKK'].forEach((r,i)=>stamp(g,3,17+i,r));
      }else if(p.prop==='pencil'){
        for(let i=0;i<10;i++) stamp(g,2+(i>>1),13+i,i===0?'K':i<3?'tL':i===9?'rrr':'KLL');
      }
      ctx.clearRect(0, 0, W, H);
      g.forEach((row, y) => [...row].forEach((c, x) => { const col = PX[c]; if (col) { ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); } }));
    }

    // ---------- talking ----------
    let talkId = 0, hideT, talking = false, mouth = 0, waveUntil = 0;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    async function talk(html, { hold = 3800, wave = false } = {}) {
      const id = ++talkId;
      clearTimeout(hideT);
      const tmp = document.createElement('div'); tmp.innerHTML = html;
      const text = tmp.textContent;
      say.innerHTML = html; bw = bubble.offsetWidth; bh = bubble.offsetHeight;   // measure the final size first
      say.textContent = '';
      bubble.classList.add('show');
      if (wave) waveUntil = performance.now() + 1700;
      talking = true;
      for (let i = 1; i <= text.length; i++) {
        if (id !== talkId) return;
        say.textContent = text.slice(0, i);
        mouth = i % 3 === 0 ? 1 : i % 3 === 1 ? 0 : 2;
        await wait(reduce ? 0 : 26);
      }
      say.innerHTML = html; mouth = 0; talking = false;
      if (hold) hideT = setTimeout(() => { if (id === talkId) bubble.classList.remove('show'); }, hold);
    }
    const said = new Set();

    // ---------- moving around ----------
    const M = 8, TOP = 66;
    let x = innerWidth - 80, y = -200, tx = x, dir = -1, cur = null, jump = null, on = false;
    let glintNext = 4000, idleUntil = 0, resting = false, nextPick = 0, blinkAt = 0, blinkUntil = 0, glintAt = 0, holdUntil = 0;
    let bw = 0, bh = 0, mx = -1, my = -1, last = performance.now(), lastKey = '';
    const ground = p => smallQ.matches?innerHeight-12:(p ? p.el.getBoundingClientRect().top : innerHeight - 2);
    function range(p) {
      if(smallQ.matches) return [AR?44:innerWidth-44,AR?44:innerWidth-44];
      if(p?.el.classList.contains('hero__base'))return AR?[innerWidth*.6,innerWidth*.91]:[innerWidth*.09,innerWidth*.40];
      const half = W * S / 2 - 6 * S;   // the visible body is narrower than the canvas
      let a = M + half, b = innerWidth - M - half;
      if (p) { const r = p.el.getBoundingClientRect(); a = Math.max(a, r.left + half); b = Math.min(b, r.right - half); }
      return a > b ? [(a + b) / 2, (a + b) / 2] : [a, b];
    }
    function pick() {
      if(smallQ.matches)return null;
      const minY = TOP + H * S * 0.85, maxY = innerHeight - 28;
      let best = null, bestD = Infinity;
      for (const p of PERCHES) {
        const r = p.el.getBoundingClientRect();
        if (r.width < 120 || r.top < minY || r.top > maxY) continue;
        if (p === cur) return p;   // stay where you are while it's still on screen
        const d = Math.abs(r.top - innerHeight * 0.6);
        if (d < bestD) { best = p; bestD = d; }
      }
      return best;   // null = the bottom of the screen
    }
    function startJump(p, now) {
      const [a, b] = range(p);
      const to = clamp(x + (Math.random() - 0.5) * 220, a, b), gy = ground(p);
      const dist = Math.hypot(to - x, gy - y);
      jump = { p, t0: now, x0: x, y0: y, to, dur: reduce ? 1 : clamp(360 + dist * 0.45, 420, 900), h: clamp(36 + dist * 0.22, 46, 150) };
      resting = false;
    }

    if (fine) {
      addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
      document.addEventListener('mouseleave', () => { mx = -1; });
    }
    $('.buddy__me', box).addEventListener('click', () => {
      holdUntil = performance.now() + 8000;
      talk(T(`Got a project in mind? <a href="${WA}" target="_blank" rel="noopener">Message me on WhatsApp →</a>`,
        `لديك مشروع في بالك؟ <a href="${WA}" target="_blank" rel="noopener">راسلني على واتساب ←</a>`), { hold: 7000, wave: true });
    });
    box.addEventListener('mouseenter', () => { holdUntil = Math.max(holdUntil, performance.now() + 1500); });
    bubble.addEventListener('mouseenter', () => { clearTimeout(hideT); holdUntil = performance.now() + 4000; });
    bubble.addEventListener('mouseleave', () => { hideT = setTimeout(() => bubble.classList.remove('show'), 2500); });

    function frame(now) {
      requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!on||hidden) return;
      if(now>nextPick){
        const el=document.elementFromPoint(innerWidth*.48,innerHeight*.52)?.closest('section');
        prop=['ai','reel'].includes(el?.id)?'camera':['work','services','pack','process'].includes(el?.id)?'pencil':'';
        box.classList.toggle('docked',scrollY<innerHeight*.4 || $('.rules').getBoundingClientRect().bottom>120);
      }
      let walking = false, air = false;

      if (now > nextPick && !jump) { nextPick = now + 180; const p = pick(); if (p !== cur) startJump(p, now); }

      if (jump) {
        const t = clamp((now - jump.t0) / jump.dur), e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        x = lerp(jump.x0, jump.to, e);
        y = lerp(jump.y0, ground(jump.p), t) - jump.h * 4 * t * (1 - t);
        dir = Math.sign(jump.to - jump.x0) || dir;
        air = t < 0.92;
        if (t >= 1) {
          cur = jump.p; jump = null; tx = x; idleUntil = now + 900;
          if (cur && cur.line && !said.has(cur) && cur.el!==$('.hero__base') && !smallQ.matches) { said.add(cur); if (now > holdUntil) talk(cur.line, { wave: cur.wave }); }
        }
      } else {
        y = ground(cur);
        const [a, b] = range(cur);
        const free = now > holdUntil && !bubble.classList.contains('show');
        if (free && mx >= 0 && Math.abs(my - (y - H * S * 0.5)) < 170 && !reduce) {
          // come and stand next to the pointer (never under it)
          tx = clamp(mx + (mx > x ? -1 : 1) * W * S * 0.55, a, b); resting = false;
        } else if (Math.abs(tx - x) < 1.5) {
          if (!resting) { resting = true; idleUntil = now + 1800 + Math.random() * 4200; }
          if (free && now > idleUntil && !reduce) { tx = lerp(a, b, Math.random()); resting = false; }
        }
        tx = clamp(tx, a, b);
        const d = tx - x;
        if (Math.abs(d) > 1.5) { x += Math.sign(d) * Math.min(Math.abs(d), (S === 3 ? 95 : 70) * dt); dir = Math.sign(d); walking = true; }
        x = clamp(x, a, b);
      }

      // place him (feet on the line) and the bubble above his head
      const left = Math.round(x - W * S / 2), top = Math.round(y - FEET * S);
      box.style.transform = `translate3d(${left}px,${top}px,0)`;
      if (bubble.classList.contains('show')) {
        const bx = clamp(x - bw / 2, 10, innerWidth - bw - 10), by = Math.max(TOP + 6, top + 4 * S - bh - 12);
        bubble.style.transform = `translate3d(${Math.round(bx)}px,${Math.round(by)}px,0)`;
        bubble.style.setProperty('--tail', `${clamp(x - bx, 16, bw - 22)}px`);
      }

      // pose
      if (now > blinkAt) { blinkUntil = now + 130; blinkAt = now + 2200 + Math.random() * 3400; }
      if (!reduce && now > glintNext) { glintAt = now; glintNext = now + 5000 + Math.random() * 4000; }
      const idle=!reduce && now-lastActivity>5500 && !walking && !air;
      const waving = now < waveUntil || idle && now%7200<1450;
      let lx = 0, ly = 0;
      if (walking || air) lx = dir;
      else if (mx >= 0) { const ddx = mx - x; lx = Math.abs(ddx) < 40 ? 0 : Math.sign(ddx); ly = my < top + 6 * S ? -1 : 0; }
      const p = {
        prop:air?"":prop, lift: air || !walking ? 0 : [1, 0, 2, 0][Math.floor(now / 120) % 4],
        tuck: air, armL: air ? 0 : -1, armR: air ? 0 : waving ? Math.floor(now / 170) % 2 : -1,
        happy: waving || air, blink: now < blinkUntil, lx, ly,
        glint: now - glintAt < 6 * 55 ? Math.floor((now - glintAt) / 55) : -1,
        mouth: talking ? mouth : 0, bob: !walking && !air && !reduce && Math.floor(now / 850) % 2 === 1,
      };
      const key = JSON.stringify(p);
      if (key !== lastKey) { lastKey = key; draw(p); }
    }
    requestAnimationFrame(frame);

    // drop in from the top once the intro curtain is gone
    const start = () => setTimeout(() => { on = true; box.classList.add('in'); y = -H * S; x = innerWidth * 0.8; }, 500);
    if (document.body.classList.contains('is-ready')) start();
    else new MutationObserver((_, mo) => { if (document.body.classList.contains('is-ready')) { mo.disconnect(); start(); } })
      .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  })();
})();
