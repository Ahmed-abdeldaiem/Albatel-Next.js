"use client";

import React, { useContext } from "react";
import Link from "next/link";
import { LanguageContext } from "../contexts/langContext";

const CONTACT = {
  email: "albatelcpa@albatelcpa.com",
  phone: "+966550554262",
  phoneDisplay: "+966 55 055 4262",
};

/* =========================================================
   Policy content — each section has an id (for the table of
   contents), a title and a body made of paragraphs / lists.
   ========================================================= */
const SECTIONS = [
  {
    id: "intro",
    title: { ar: "مقدمة ونطاق السياسة", en: "Introduction and Scope" },
    body: {
      ar: [
        "نحن في شركة الباتل وشركاؤه للاستشارات المهنية (محاسبون ومراجعون قانونيون) نحترم خصوصية زوّار موقعنا ونلتزم بحماية المعلومات التي يشاركونها معنا.",
        "توضّح هذه السياسة نوع المعلومات التي قد نتلقّاها عبر هذا الموقع، وكيف نستخدمها ونحميها. وتسري على جميع صفحات الموقع والنماذج المتاحة فيه.",
      ],
      en: [
        "At Al-Batel & Co. Professional Services (Certified Public Accountants), we respect the privacy of our website visitors and are committed to protecting the information they share with us.",
        "This policy explains what information we may receive through this website and how we use and protect it. It applies to all pages and forms on the website.",
      ],
    },
  },
  {
    id: "collect",
    title: { ar: "المعلومات التي نتلقّاها", en: "Information We Receive" },
    body: {
      ar: [
        "لا يتطلّب الموقع إنشاء حساب أو تسجيل دخول. ونتلقّى المعلومات فقط عندما تختار إرسالها إلينا عبر أحد النماذج، وتصلنا هذه الطلبات عبر البريد الإلكتروني:",
        {
          list: [
            "نموذج التواصل: الاسم، والبريد الإلكتروني، ورقم الجوال، والفرع المختار، ونص الرسالة.",
            "نموذج طلب عرض السعر: الاسم، واسم الشركة، والبريد الإلكتروني، ورقم الجوال، وتفاصيل الطلب.",
            "طلبات شراء المؤلفات: الاسم، والبريد الإلكتروني، ورقم الجوال، والمدينة، وعنوان التوصيل، والكمية المطلوبة.",
            "طلبات التوظيف: السيرة الذاتية وأي بيانات يرسلها المتقدّم إلى بريدنا الإلكتروني.",
          ],
        },
        "كما قد تُجمع بشكل تلقائي بيانات تصفّح عامة لا تحدّد هويتك الشخصية، مثل نوع الجهاز والمتصفّح والصفحات التي تمت زيارتها، وذلك لأغراض إحصائية تساعدنا على تحسين الموقع.",
      ],
      en: [
        "The website does not require you to create an account or sign in. We only receive information when you choose to send it to us through one of our forms, and these requests reach us by email:",
        {
          list: [
            "Contact form: name, email, mobile number, selected branch and your message.",
            "Request for proposal form: name, company name, email, mobile number and request details.",
            "Publication orders: name, email, mobile number, city, delivery address and quantity.",
            "Job applications: the CV and any details an applicant sends to our email.",
          ],
        },
        "General browsing data that does not identify you personally — such as device type, browser and pages visited — may also be collected automatically for statistical purposes that help us improve the website.",
      ],
    },
  },
  {
    id: "use",
    title: { ar: "أغراض استخدام المعلومات", en: "How We Use the Information" },
    body: {
      ar: [
        {
          list: [
            "الرد على استفساراتكم والتواصل معكم بخصوصها.",
            "إعداد عروض الأسعار وتقديم الخدمات المهنية المطلوبة.",
            "تنفيذ طلبات شراء المؤلفات وتوصيلها.",
            "دراسة طلبات التوظيف والتواصل مع المتقدّمين.",
            "تحسين محتوى الموقع وتجربة استخدامه.",
          ],
        },
        "لا نستخدم معلوماتكم لأي غرض آخر غير الغرض الذي أُرسلت من أجله.",
      ],
      en: [
        {
          list: [
            "Responding to your enquiries and following up with you.",
            "Preparing proposals and providing the professional services you request.",
            "Processing and delivering publication orders.",
            "Reviewing job applications and contacting applicants.",
            "Improving the website's content and user experience.",
          ],
        },
        "We do not use your information for any purpose other than the one it was sent for.",
      ],
    },
  },
  {
    id: "cookies",
    title: { ar: "ملفات تعريف الارتباط (الكوكيز)", en: "Cookies" },
    body: {
      ar: [
        "يستخدم الموقع ملفات تعريف ارتباط لأغراض إحصائية فقط، لفهم كيفية استخدام الزوّار للموقع وتحسين أدائه. ولا نستخدم ملفات تعريف ارتباط إعلانية أو لتتبّع الزوّار لأغراض تسويقية.",
        "يمكنكم التحكم في ملفات تعريف الارتباط أو تعطيلها من إعدادات المتصفّح، وسيظل الموقع متاحًا للتصفّح بشكل طبيعي.",
      ],
      en: [
        "The website uses cookies for statistical purposes only, to understand how visitors use the site and to improve its performance. We do not use advertising cookies or track visitors for marketing purposes.",
        "You can control or disable cookies in your browser settings, and the website will remain fully browsable.",
      ],
    },
  },
  {
    id: "sharing",
    title: { ar: "مشاركة المعلومات", en: "Sharing Information" },
    body: {
      ar: [
        "لا نبيع معلوماتكم ولا نؤجّرها ولا نتاجر بها. ونشاركها فقط مع الإدارة المسؤولة داخل الشركة عن تقديم الخدمة التي طلبتموها.",
      ],
      en: [
        "We do not sell, rent or trade your information. We share it only with the department within the company responsible for providing the service you requested.",
      ],
    },
  },
  {
    id: "retention",
    title: { ar: "مدة الاحتفاظ بالمعلومات", en: "How Long We Keep Information" },
    body: {
      ar: [
        {
          list: [
            "الاستفسارات وطلبات عروض الأسعار وطلبات الشراء: نحتفظ بها لمدة ثلاث (3) سنوات.",
            "السير الذاتية وطلبات التوظيف: نحتفظ بها لمدة سنة واحدة (1).",
          ],
        },
        "وبعد انتهاء هذه المدد يتم حذف المعلومات، ما لم تكن هناك علاقة تعاقدية قائمة تستلزم الاحتفاظ بها.",
      ],
      en: [
        {
          list: [
            "Enquiries, requests for proposal and orders: kept for three (3) years.",
            "CVs and job applications: kept for one (1) year.",
          ],
        },
        "After these periods the information is deleted, unless an ongoing contractual relationship requires us to keep it.",
      ],
    },
  },
  {
    id: "security",
    title: { ar: "حماية المعلومات", en: "Protecting Your Information" },
    body: {
      ar: [
        "نتّخذ إجراءات مناسبة لحماية المعلومات التي تصلنا، إذ يتم نقلها عبر اتصال آمن ومشفّر، ويقتصر الاطلاع عليها على الموظفين المعنيين بتقديم الخدمة. كما يلتزم فريقنا بمبادئ السرية المهنية التي تحكم مهنة المحاسبة والمراجعة.",
      ],
      en: [
        "We take appropriate measures to protect the information we receive. It is transmitted over a secure, encrypted connection, and access is limited to the staff involved in providing the service. Our team is also bound by the professional confidentiality principles that govern the accounting and auditing profession.",
      ],
    },
  },
  {
    id: "requests",
    title: { ar: "طلبات تعديل أو حذف معلوماتكم", en: "Updating or Deleting Your Information" },
    body: {
      ar: [
        "بما أن الموقع لا يحتوي على حسابات للمستخدمين، فإن المعلومات التي ترسلونها تصلنا ضمن طلبكم فقط. ويمكنكم في أي وقت التواصل معنا لطلب تصحيح هذه المعلومات أو حذفها، وسنعمل على تنفيذ طلبكم في أقرب وقت ممكن.",
      ],
      en: [
        "As the website has no user accounts, the information you send reaches us only as part of your request. You can contact us at any time to ask for this information to be corrected or deleted, and we will act on your request as soon as possible.",
      ],
    },
  },
  {
    id: "links",
    title: { ar: "الروابط الخارجية", en: "External Links" },
    body: {
      ar: [
        "قد يحتوي الموقع على روابط لمواقع ومنصات خارجية، مثل واتساب ومنصات التواصل الاجتماعي. وتخضع هذه المنصات لسياسات الخصوصية الخاصة بها، ولا نتحمّل مسؤولية محتواها أو طريقة تعاملها مع البيانات.",
      ],
      en: [
        "The website may contain links to external websites and platforms, such as WhatsApp and social media. These platforms are governed by their own privacy policies, and we are not responsible for their content or how they handle data.",
      ],
    },
  },
  {
    id: "changes",
    title: { ar: "التعديلات على السياسة", en: "Changes to This Policy" },
    body: {
      ar: [
        "قد نقوم بتحديث هذه السياسة من وقت لآخر. وسيتم نشر أي تعديل على هذه الصفحة مع تحديث تاريخ «آخر تحديث» الظاهر أعلاها.",
      ],
      en: [
        "We may update this policy from time to time. Any change will be posted on this page, and the “last updated” date at the top will be revised.",
      ],
    },
  },
];

