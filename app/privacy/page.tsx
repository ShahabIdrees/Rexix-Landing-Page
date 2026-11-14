import type { Metadata } from "next";
import { SiteNav } from "@/components/sections/site-nav";
import { SiteFooter } from "@/components/sections/site-footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Vouch",
  description:
    "How Vouch collects, uses, and protects your information.",
};

const LAST_UPDATED = "November 15, 2026";

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "Overview",
    body: [
      "Vouch (“we”, “us”) is a consumer review platform that helps people discover and evaluate products through real, photo-backed reviews. This Privacy Policy explains what information we collect, how we use it, and the choices you have.",
      `This policy applies to the Vouch website, mobile apps, and related services (collectively, the “Service”). It was last updated on ${LAST_UPDATED}.`,
    ],
  },
  {
    title: "Information we collect",
    body: [
      "Account information: when you create an account or join the waitlist or beta program, we collect your email address, name, and any details you choose to provide (such as your role or what you plan to use Vouch for).",
      "Content you create: reviews, photos, comments, ratings, and product interactions you submit are stored so we can operate the Service and show them to other users.",
      "Usage data: we automatically collect technical information such as device type, browser, pages visited, and approximate location derived from IP address.",
      "Communications: if you contact us for support, we keep the contents of that correspondence to respond and improve the Service.",
    ],
  },
  {
    title: "How we use your information",
    body: [
      "We use your information to provide and improve the Service, including personalizing your feed, ranking reviews, and verifying purchases where applicable.",
      "We use contact details to send transactional emails (such as beta invitations and account notices) and, with your consent, occasional product updates.",
      "We use aggregated, anonymized data to understand how the Service is used and to measure the effectiveness of reviews and recommendations.",
      "We may use your information to detect abuse, enforce our terms, and comply with legal obligations.",
    ],
  },
  {
    title: "Cookies and analytics",
    body: [
      "We use cookies and similar technologies to keep you signed in, remember preferences, and understand how the Service is used. You can control cookies through your browser settings, though some features may not work without them.",
      "We may use privacy-respecting analytics tools that do not build advertising profiles about you.",
    ],
  },
  {
    title: "Sharing of information",
    body: [
      "We do not sell your personal information. We share data only with service providers who help us operate the Service (such as hosting, email delivery, and analytics) under confidentiality obligations.",
      "Content you publish publicly — reviews, photos, and comments — is visible to other users by design. Please do not include sensitive personal information in public content.",
      "We may disclose information if required by law or to protect the rights, safety, or property of Vouch, our users, or the public.",
    ],
  },
  {
    title: "Data retention",
    body: [
      "We retain your information for as long as your account is active or as needed to provide the Service. If you delete your account, we delete or anonymize your personal data within a reasonable period, except where retention is required by law.",
      "Public reviews may remain visible in anonymized form after account deletion so product pages stay useful for other shoppers.",
    ],
  },
  {
    title: "Your rights and choices",
    body: [
      "You can access, correct, or delete your account information at any time from your account settings, or by contacting us.",
      "Depending on where you live, you may have additional rights under laws such as the GDPR or CCPA, including the right to export your data or object to certain processing. Contact us to exercise these rights.",
      "You can opt out of non-essential emails at any time using the unsubscribe link in those messages.",
    ],
  },
  {
    title: "Security",
    body: [
      "We use industry-standard safeguards such as encryption in transit and at rest, access controls, and monitoring to protect your information. No system is perfectly secure, but we work to reduce risk and respond quickly to incidents.",
    ],
  },
  {
    title: "Children’s privacy",
    body: [
      "The Service is not directed at children under 13 (or the minimum age required in your jurisdiction), and we do not knowingly collect personal information from them. If you believe a child has provided us data, contact us and we will delete it.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this Privacy Policy from time to time. We will post the revised version here and update the “last updated” date. For material changes, we may also notify you by email or in the app.",
    ],
  },
  {
    title: "Contact us",
    body: [
      "If you have questions about this policy or how we handle your data, reach us at privacy@vouch.app.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteNav />
      <main className="relative min-h-dvh overflow-hidden pt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[#070708]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[20%] -left-[10%] h-[60%] w-[55%] rounded-full bg-accent/[0.07] blur-3xl"
        />

        <article className="relative mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
          <header className="border-b border-white/10 pb-10">
            <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
              Legal
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm text-text-muted">
              Last updated: {LAST_UPDATED}
            </p>
          </header>

          <div className="mt-10 space-y-10">
            {SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="text-[15px] leading-relaxed text-text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
