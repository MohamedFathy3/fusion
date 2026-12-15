/**
 * Service-request page configuration (bilingual).
 * Prices are rough ranges in Egyptian pounds — edit the numbers here and the
 * page, the estimate and the WhatsApp message update automatically.
 */
import type { Language } from "@/components/showcase/types";

export type L = { en: string; ar: string };
export type Range = [number, number];

export const ORDER_WHATSAPP = "01064621943";
export const ORDER_CURRENCY: L = { en: "EGP", ar: "ج.م" };

export interface OrderOption {
  id: string;
  label: L;
  hint?: L;
  /** Extra rough cost added to the estimate. */
  add?: Range;
  /** Ads only: the monthly ad budget paid to the ad platform. */
  spend?: Range;
}

export interface OrderQuestion {
  id: string;
  label: L;
  type: "single" | "multi";
  options: OrderOption[];
}

export type OrderServiceId = "brochure" | "service-site" | "app" | "social" | "ads";

export interface OrderService {
  id: OrderServiceId;
  title: L;
  short: L;
  /** lucide icon name, resolved in the component. */
  icon: "Globe" | "ShoppingCart" | "Smartphone" | "Share2" | "Megaphone";
  unit: "once" | "monthly";
  base: Range;
  questions: OrderQuestion[];
  budgetLabel: L;
  budgets: L[];
  notesPlaceholder: L;
}

const l = (en: string, ar: string): L => ({ en, ar });

