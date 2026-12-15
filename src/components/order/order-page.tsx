import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Globe,
  Megaphone,
  MessageCircle,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Zap,
} from "lucide-react";
import { ShowcaseFooter, ShowcaseHeader } from "@/components/showcase";
import type { Language, SectionId } from "@/components/showcase/types";
import { useCMS } from "@/lib/cms";
import {
  ORDER_CURRENCY,
  ORDER_FAQS,
  ORDER_SERVICES,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calcEstimate,
  defaultAnswers,
  formatMoney,
  type L,
  type OrderAnswers,
  type OrderService,
} from "@/lib/order-config";

const ICONS = {
  Globe,
  ShoppingCart,
  Smartphone,
  Share2,
  Megaphone,
} as const;

type Step = 1 | 2 | 3;

export function OrderPage({ initialLanguage }: { initialLanguage: Language }) {
  const { config } = useCMS();
  const navigate = useNavigate();
  const language = initialLanguage;
  const ar = language === "ar";
  const [darkMode, setDarkMode] = useState(true);

  const [step, setStep] = useState<Step>(1);
  const [service, setService] = useState<OrderService | null>(null);
  const [answers, setAnswers] = useState<OrderAnswers>({});
  const [budget, setBudget] = useState<L | null>(null);
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [nameError, setNameError] = useState(false);

  const tx = (l: L) => l[language];
  const t = (en: string, arabic: string) => (ar ? arabic : en);

  useEffect(() => {
    try {
      setDarkMode(localStorage.getItem("fusionxtech-theme") !== "light");
    } catch {
      // Keep the default theme when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    return () => document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = ar ? "rtl" : "ltr";
  }, [language, ar]);

  const estimate = useMemo(
    () => (service ? calcEstimate(service, answers) : null),
    [service, answers],
  );

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    try {
      localStorage.setItem("fusionxtech-theme", next ? "dark" : "light");
    } catch {
      // The switch still works without storage.
    }
  };

  const changeLanguage = () => {
    const next = ar ? "en" : "ar";
    try {
      localStorage.setItem("fusionxtech-language", next);
    } catch {
      // Navigation still switches the language without storage.
    }
    void navigate({ to: next === "ar" ? "/ar/order" : "/order" });
  };

  const navigateToSection = (id: SectionId) => {
    void navigate({ to: ar ? "/ar" : "/", hash: id });
  };

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  const scrollToForm = () => {
    document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const chooseService = (next: OrderService) => {
    if (service?.id !== next.id) {
      setService(next);
      setAnswers(defaultAnswers(next));
      setBudget(null);
    }
    setStep(2);
    scrollToForm();
  };

  const toggleOption = (questionId: string, optionId: string, type: "single" | "multi") => {
    setAnswers((current) => {
      const selected = current[questionId] ?? [];
      if (type === "single") return { ...current, [questionId]: [optionId] };
      return {
        ...current,
        [questionId]: selected.includes(optionId)
          ? selected.filter((id) => id !== optionId)
          : [...selected, optionId],
      };
    });
  };

  const goToStep = (next: Step) => {
    setStep(next);
    scrollToForm();
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!service) return;
    if (!name.trim()) {
      setNameError(true);
      return;
    }
    const message = buildWhatsAppMessage({
      service,
      answers,
      budget,
      notes,
      name,
      phone,
      business,
      language,
    });
    const url = buildWhatsAppUrl(message);
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setSentUrl(null);
    setService(null);
    setAnswers({});
    setBudget(null);
    setNotes("");
    setStep(1);
  };

  const Next = ar ? ArrowLeft : ArrowRight;
  const Back = ar ? ArrowRight : ArrowLeft;
  const cur = tx(ORDER_CURRENCY);

  const steps = [
    t("Choose service", "اختار الخدمة"),
    t("Details & budget", "التفاصيل والميزانية"),
    t("Send request", "ابعت الطلب"),
  ];

  return (
    <div className="site order-page" dir={ar ? "rtl" : "ltr"}>
      <ShowcaseHeader
        language={language}
        darkMode={darkMode}
        activeSection="order"
        onNavigate={navigateToSection}
        onToggleTheme={toggleTheme}
        onLanguageChange={changeLanguage}
      />
      <main>
        <section className="order-hero" aria-labelledby="order-title">
          <div className="section-inner">
            <p className="section-eyebrow">
              {t("Get a quote in under a minute", "اعرف السعر في أقل من دقيقة")}
            </p>
            <h1 id="order-title">
              {t(
                "Order a website, app, social media management or ads",
                "اطلب موقع أو تطبيق أو إدارة سوشيال ميديا أو إعلانات",
              )}
            </h1>
            <p className="order-hero-lead">
              {t(
                "Fusion X.tech is a software and digital marketing company in Egypt. Pick what you need, add a few details and see a rough price straight away — then send your request on WhatsApp.",
                "Fusion X.tech شركة برمجة وتسويق إلكتروني في مصر. اختار اللي محتاجه، اكتب تفاصيل بسيطة، وشوف السعر التقريبي فورًا — وبعدين ابعت طلبك على واتساب.",
              )}
            </p>
            <ul className="order-trust">
              <li>
                <Zap aria-hidden="true" />
                {t("Takes under a minute", "بياخد أقل من دقيقة")}
              </li>
              <li>
                <MessageCircle aria-hidden="true" />
                {t("Reply on WhatsApp", "الرد على واتساب")}
              </li>
              <li>
                <ShieldCheck aria-hidden="true" />
                {t("No commitment", "من غير أي التزام")}
              </li>
            </ul>
            <button type="button" className="order-hero-cta" onClick={scrollToForm}>
              {t("Start your request", "ابدأ طلبك")}
              <Next aria-hidden="true" />
            </button>
          </div>
        </section>

        <section
          className="order-wizard-section"
          id="order-form"
          aria-labelledby="order-form-title"
        >
          <div className="section-inner">
            <h2 id="order-form-title" className="order-h2">
              {t("Tell us what you need", "قولنا محتاج إيه")}
            </h2>

            <ol className="order-steps" aria-label={t("Progress", "خطوات الطلب")}>
              {steps.map((label, index) => {
                const n = (index + 1) as Step;
                const state = sentUrl || n < step ? "done" : n === step ? "current" : "todo";
                return (
                  <li key={label} data-state={state} aria-current={n === step ? "step" : undefined}>
                    <span className="order-step-dot">
                      {state === "done" ? <Check aria-hidden="true" /> : n}
                    </span>
                    <span className="order-step-label">{label}</span>
                  </li>
                );
              })}
            </ol>

            {sentUrl ? (
              <div className="order-card order-success" role="status" aria-live="polite">
                <div className="order-success-icon">
                  <Check aria-hidden="true" />
                </div>
                <h3>{t("Your request is ready on WhatsApp", "طلبك جاهز على واتساب")}</h3>
                <p>
                  {t(
                    "WhatsApp opened with your details. Press send there and our team will reply to you. Nothing is sent until you press send.",
                    "اتفتح واتساب برسالة فيها كل تفاصيلك. اضغط إرسال هناك وفريقنا هيرد عليك. مفيش حاجة بتتبعت غير لما تضغط إرسال.",
                  )}
                </p>
                <div className="order-actions">
                  <a
                    className="order-btn order-btn-wa"
                    href={sentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle aria-hidden="true" />
                    {t("Open WhatsApp again", "افتح واتساب تاني")}
                  </a>
                  <button type="button" className="order-btn order-btn-ghost" onClick={reset}>
                    {t("Make another request", "اعمل طلب تاني")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="order-layout">
                <div className="order-card">
                  {step === 1 && (
                    <div>
                      <h3 className="order-h3">{t("What do you need?", "محتاج إيه؟")}</h3>
                      <div className="order-service-grid">
                        {ORDER_SERVICES.map((item) => {
                          const Icon = ICONS[item.icon];
                          return (
                            <button
                              type="button"
                              key={item.id}
                              className="order-service"
                              data-selected={service?.id === item.id}
                              aria-pressed={service?.id === item.id}
                              onClick={() => chooseService(item)}
                            >
                              <span className="order-service-icon">
                                <Icon aria-hidden="true" />
                              </span>
                              <strong>{tx(item.title)}</strong>
                              <span>{tx(item.short)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 2 && service && (
                    <div>
                      <h3 className="order-h3">{tx(service.title)}</h3>
                      {service.questions.map((question) => (
                        <fieldset className="order-question" key={question.id}>
                          <legend>{tx(question.label)}</legend>
                          <div className="order-chips">
                            {question.options.map((option) => {
                              const selected = (answers[question.id] ?? []).includes(option.id);
                              return (
                                <button
                                  type="button"
                                  key={option.id}
                                  className="order-chip"
                                  data-selected={selected}
                                  aria-pressed={selected}
                                  onClick={() =>
                                    toggleOption(question.id, option.id, question.type)
                                  }
                                >
                                  {selected && <Check aria-hidden="true" />}
                                  <span>
                                    {tx(option.label)}
                                    {option.hint && <small>{tx(option.hint)}</small>}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>
                      ))}

                      <fieldset className="order-question">
                        <legend>{tx(service.budgetLabel)}</legend>
                        <div className="order-chips">
                          {service.budgets.map((option) => {
                            const selected = budget?.en === option.en;
                            return (
                              <button
                                type="button"
                                key={option.en}
                                className="order-chip"
                                data-selected={selected}
                                aria-pressed={selected}
                                onClick={() => setBudget(selected ? null : option)}
                              >
                                {selected && <Check aria-hidden="true" />}
                                <span>{tx(option)}</span>
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="order-question">
                        <label htmlFor="order-notes" className="order-legend">
                          {t(
                            "Anything else you want to tell us? (optional)",
                            "عايز تقولنا حاجة تانية؟ (اختياري)",
                          )}
                        </label>
                        <textarea
                          id="order-notes"
                          value={notes}
                          onChange={(event) => setNotes(event.target.value)}
                          maxLength={800}
                          rows={4}
                          placeholder={tx(service.notesPlaceholder)}
                        />
                      </div>

                      <div className="order-actions">
                        <button
                          type="button"
                          className="order-btn order-btn-ghost"
                          onClick={() => goToStep(1)}
                        >
                          <Back aria-hidden="true" />
                          {t("Back", "رجوع")}
                        </button>
                        <button type="button" className="order-btn" onClick={() => goToStep(3)}>
                          {t("Next", "التالي")}
                          <Next aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && service && (
                    <form onSubmit={submit} noValidate>
                      <h3 className="order-h3">
                        {t("Almost done — your details", "خلصنا تقريبًا — بياناتك")}
                      </h3>
                      <div className="order-fields">
                        <div>
                          <label htmlFor="order-name">{t("Your name", "اسمك")} *</label>
                          <input
                            id="order-name"
                            value={name}
                            onChange={(event) => {
                              setName(event.target.value);
                              setNameError(false);
                            }}
                            maxLength={80}
                            autoComplete="name"
                            aria-invalid={nameError}
                            aria-describedby={nameError ? "order-name-error" : undefined}
                            placeholder={t("Full name", "الاسم بالكامل")}
                          />
                          {nameError && (
                            <p id="order-name-error" className="order-error" role="alert">
                              {t("Please enter your name.", "من فضلك اكتب اسمك.")}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="order-phone">
                            {t("Another phone number (optional)", "رقم تاني للتواصل (اختياري)")}
                          </label>
                          <input
                            id="order-phone"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            maxLength={20}
                            inputMode="tel"
                            autoComplete="tel"
                            dir="ltr"
                            placeholder="01xxxxxxxxx"
                          />
                        </div>
                        <div className="order-field-wide">
                          <label htmlFor="order-business">
                            {t(
                              "Business / company name (optional)",
                              "اسم النشاط أو الشركة (اختياري)",
                            )}
                          </label>
                          <input
                            id="order-business"
                            value={business}
                            onChange={(event) => setBusiness(event.target.value)}
                            maxLength={100}
                            autoComplete="organization"
                          />
                        </div>
                      </div>
                      <p className="order-note">
                        {t(
                          "When you press the button, WhatsApp opens with your request already written. You just press send.",
                          "لما تدوس على الزرار هيتفتح واتساب والرسالة مكتوبة جاهزة، وإنت بس بتضغط إرسال.",
                        )}
                      </p>
                      <div className="order-actions">
                        <button
                          type="button"
                          className="order-btn order-btn-ghost"
                          onClick={() => goToStep(2)}
                        >
                          <Back aria-hidden="true" />
                          {t("Back", "رجوع")}
                        </button>
                        <button type="submit" className="order-btn order-btn-wa">
                          <MessageCircle aria-hidden="true" />
                          {t("Send request on WhatsApp", "ابعت الطلب على واتساب")}
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                <aside className="order-card order-estimate" aria-live="polite">
                  <h3 className="order-h3">{t("Your estimate", "تقديرك التقريبي")}</h3>
                  {service && estimate ? (
                    <>
                      <p className="order-estimate-service">{tx(service.title)}</p>
                      <p className="order-estimate-price" dir="ltr">
                        {formatMoney(estimate.min)} – {formatMoney(estimate.max)}
                        <span> {cur}</span>
                      </p>
                      <p className="order-estimate-unit">
                        {estimate.unit === "monthly"
                          ? t("per month (management fee)", "شهريًا (أتعاب الإدارة)")
                          : t("one-time", "مرة واحدة")}
                      </p>
                      {estimate.adSpend && (
                        <p className="order-estimate-extra">
                          {t(
                            "Ad budget paid to the platform:",
                            "ميزانية الإعلان نفسه (بتتدفع للمنصة):",
                          )}{" "}
                          <strong className="order-ltr">
                            {formatMoney(estimate.adSpend[0])} – {formatMoney(estimate.adSpend[1])}{" "}
                            {cur}
                          </strong>
                        </p>
                      )}
                      {budget && (
                        <p className="order-estimate-extra">
                          {t("Your budget:", "ميزانيتك:")} <strong>{tx(budget)}</strong>
                        </p>
                      )}
                      <p className="order-estimate-disclaimer">
                        {t(
                          "A rough range only. The final price is agreed after we understand the details.",
                          "سعر تقريبي فقط. السعر النهائي بيتحدد بعد ما نفهم التفاصيل.",
                        )}
                      </p>
                    </>
                  ) : (
                    <p className="order-estimate-empty">
                      {t(
                        "Choose a service and your estimate will appear here.",
                        "اختار الخدمة وهيظهرلك التقدير هنا.",
                      )}
                    </p>
                  )}
                  <p className="order-estimate-time">
                    <Clock aria-hidden="true" />
                    {t("We reply within working hours", "بنرد عليك في مواعيد العمل")}
                  </p>
                </aside>
              </div>
            )}
          </div>
        </section>

        <section className="order-services" aria-labelledby="order-services-title">
          <div className="section-inner">
            <h2 id="order-services-title" className="order-h2">
              {t("What we build and manage for you", "بنبني ونُدير لك إيه؟")}
            </h2>
            <div className="order-services-grid">
              {ORDER_SERVICES.map((item) => {
                const Icon = ICONS[item.icon];
                return (
                  <article key={item.id} className="order-info-card">
                    <span className="order-service-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <h3>{tx(item.title)}</h3>
                    <p>{tx(item.short)}</p>
                  </article>
                );
              })}
            </div>
            <p className="order-more">
              <Link to="/services">{t("See all our services", "شوف كل خدماتنا")}</Link>
              {" · "}
              <Link to="/projects">{t("Our projects", "أعمالنا")}</Link>
              {" · "}
              <Link to="/contact">{t("Contact us", "تواصل معانا")}</Link>
            </p>
          </div>
        </section>

        <section className="order-faq" aria-labelledby="order-faq-title">
          <div className="section-inner">
            <h2 id="order-faq-title" className="order-h2">
              {t("Frequently asked questions", "أسئلة شائعة")}
            </h2>
            <div className="order-faq-list">
              {ORDER_FAQS.map((item) => (
                <details key={item.q.en}>
                  <summary>{tx(item.q)}</summary>
                  <p>{tx(item.a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ShowcaseFooter
        language={language}
        logo={darkMode ? config.brand.whiteLogo : config.brand.logo}
        onBackToTop={backToTop}
      />
    </div>
  );
}