const LAST_UPDATED = { ar: "10 ديسمبر 2026", en: "December 10, 2026" };

/* =========================================================
   Privacy Policy page — unified AR/EN.
   ========================================================= */
export default function PrivacyPolicy() {
  const { dir } = useContext(LanguageContext);
  const isRtl = dir === "rtl";
  const lang = isRtl ? "ar" : "en";

  const t = {
    eyebrow: isRtl ? "الخصوصية والثقة" : "Privacy & Trust",
    title: isRtl ? "سياسة الخصوصية" : "Privacy Policy",
    sub: isRtl
      ? "نوضّح هنا بشفافية كيف نتعامل مع المعلومات التي ترسلونها إلينا عبر موقعنا."
      : "A transparent look at how we handle the information you send us through our website.",
    updated: isRtl ? "آخر تحديث:" : "Last updated:",
    toc: isRtl ? "محتويات الصفحة" : "On this page",
    contactTitle: isRtl ? "تواصل معنا" : "Contact Us",
    contactSub: isRtl
      ? "لأي استفسار يخص هذه السياسة أو معلوماتكم، يسعدنا تواصلكم معنا:"
      : "For any question about this policy or your information, we're happy to hear from you:",
    email: isRtl ? "البريد الإلكتروني" : "Email",
    phone: isRtl ? "الجوال" : "Mobile",
    contactCta: isRtl ? "صفحة تواصل معنا" : "Contact page",
  };

  const tocItems = [
    ...SECTIONS.map((s) => ({ id: s.id, title: s.title[lang] })),
    { id: "contact", title: t.contactTitle },
  ];

  return (
    <main dir={dir} className="bg-slate-50 min-h-screen">
      {/* ================= HERO ================= */}
      <header className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-green-900 text-white">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35) 1px, transparent 1px), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.25) 1px, transparent 1px)",
            backgroundSize: "28px 28px, 34px 34px",
          }}
        />
        <div className="absolute -top-24 -end-24 w-72 h-72 rounded-full bg-green-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -start-24 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 pt-32 sm:pt-40 pb-14 sm:pb-20 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-green-200">
            <ShieldIcon className="w-4 h-4" />
            {t.eyebrow}
          </span>
          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t.title}
          </h1>
          <div className="mt-5 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-blue-400 via-green-400 to-blue-400" />
          <p className="mt-5 mx-auto max-w-2xl text-blue-100/85 text-sm sm:text-base lg:text-lg">
            {t.sub}
          </p>
          <p className="mt-6 inline-flex items-center gap-2 text-xs sm:text-sm text-blue-100/70">
            <span>{t.updated}</span>
            <span className="font-semibold text-white">{LAST_UPDATED[lang]}</span>
          </p>
        </div>
      </header>

      {/* ================= BODY ================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16 lg:grid lg:grid-cols-[260px_1fr] lg:gap-10">
        {/* Table of contents — collapsible on mobile, sticky on desktop */}
        <aside className="mb-8 lg:mb-0">
          <details className="group lg:hidden rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm">
            <summary className="flex items-center justify-between cursor-pointer list-none px-5 py-4 font-bold text-blue-950">
              {t.toc}
              <svg
                className="w-5 h-5 text-slate-500 transition-transform duration-300 group-open:rotate-180"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.06l3.71-3.83a.75.75 0 1 1 1.08 1.04l-4.25 4.39a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </summary>
            <TocList items={tocItems} className="px-3 pb-4" />
          </details>

          <nav
            aria-label={t.toc}
            className="hidden lg:block sticky top-28 rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm p-4"
          >
            <p className="px-2 pb-3 mb-2 border-b border-slate-100 text-sm font-bold text-blue-950">
              {t.toc}
            </p>
            <TocList items={tocItems} />
          </nav>
        </aside>

        {/* Sections */}
        <div className="space-y-5 sm:space-y-6">
          {SECTIONS.map((section, i) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="scroll-mt-28 rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm p-5 sm:p-7 hover:shadow-md transition-shadow duration-300"
            >
              <h2
                id={`${section.id}-title`}
                className="flex items-center gap-3 text-lg sm:text-xl font-bold text-blue-950"
              >
                <span className="shrink-0 inline-flex w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 text-white text-sm font-bold items-center justify-center shadow-md">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {section.title[lang]}
              </h2>
              <div className="mt-4 space-y-3 text-slate-600 text-sm sm:text-base leading-7 sm:leading-8">
                {section.body[lang].map((block, j) =>
                  typeof block === "string" ? (
                    <p key={j}>{block}</p>
                  ) : (
                    <ul key={j} className="space-y-2">
                      {block.list.map((item, k) => (
                        <li key={k} className="flex items-start gap-3">
                          <span className="mt-2.5 sm:mt-3 shrink-0 w-1.5 h-1.5 rounded-full bg-green-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </div>
            </section>
          ))}

          {/* Contact card */}
          <section
            id="contact"
            aria-labelledby="contact-title"
            className="scroll-mt-28 relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-green-900 text-white p-6 sm:p-8 shadow-lg"
          >
            <div className="absolute -top-16 -end-16 w-48 h-48 rounded-full bg-green-500/20 blur-3xl" />
            <h2
              id="contact-title"
              className="relative flex items-center gap-3 text-lg sm:text-xl font-bold"
            >
              <span className="shrink-0 inline-flex w-9 h-9 rounded-xl bg-white/15 text-sm font-bold items-center justify-center">
                {String(SECTIONS.length + 1).padStart(2, "0")}
              </span>
              {t.contactTitle}
            </h2>
            <p className="relative mt-3 text-blue-100/85 text-sm sm:text-base">
              {t.contactSub}
            </p>
            <div className="relative mt-5 grid sm:grid-cols-2 gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="rounded-xl bg-white/10 border border-white/15 px-4 py-3 hover:bg-white/15 transition-colors duration-300"
              >
                <span className="block text-xs text-blue-100/70">{t.email}</span>
                <span className="block font-semibold break-all" dir="ltr">
                  {CONTACT.email}
                </span>
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                className="rounded-xl bg-white/10 border border-white/15 px-4 py-3 hover:bg-white/15 transition-colors duration-300"
              >
                <span className="block text-xs text-blue-100/70">{t.phone}</span>
                <span className="block font-semibold" dir="ltr">
                  {CONTACT.phoneDisplay}
                </span>
              </a>
            </div>
            <Link
              href="/contact"
              className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-green-500 hover:bg-green-600 px-5 py-2.5 text-sm font-bold shadow-lg transition-colors duration-300"
            >
              {t.contactCta}
              <span aria-hidden="true">{isRtl ? "←" : "→"}</span>
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}

function TocList({ items, className = "" }) {
  return (
    <ol className={`space-y-1 ${className}`}>
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-800 transition-colors duration-200"
          >
            <span className="shrink-0 w-6 text-xs font-bold text-blue-600/70">
              {String(i + 1).padStart(2, "0")}
            </span>
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

function ShieldIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Zm3.094 8.016a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