export const ORDER_SERVICES: OrderService[] = [
  {
    id: "brochure",
    title: l("Company website", "موقع تعريفي"),
    short: l(
      "A fast, professional website that presents your business and brings you enquiries.",
      "موقع سريع واحترافي يعرّف الناس بنشاطك ويجيبلك عملاء.",
    ),
    icon: "Globe",
    unit: "once",
    base: [3000, 8000],
    questions: [
      {
        id: "pages",
        label: l("How many pages?", "كام صفحة تقريبًا؟"),
        type: "single",
        options: [
          { id: "p1", label: l("1 – 5 pages", "من 1 لـ 5 صفحات") },
          { id: "p2", label: l("6 – 10 pages", "من 6 لـ 10 صفحات"), add: [2000, 4000] },
          { id: "p3", label: l("More than 10", "أكتر من 10 صفحات"), add: [4000, 8000] },
        ],
      },
      {
        id: "lang",
        label: l("Website language", "لغة الموقع"),
        type: "single",
        options: [
          { id: "ar", label: l("Arabic", "عربي") },
          { id: "arEn", label: l("Arabic + English", "عربي + إنجليزي"), add: [1000, 2500] },
        ],
      },
      {
        id: "extras",
        label: l("Extras (optional)", "إضافات (اختياري)"),
        type: "multi",
        options: [
          { id: "logo", label: l("Logo design", "تصميم لوجو"), add: [1000, 3000] },
          {
            id: "hosting",
            label: l("Domain + 1-year hosting", "دومين + استضافة سنة"),
            add: [1000, 2500],
          },
          { id: "seo", label: l("Advanced SEO", "SEO متقدم"), add: [2000, 5000] },
          { id: "copy", label: l("Content writing", "كتابة المحتوى"), add: [1500, 4000] },
        ],
      },
    ],
    budgetLabel: l("What would you like to spend?", "تحب تدفع كام تقريبًا؟"),
    budgets: [
      l("Under 5,000 EGP", "أقل من 5,000 ج.م"),
      l("5,000 – 10,000 EGP", "5,000 – 10,000 ج.م"),
      l("10,000 – 20,000 EGP", "10,000 – 20,000 ج.م"),
      l("Over 20,000 EGP", "أكتر من 20,000 ج.م"),
      l("Not sure — suggest one", "مش عارف – اقترحوا عليّ"),
    ],
    notesPlaceholder: l(
      "Tell us about your business and what the website should do…",
      "اكتب نشاطك واللي عايزه في الموقع (معرض أعمال، فورم تواصل، خريطة…)",
    ),
  },
  {
    id: "service-site",
    title: l("Service website / online store", "موقع خدمي / متجر إلكتروني"),
    short: l(
      "Bookings, orders, online payment or an admin dashboard to run your business.",
      "حجز أو طلبات أو دفع أونلاين أو لوحة تحكم لإدارة شغلك.",
    ),
    icon: "ShoppingCart",
    unit: "once",
    base: [8000, 20000],
    questions: [
      {
        id: "kind",
        label: l("Type of website", "نوع الموقع"),
        type: "single",
        options: [
          { id: "store", label: l("Online store", "متجر إلكتروني") },
          {
            id: "booking",
            label: l("Bookings & appointments", "حجوزات ومواعيد"),
            add: [-2000, 2000],
          },
          {
            id: "platform",
            label: l("Custom platform / system", "نظام أو منصة مخصصة"),
            add: [8000, 30000],
          },
        ],
      },
      {
        id: "features",
        label: l("What should it do?", "عايزه يعمل إيه؟"),
        type: "multi",
        options: [
          { id: "pay", label: l("Online payment", "دفع أونلاين"), add: [2000, 5000] },
          { id: "admin", label: l("Admin dashboard", "لوحة تحكم"), add: [2000, 6000] },
          { id: "accounts", label: l("Customer accounts", "حسابات للعملاء"), add: [2000, 5000] },
          { id: "shipping", label: l("Shipping integration", "ربط شركات شحن"), add: [1500, 4000] },
          { id: "bilingual", label: l("Arabic + English", "عربي + إنجليزي"), add: [1500, 4000] },
        ],
      },
    ],
    budgetLabel: l("What budget suits you?", "الميزانية اللي تناسبك"),
    budgets: [
      l("Under 10,000 EGP", "أقل من 10,000 ج.م"),
      l("10,000 – 25,000 EGP", "10,000 – 25,000 ج.م"),
      l("25,000 – 50,000 EGP", "25,000 – 50,000 ج.م"),
      l("Over 50,000 EGP", "أكتر من 50,000 ج.م"),
      l("Not sure — suggest one", "مش عارف – اقترحوا عليّ"),
    ],
    notesPlaceholder: l(
      "Describe your idea and what the website needs to do…",
      "اشرح فكرة الموقع واللي عايزه يعمله بالتفصيل…",
    ),
  },
  {
    id: "app",
    title: l("Mobile app", "تطبيق موبايل"),
    short: l(
      "Android and iOS apps with a modern design and fast performance.",
      "تطبيق أندرويد و iOS بتصميم حديث وأداء سريع.",
    ),
    icon: "Smartphone",
    unit: "once",
    base: [20000, 45000],
    questions: [
      {
        id: "platform",
        label: l("Which platform?", "على أنهي نظام؟"),
        type: "single",
        options: [
          { id: "android", label: l("Android", "أندرويد") },
          { id: "ios", label: l("iPhone (iOS)", "آيفون (iOS)"), add: [3000, 8000] },
          { id: "both", label: l("Both", "الاتنين"), add: [10000, 30000] },
        ],
      },
      {
        id: "features",
        label: l("What does the app need?", "التطبيق محتاج إيه؟"),
        type: "multi",
        options: [
          { id: "login", label: l("Accounts & login", "حسابات وتسجيل دخول"), add: [2000, 5000] },
          { id: "pay", label: l("Online payment", "دفع أونلاين"), add: [3000, 7000] },
          { id: "push", label: l("Notifications", "إشعارات"), add: [1500, 4000] },
          { id: "admin", label: l("Admin dashboard", "لوحة تحكم"), add: [5000, 12000] },
          { id: "maps", label: l("Maps & tracking", "خرائط وتتبع"), add: [4000, 10000] },
        ],
      },
    ],
    budgetLabel: l("What budget suits you?", "الميزانية اللي تناسبك"),
    budgets: [
      l("Under 25,000 EGP", "أقل من 25,000 ج.م"),
      l("25,000 – 60,000 EGP", "25,000 – 60,000 ج.م"),
      l("60,000 – 120,000 EGP", "60,000 – 120,000 ج.م"),
      l("Over 120,000 EGP", "أكتر من 120,000 ج.م"),
      l("Not sure — suggest one", "مش عارف – اقترحوا عليّ"),
    ],
    notesPlaceholder: l(
      "Describe your app idea and what it should do…",
      "اشرح فكرة التطبيق واللي عايزه يعمله…",
    ),
  },
  {
    id: "social",
    title: l("Social media management", "إدارة سوشيال ميديا"),
    short: l(
      "From scratch: identity, pages, content, designs and a steady posting schedule.",
      "من الصفر: هوية وصفحات ومحتوى وتصميمات ونشر منتظم.",
    ),
    icon: "Share2",
    unit: "monthly",
    base: [2500, 4000],
    questions: [
      {
        id: "start",
        label: l("Where are you now?", "وضعك دلوقتي"),
        type: "single",
        options: [
          {
            id: "scratch",
            label: l("From scratch (no pages yet)", "من الصفر (مفيش صفحات)"),
            hint: l("We set up the identity and pages", "بنجهز الهوية والصفحات"),
            add: [1500, 4000],
          },
          { id: "existing", label: l("I already have pages", "عندي صفحات شغالة") },
        ],
      },
      {
        id: "platforms",
        label: l("Which platforms?", "على أنهي منصات؟"),
        type: "multi",
        options: [
          { id: "fb", label: l("Facebook", "فيسبوك") },
          { id: "ig", label: l("Instagram", "إنستجرام") },
          { id: "tt", label: l("TikTok", "تيك توك"), add: [800, 1500] },
          { id: "li", label: l("LinkedIn", "لينكدإن"), add: [800, 1500] },
          { id: "yt", label: l("YouTube", "يوتيوب"), add: [1500, 3000] },
        ],
      },
      {
        id: "posts",
        label: l("Posts per month", "كام بوست في الشهر؟"),
        type: "single",
        options: [
          { id: "12", label: l("12 posts", "12 بوست") },
          { id: "20", label: l("20 posts", "20 بوست"), add: [1000, 2000] },
          { id: "30", label: l("30 posts (daily)", "30 بوست (يوميًا)"), add: [2500, 5000] },
        ],
      },
      {
        id: "extras",
        label: l("Extras (optional)", "إضافات (اختياري)"),
        type: "multi",
        options: [
          { id: "reels", label: l("Reels / short videos", "فيديوهات ريلز"), add: [1500, 4000] },
          { id: "shoot", label: l("Professional shooting", "تصوير احترافي"), add: [2000, 6000] },
          {
            id: "inbox",
            label: l("Reply to messages & comments", "رد على الرسايل والتعليقات"),
            add: [1500, 3500],
          },
        ],
      },
    ],
    budgetLabel: l("What would you like to pay per month?", "تحب تدفع كام في الشهر؟"),
    budgets: [
      l("Under 3,000 EGP", "أقل من 3,000 ج.م"),
      l("3,000 – 6,000 EGP", "3,000 – 6,000 ج.م"),
      l("6,000 – 10,000 EGP", "6,000 – 10,000 ج.م"),
      l("Over 10,000 EGP", "أكتر من 10,000 ج.م"),
      l("Not sure — suggest one", "مش عارف – اقترحوا عليّ"),
    ],
    notesPlaceholder: l(
      "Tell us about your business and the audience you want to reach…",
      "اكتب نشاطك والجمهور اللي عايز توصله…",
    ),
  },
  {
    id: "ads",
    title: l("Paid ads only", "إعلانات ممولة فقط"),
    short: l(
      "Facebook, Instagram, TikTok and Google campaigns with measurable results.",
      "حملات فيسبوك وإنستجرام وتيك توك وجوجل بنتايج قابلة للقياس.",
    ),
    icon: "Megaphone",
    unit: "monthly",
    base: [1500, 2500],
    questions: [
      {
        id: "platforms",
        label: l("Which ad platforms?", "الإعلان على أنهي منصة؟"),
        type: "multi",
        options: [
          { id: "meta", label: l("Facebook + Instagram", "فيسبوك + إنستجرام") },
          { id: "tt", label: l("TikTok", "تيك توك"), add: [500, 1000] },
          { id: "google", label: l("Google Ads", "إعلانات جوجل"), add: [800, 1500] },
        ],
      },
      {
        id: "goal",
        label: l("What is your goal?", "هدفك إيه؟"),
        type: "single",
        options: [
          { id: "leads", label: l("Messages & leads", "رسايل وعملاء") },
          { id: "sales", label: l("Sales", "مبيعات") },
          { id: "reach", label: l("Awareness & reach", "انتشار ووعي") },
        ],
      },
      {
        id: "spend",
        label: l(
          "How much will you spend on the ads themselves each month?",
          "هتدفع كام في الإعلان نفسه كل شهر؟",
        ),
        type: "single",
        options: [
          { id: "s1", label: l("Under 3,000 EGP", "أقل من 3,000 ج.م"), spend: [1500, 3000] },
          { id: "s2", label: l("3,000 – 10,000 EGP", "3,000 – 10,000 ج.م"), spend: [3000, 10000] },
          {
            id: "s3",
            label: l("10,000 – 30,000 EGP", "10,000 – 30,000 ج.م"),
            spend: [10000, 30000],
          },
          { id: "s4", label: l("Over 30,000 EGP", "أكتر من 30,000 ج.م"), spend: [30000, 60000] },
        ],
      },
    ],
    budgetLabel: l(
      "What would you pay for managing the campaigns?",
      "تحب تدفع كام مقابل إدارة الحملات؟",
    ),
    budgets: [
      l("Under 2,000 EGP", "أقل من 2,000 ج.م"),
      l("2,000 – 4,000 EGP", "2,000 – 4,000 ج.م"),
      l("Over 4,000 EGP", "أكتر من 4,000 ج.م"),
      l("Not sure — suggest one", "مش عارف – اقترحوا عليّ"),
    ],
    notesPlaceholder: l(
      "Tell us about your business and what you want to advertise…",
      "اكتب نشاطك والمنتج أو الخدمة اللي هتعلن عنها…",
    ),
  },
];

