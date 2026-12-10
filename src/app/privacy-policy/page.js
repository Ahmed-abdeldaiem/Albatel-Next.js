import PrivacyPolicy from "./PrivacyPolicy";

const titleAr = "سياسة الخصوصية | الباتل وشركاؤه للاستشارات المهنية";
const descAr =
  "تعرّف على كيفية تعامل الباتل وشركاؤه مع البيانات التي ترسلها عبر نماذج الموقع، وأغراض استخدامها ومدة الاحتفاظ بها وكيفية حمايتها.";
const titleEn = "Privacy Policy | Al-Batel & Co. Professional Services";
const descEn =
  "Learn how Al-Batel & Co. handles the information you send through our website forms, why we use it, how long we keep it and how we protect it.";

export const metadata = {
  title: titleAr,
  description: descAr,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: titleEn,
    description: descEn,
    url: "https://www.albatelcpa.com/privacy-policy",
    type: "website",
    images: [
      {
        url: "https://www.albatelcpa.com/BatelLogo1.png",
        width: 800,
        height: 600,
        alt: "الباتل محاسبون ومراجعون قانونيون logo",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titleEn,
    description: descEn,
    images: ["https://www.albatelcpa.com/BatelLogo1.png"],
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
