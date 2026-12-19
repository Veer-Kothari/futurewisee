/**
 * The Arabic section (/ar): every Arabic word on those pages lives here.
 *
 * Veer and Rustam (Dec 2026): a small Arabic section built around Oman Vision
 * 2040 instead of translating the whole site. Modern Standard Arabic,
 * right-to-left. The longer guides and blog posts stay in English and the
 * Arabic pages link to them, marked "(بالإنجليزية)".
 *
 * REVIEW NOTE: this copy was drafted without a fluent Arabic speaker. Before it
 * is relied on, a fluent speaker should check it: _internal/arabic-review.md
 * lists what to check. Nothing on the site marks it as a draft.
 */
import type { IndustrySlug } from "@/lib/content-schema";

export const ar = {
  siteName: "فيوتشر وايز",
  /** The note under each page heading that the full guides are in English. */
  englishNote: "معظم الأدلة والمقالات الكاملة متوفرة حاليًا باللغة الإنجليزية.",
  inEnglish: "(بالإنجليزية)",
  skip: "انتقل إلى المحتوى",
  nav: {
    label: "التنقل الرئيسي",
    home: "الرئيسية",
    vision: "رؤية عُمان 2040",
    industries: "القطاعات",
    about: "من نحن",
    getInvolved: "شارك معنا",
    switchLabel: "English",
    switchAria: "الانتقال إلى الموقع الإنجليزي",
  },
  home: {
    title: "فيوتشر وايز بالعربية — معرفة عملية لطلاب عُمان",
    description:
      "فيوتشر وايز مبادرة يقودها طلاب، تساعد طلاب المرحلة الثانوية في عُمان على استكشاف المهن والقطاعات والاستعداد للحياة المستقلة، دعمًا لرؤية عُمان 2040.",
    kicker: "فيوتشر وايز بالعربية",
    heading: "معرفة عملية لطلاب عُمان، دعمًا لرؤية عُمان 2040",
    intro:
      "فيوتشر وايز مبادرة تعليمية يقودها طلاب، تساعد طلاب المرحلة الثانوية في سلطنة عُمان من سن 15 إلى 19 عامًا على استكشاف المهن والقطاعات، وفهم أساسيات المال، والاستعداد للحياة المستقلة بعد المدرسة.",
    primaryCta: "كيف ندعم رؤية عُمان 2040",
    secondaryCta: "استكشف القطاعات",
    offerHeading: "ماذا تجد في فيوتشر وايز",
    offers: [
      {
        title: "أدلة القطاعات",
        text: "نظرة واضحة على سبعة مجالات مهنية، من القانون وريادة الأعمال إلى الاقتصاد والعمليات: طبيعة العمل، والمهارات المطلوبة، والمسارات الممكنة.",
        to: "/ar/industries",
        english: false,
      },
      {
        title: "المال والحياة المستقلة",
        text: "مقالات عملية عن إدارة المال الشخصي والمهارات اليومية التي يحتاجها الشباب بعد المدرسة.",
        to: "/blog",
        english: true,
      },
      {
        title: "دليل الموارد",
        text: "مجموعة مختارة من المواقع المفيدة للطلاب والشباب في عُمان، مرتبة حسب الموضوع.",
        to: "/resources",
        english: true,
      },
    ],
    visionHeading: "جزء من رؤية أوسع",
    visionText:
      "تضع رؤية عُمان 2040 الإنسانَ والمعرفة في صميم مستقبل السلطنة. ونعمل في فيوتشر وايز على أن يدخل الطلاب هذا المستقبل وهم يعرفون خياراتهم.",
    visionCta: "اقرأ المزيد عن إسهامنا",
    joinHeading: "هل تريد أن تكون جزءًا مما نبنيه؟",
    joinText: "انضم إلى فيوتشر وايز لتصلك أحدث أدلة القطاعات والمحتوى العملي وطرق المشاركة.",
  },
  vision: {
    title: "فيوتشر وايز ورؤية عُمان 2040",
    description:
      "كيف تسهم فيوتشر وايز في رؤية عُمان 2040: التعليم والمعرفة، والتنويع الاقتصادي، وتمكين الشباب، والشراكة المجتمعية.",
    kicker: "رؤية عُمان 2040",
    heading: "كيف نسهم في رؤية عُمان 2040",
    intro:
      "تضع رؤية عُمان 2040 الإنسانَ والمعرفة والاقتصاد المتنوع في صميم مستقبل السلطنة. وتسعى فيوتشر وايز إلى الإسهام في هذه الرؤية بإعداد الطلاب بالمهارات العملية والوعي المهني والثقة التي يحتاجونها للمشاركة في اقتصاد متنوع.",
    axesHeading: "محاور الرؤية الأربعة",
    axesIntro: "تقوم رؤية عُمان 2040 على أربعة محاور رئيسية:",
    axes: ["الإنسان والمجتمع", "الاقتصاد والتنمية", "الحوكمة والأداء المؤسسي", "البيئة المستدامة"],
    axesNote:
      "يتصل عمل فيوتشر وايز اتصالًا مباشرًا بمحور «الإنسان والمجتمع» في التعليم وبناء القدرات، وبمحور «الاقتصاد والتنمية» في سوق العمل والتنويع الاقتصادي.",
    pillarsHeading: "إسهامنا",
    pillars: [
      {
        title: "التعليم والمعرفة",
        text: "نحوّل موضوعات المهن والحياة المعقدة إلى تعلّم واضح وعملي يمكن للطلاب تطبيقه فورًا.",
      },
      {
        title: "التنويع الاقتصادي",
        text: "نعرّف الطلاب بالقطاعات الناشئة، لنسهم في إعداد جيل مستعد لاقتصاد عُمان في المستقبل.",
      },
      {
        title: "تمكين الشباب",
        text: "نمنح الطلاب في عُمان الثقة والأدوات واللغة التي يحتاجونها لاتخاذ قرارات مدروسة بشأن مستقبلهم.",
      },
      {
        title: "الشراكة المجتمعية",
        text: "نتعاون مع المعلمين والمهنيين والأسر لدعم الطلاب خارج الفصل الدراسي.",
      },
    ],
    officialLink: "الموقع الرسمي لرؤية عُمان 2040",
    officialUrl: "https://www.oman2040.om/",
    independence:
      "فيوتشر وايز مبادرة طلابية مستقلة، وليست جهة حكومية ولا تتحدث باسم رؤية عُمان 2040.",
  },
  industries: {
    title: "استكشف القطاعات — فيوتشر وايز",
    description:
      "أدلة تعريفية بسبعة قطاعات مهنية لطلاب المرحلة الثانوية في عُمان: القانون وريادة الأعمال والمالية والضرائب والاقتصاد والعمليات.",
    kicker: "أدلة القطاعات",
    heading: "استكشف القطاعات قبل أن تختار",
    intro:
      "يتيح تنويع الاقتصاد، وهو من أولويات رؤية عُمان 2040، مسارات مهنية أكثر للطلاب. ولكل قطاع هنا دليل يشرح طبيعة العمل فيه والمهارات المطلوبة والمسارات الممكنة.",
    readGuide: "اقرأ الدليل",
    items: {
      law: {
        name: "القانون",
        text: "تعرّف على المسارات والأدوار والمعارف العملية لمستقبل في مجال القانون.",
      },
      entrepreneurship: {
        name: "ريادة الأعمال",
        text: "تعرّف على الأفكار والمهارات والقرارات التي يقوم عليها بناء مشروع تجاري.",
      },
      "investment-banking-and-trading": {
        name: "الخدمات المصرفية الاستثمارية والتداول",
        text: "تعرّف على طبيعة العمل والمهارات والمسارات في الخدمات المصرفية الاستثمارية والتداول.",
      },
      "other-finance": {
        name: "المالية",
        text: "تعرّف على المسارات المهنية العديدة في القطاع المالي بمفهومه الواسع.",
      },
      tax: {
        name: "الضرائب",
        text: "تعرّف على كيف يدعم المتخصصون في الضرائب الأفراد والشركات والاقتصاد.",
      },
      economics: {
        name: "الاقتصاد",
        text: "تعرّف على كيف يفهم الاقتصاديون الخيارات والأسواق والسياسات العامة.",
      },
      operations: {
        name: "العمليات",
        text: "تعرّف على الأشخاص والأنظمة التي تحافظ على سير عمل المؤسسات بكفاءة.",
      },
    } satisfies Record<IndustrySlug, { name: string; text: string }>,
  },
  about: {
    title: "من نحن وكيف تشارك — فيوتشر وايز",
    description:
      "فيوتشر وايز مبادرة تعليمية يقودها طلاب في عُمان. تعرّف على رسالتنا وكيف يمكنك الانضمام إلينا أو التواصل معنا.",
    kicker: "من نحن",
    heading: "مبادرة يقودها طلاب، لطلاب عُمان",
    intro:
      "بدأت فيوتشر وايز من سؤال بسيط: كيف يختار الطالب مهنته وهو لا يعرف ما يحدث داخل كل قطاع؟ لذلك نجمع معرفة عملية وواضحة عن المهن والمال والحياة المستقلة، ونقدّمها بلغة يفهمها الطلاب.",
    missionHeading: "رسالتنا",
    mission: "أن يختار طلاب عُمان مهنهم عن وعي، وأن يكونوا مستعدين للحياة المستقلة.",
    joinHeading: "كيف تشارك",
    ways: [
      {
        title: "انضم إلى فيوتشر وايز",
        text: "أنشئ عضوية مجانية لتصلك أحدث الأدلة والمحتوى العملي وفرص المشاركة.",
        cta: "انضم الآن",
      },
      {
        title: "مجتمعنا على لينكدإن",
        text: "لديك سؤال عن مهنة أو قطاع؟ اطرحه في مجتمعنا على لينكدإن.",
        cta: "انضم إلى المجتمع",
      },
      {
        title: "للمعلمين والشركاء",
        text: "إذا كنت معلمًا أو مهنيًا أو مؤسسة وترغب في دعم الطلاب، فراسلنا عبر البريد الإلكتروني.",
        cta: "راسلنا",
      },
    ],
  },
  footer: {
    links: "روابط",
    privacy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
    pages: "صفحات القسم العربي",
    englishSite: "الموقع الإنجليزي",
    rights: "جميع الحقوق محفوظة.",
    disclaimer:
      "إخلاء مسؤولية: تقدّم فيوتشر وايز محتوى تعليميًا ومعلوماتيًا عامًا فقط، ولا تقدّم استشارات قانونية أو مالية أو استثمارية أو ضريبية أو مهنية أو غيرها. وفيوتشر وايز والمساهمون فيها ليسوا مهنيين مرخّصين. لا ينبغي الاعتماد على هذه المعلومات بديلًا عن المشورة المهنية المتخصصة، وعلى المستخدمين إجراء بحثهم الخاص وطلب التوجيه المهني المناسب قبل اتخاذ قرارات مهمة.",
  },
} as const;

/** The four Arabic pages, in menu order. */
export const arPages = [
  { to: "/ar", label: ar.nav.home, english: "/" },
  { to: "/ar/vision-2040", label: ar.nav.vision, english: "/about#vision-2040" },
  { to: "/ar/industries", label: ar.nav.industries, english: "/industry-resources" },
  { to: "/ar/about", label: ar.nav.about, english: "/about" },
] as const;

/** Is this path in the Arabic section? */
export function isArabicPath(pathname: string): boolean {
  return pathname === "/ar" || pathname.startsWith("/ar/");
}

/** The English page that matches an Arabic one (the language switch). */
export function englishFor(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/ar";
  return arPages.find((page) => page.to === clean)?.english ?? "/";
}

/** The Arabic page closest to an English one (the "العربية" link). */
export function arabicFor(pathname: string): string {
  if (pathname.startsWith("/industry-resources")) return "/ar/industries";
  if (pathname.startsWith("/about")) return "/ar/about";
  return "/ar";
}