export type OrderAnswers = Record<string, string[]>;

export interface OrderEstimate {
  min: number;
  max: number;
  unit: "once" | "monthly";
  /** Ads: the platform ad budget is paid separately to Meta/TikTok/Google. */
  adSpend?: Range | undefined;
}

export function calcEstimate(service: OrderService, answers: OrderAnswers): OrderEstimate {
  let min = service.base[0];
  let max = service.base[1];
  let adSpend: Range | undefined;

  for (const question of service.questions) {
    for (const id of answers[question.id] ?? []) {
      const option = question.options.find((o) => o.id === id);
      if (!option) continue;
      if (option.add) {
        min += option.add[0];
        max += option.add[1];
      }
      if (option.spend) adSpend = option.spend;
    }
  }

  // Campaign management fee grows with the ad budget (roughly 10–15%).
  if (service.id === "ads" && adSpend) {
    min = Math.max(min, Math.round(adSpend[0] * 0.1));
    max = Math.max(max, Math.round(adSpend[1] * 0.15));
  }

  min = Math.max(min, 0);
  return { min, max: Math.max(max, min), unit: service.unit, adSpend };
}

/** Pre-selects the first option of every single-choice question so the estimate is useful at once. */
export function defaultAnswers(service: OrderService): OrderAnswers {
  const answers: OrderAnswers = {};
  for (const question of service.questions) {
    if (question.type === "single" || question.id === "platforms") {
      const first = question.options[0];
      if (first) answers[question.id] = [first.id];
    }
  }
  return answers;
}

export const formatMoney = (n: number) => n.toLocaleString("en-US");

export interface OrderDraft {
  service: OrderService;
  answers: OrderAnswers;
  budget: L | null;
  notes: string;
  name: string;
  phone: string;
  business: string;
  language: Language;
}

/** The WhatsApp message is always written in Arabic because the receiving team reads Arabic. */
export function buildWhatsAppMessage(d: OrderDraft): string {
  const est = calcEstimate(d.service, d.answers);
  const cur = ORDER_CURRENCY.ar;
  const lines: string[] = ["طلب خدمة جديد من موقع Fusion X.tech", "", `الاسم: ${d.name.trim()}`];
  if (d.phone.trim()) lines.push(`رقم للتواصل: ${d.phone.trim()}`);
  if (d.business.trim()) lines.push(`النشاط / الشركة: ${d.business.trim()}`);
  lines.push("", `الخدمة: ${d.service.title.ar}`);

  for (const question of d.service.questions) {
    const picked = (d.answers[question.id] ?? [])
      .map((id) => question.options.find((o) => o.id === id)?.label.ar)
      .filter(Boolean);
    if (picked.length) lines.push(`- ${question.label.ar}: ${picked.join("، ")}`);
  }

  if (d.budget) lines.push(`- ${d.service.budgetLabel.ar}: ${d.budget.ar}`);
  lines.push(
    `- التقدير التقريبي: ${formatMoney(est.min)} – ${formatMoney(est.max)} ${cur}${
      est.unit === "monthly" ? " / شهريًا" : ""
    }`,
  );
  if (est.adSpend) {
    lines.push(
      `- ميزانية الإعلان نفسه: ${formatMoney(est.adSpend[0])} – ${formatMoney(est.adSpend[1])} ${cur} / شهريًا`,
    );
  }
  if (d.notes.trim()) lines.push("", `تفاصيل إضافية: ${d.notes.trim()}`);
  lines.push("", `لغة الصفحة: ${d.language === "ar" ? "العربية" : "الإنجليزية"}`);
  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  let digits = ORDER_WHATSAPP.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `20${digits.slice(1)}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface OrderFaq {
  q: L;
  a: L;
}

export const ORDER_FAQS: OrderFaq[] = [
  {
    q: l("How much does a company website cost?", "بكام تصميم موقع تعريفي؟"),
    a: l(
      "A company website starts at roughly 3,000 EGP and grows with the number of pages, languages and extras such as a logo or advanced SEO. Pick what you need above and the estimate updates instantly.",
      "الموقع التعريفي بيبدأ تقريبًا من 3,000 جنيه ويزيد حسب عدد الصفحات واللغات والإضافات زي اللوجو وSEO. اختار اللي محتاجه فوق وهتشوف السعر التقريبي فورًا.",
    ),
  },
  {
    q: l(
      "What is the difference between a company website and a service website or store?",
      "إيه الفرق بين الموقع التعريفي والموقع الخدمي أو المتجر؟",
    ),
    a: l(
      "A company website presents your business and sends visitors to you. A service website or online store adds bookings, orders, online payment or an admin dashboard, so it costs more.",
      "الموقع التعريفي بيعرّف الناس بنشاطك وبيوصّلهم ليك. الموقع الخدمي أو المتجر فيه حجز أو طلبات أو دفع أونلاين أو لوحة تحكم لإدارة الشغل، علشان كده تكلفته أعلى.",
    ),
  },
  {
    q: l("Can you manage my social media from scratch?", "هل بتعملوا إدارة سوشيال ميديا من الصفر؟"),
    a: l(
      "Yes. We set up the identity and pages, plan the content, design the posts and publish on a steady schedule, with the number of posts and platforms chosen to fit your business.",
      "أيوه. بنجهز الهوية والصفحات والمحتوى والتصميمات والنشر المنتظم، وبنحدد معاك عدد البوستات والمنصات المناسبة لنشاطك.",
    ),
  },
  {
    q: l("Can I order paid ads only?", "أقدر أطلب إعلانات ممولة بس من غير إدارة صفحات؟"),
    a: l(
      "Of course. Choose the platform, your goal and the monthly ad budget you want to spend; we build, monitor and optimise the campaigns. The ad budget itself is paid to the ad platform.",
      "طبعًا. بتحدد المنصة وهدفك وميزانية الإعلان الشهرية، وإحنا بنجهز الحملات ونتابعها ونحسّنها. ميزانية الإعلان نفسه بتتدفع لمنصة الإعلان.",
    ),
  },
  {
    q: l("Do you build apps for both Android and iPhone?", "بتعملوا تطبيقات لأندرويد وآيفون؟"),
    a: l(
      "Yes — Android, iOS or both, with a modern design, fast performance and an admin dashboard if you need one.",
      "أيوه، لأندرويد أو iOS أو الاتنين مع بعض، بتصميم حديث وأداء سريع، ومع لوحة تحكم لو محتاجها.",
    ),
  },
  {
    q: l(
      "How will I get a reply after sending my request?",
      "إزاي بيوصلني الرد بعد ما أبعت الطلب؟",
    ),
    a: l(
      "When you finish the request, WhatsApp opens with a ready message containing all your details. Our team replies to you directly in that chat.",
      "بعد ما تكمل الطلب بيتفتح واتساب برسالة جاهزة فيها كل تفاصيلك، وفريقنا بيرد عليك مباشرة على نفس المحادثة.",
    ),
  },
  {
    q: l("Is the estimated price final?", "السعر اللي بيظهر نهائي؟"),
    a: l(
      "No, it is a rough range to help you plan your budget. The final price is agreed with you after we understand the details.",
      "ده سعر تقريبي بيساعدك تعرف الميزانية. السعر النهائي بيتحدد بعد ما نفهم التفاصيل ونتفق عليها معاك.",
    ),
  },
];

export const ORDER_SEO: Record<Language, { title: string; description: string }> = {
  en: {
    title: "Order a Website, App, Social Media Management & Ads | Fusion X.tech",
    description:
      "Choose your service and get a rough price in under a minute: company websites, online stores, mobile apps, social media management from scratch and paid ads in Egypt. Send your request on WhatsApp.",
  },
  ar: {
    title: "اطلب تصميم موقع أو تطبيق أو إدارة سوشيال ميديا وإعلانات | Fusion X.tech",
    description:
      "شركة برمجة وتسويق إلكتروني في مصر: اختار خدمتك واعرف السعر التقريبي في أقل من دقيقة — تصميم مواقع تعريفية ومتاجر إلكترونية، برمجة تطبيقات موبايل، إدارة سوشيال ميديا من الصفر وإعلانات ممولة. وابعت طلبك على واتساب.",
  },
};
