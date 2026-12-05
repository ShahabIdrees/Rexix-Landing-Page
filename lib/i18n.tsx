"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Lang = "en" | "ur";

const STORAGE_KEY = "vouch-lang";

const en = {
  nav: {
    story: "Story",
    features: "Features",
    how: "How it works",
    join: "Join",
    earlyAccess: "Get early access",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    langLabel: "Language",
  },
  hero: {
    reviewsLive: "real reviews live",
    privateBeta: "Private beta · seats opening in waves",
    titleTop: "Know before",
    titleAccent: "you buy.",
    lines: [
      "You almost bought it.",
      "Then one honest review changed everything.",
    ],
    sub: "Photo-backed reviews from real people — not star spam. Scroll a feed that feels social, open a product, and decide with receipts.",
    ctaEarly: "Get early access",
    ctaStory: "See the story",
    stats: [
      { k: "Signal", v: "Over noise" },
      { k: "Photos", v: "Not fluff" },
      { k: "Brands", v: "Get clarity" },
    ],
  },
  cluster: {
    aria: "Vouch app preview on iPhone",
    frames: [
      { label: "Scroll the feed", alt: "Vouch home feed" },
      { label: "Read the conversation", alt: "Vouch review comments" },
      { label: "Decide with receipts", alt: "Vouch product details" },
    ],
    show: "Show",
  },
  story: {
    kicker: "The Vouch loop",
    title: "A story every shopper already knows",
    chapter: "Chapter",
    scrollHint: "Scroll to move through the loop",
    beats: [
      {
        label: "The almost-buy",
        title: "Marketing said yes. Your gut said wait.",
        body: "A perfect product page. Five-star widgets. Zero signal. You close the tab — again.",
        alt: "Vouch home feed of photo reviews",
      },
      {
        label: "The receipt",
        title: "Someone already lived with it.",
        body: "On Vouch, reviews come with photos, context, and the messy middle — heel linings, battery life, what support actually did.",
        alt: "Comments and replies on a Vouch review",
      },
      {
        label: "The call",
        title: "Buy smarter. Or walk away proud.",
        body: "Product pages roll ratings, photos, and conversation into one place — so the decision finally feels earned.",
        alt: "Vouch product details page",
      },
    ],
  },
  features: {
    kicker: "Why Vouch",
    title: "Built for the moment between curiosity and checkout",
    moments: [
      {
        kicker: "Proof",
        title: "Photos or it didn’t happen",
        body: "Reviews carry the wear, the unboxing, the three-week reality — not just a number.",
        alt: "Vouch review with comments",
      },
      {
        kicker: "Feed",
        title: "Discovery without the ad tax",
        body: "Scroll experiences the way you’d scroll friends — then jump into brands and products.",
        alt: "Vouch home feed",
      },
      {
        kicker: "Signal",
        title: "The crowd sorts the noise",
        body: "Likes, dislikes, and replies surface takes worth your time.",
        alt: "Vouch notifications",
      },
      {
        kicker: "Brands",
        title: "Clarity instead of guesswork",
        body: "Aggregated sentiment on product pages — so teams fix what hurts, not what they assume.",
        alt: "Vouch brand profile",
      },
    ],
  },
  how: {
    kicker: "How it works",
    title: "Three beats from “maybe” to “done”",
    steps: [
      {
        title: "Claim a seat",
        body: "Join early access — waitlist or beta. We open seats in small cohorts.",
        alt: "Vouch notifications",
      },
      {
        title: "Share what you lived",
        body: "Post photo reviews of products you own, or follow the feed for what to buy next.",
        alt: "Writing a review in Vouch",
      },
      {
        title: "Decide with receipts",
        body: "Product pages roll up ratings, photos, and conversation — no more tab archaeology.",
        alt: "Vouch product details",
      },
    ],
  },
  join: {
    kicker: "Early access",
    title: "Pick how you want in",
    sub: "One place to join — choose a quick notify, or apply for hands-on beta.",
    paths: {
      notify: {
        title: "Notify me",
        blurb: "Join the waitlist. We’ll email you when a seat opens.",
      },
      beta: {
        title: "Apply for beta",
        blurb: "Want in sooner? Tell us a bit more and we’ll review your request.",
      },
    },
    tablistLabel: "Access path",
    formLeadNotify: "email is enough. Name is optional.",
    formLeadBeta: "we review these in small cohorts.",
    formLeadNotifyTitle: "Notify me",
    formLeadBetaTitle: "Beta application",
    email: "Email",
    fullName: "Full name",
    nameOptional: "Name",
    optional: "(optional)",
    joiningAs: "I’m joining as",
    interests: { consumer: "Shopper", brand: "Brand", both: "Both" },
    company: "Company",
    whyVouch: "Why Vouch?",
    notePlaceholder: "What would you use Vouch for?",
    submittingNotify: "Joining…",
    submittingBeta: "Submitting…",
    submitNotify: "Join waitlist",
    submitBeta: "Submit beta request",
    successNotify: "You're on the waitlist. We'll email you when a spot opens.",
    successBeta: "Beta request received. We'll review and get back to you.",
    errorName: "Please add your name for a beta request.",
    errorGeneric: "Something went wrong",
  },
  footer: {
    tagline: "Honest product reviews for people who hate guessing.",
    features: "Features",
    story: "Story",
    earlyAccess: "Early access",
    privacy: "Privacy",
    rights: "All rights reserved.",
  },
  privacy: {
    legal: "Legal",
    title: "Privacy Policy",
    lastUpdated: "Last updated",
    sections: [
      {
        title: "Overview",
        body: [
          "Vouch (“we”, “us”) is a consumer review platform that helps people discover and evaluate products through real, photo-backed reviews. This Privacy Policy explains what information we collect, how we use it, and the choices you have.",
          "This policy applies to the Vouch website, mobile apps, and related services (collectively, the “Service”). It was last updated on LAST_UPDATED_DATE.",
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
    ],
  },
};

export type Dict = typeof en;

const ur: Dict = {
  nav: {
    story: "کہانی",
    features: "خصوصیات",
    how: "یہ کیسے کام کرتا ہے",
    join: "شمولیت",
    earlyAccess: "ابتدائی رسائی حاصل کریں",
    themeToLight: "لائٹ موڈ میں کریں",
    themeToDark: "ڈارک موڈ میں کریں",
    langLabel: "زبان",
  },
  hero: {
    reviewsLive: "اصلی جائزے لائیو ہیں",
    privateBeta: "نجی بیٹا · نشستیں بیچز میں کھل رہی ہیں",
    titleTop: "خریدنے سے پہلے",
    titleAccent: "جان لیں۔",
    lines: [
      "آپ نے تقریباً خرید لیا۔",
      "پھر ایک ایماندار جائزے نے سب کچھ بدل دیا۔",
    ],
    sub: "اصل لوگوں کی تصویروں کے ساتھ جائزے — صرف ستاروں کا اسپم نہیں۔ ایسے فیڈ پر سکرول کریں جو سوشل لگے، پروڈکٹ کھولیں، اور ثبوت کے ساتھ فیصلہ کریں۔",
    ctaEarly: "ابتدائی رسائی حاصل کریں",
    ctaStory: "کہانی دیکھیں",
    stats: [
      { k: "اشارہ", v: "شور سے بہتر" },
      { k: "تصاویر", v: "بیکار نہیں" },
      { k: "برانڈز", v: "وضاحت پائیں" },
    ],
  },
  cluster: {
    aria: "iPhone پر Vouch ایپ کا پیش منظر",
    frames: [
      { label: "فیڈ پر سکرول کریں", alt: "Vouch ہوم فیڈ" },
      { label: "بات چیت پڑھیں", alt: "Vouch جائزے پر تبصرے" },
      { label: "ثبوت کے ساتھ فیصلہ کریں", alt: "Vouch پروڈکٹ کی تفصیلات" },
    ],
    show: "دیکھائیں",
  },
  story: {
    kicker: "Vouch لوپ",
    title: "وہ کہانی جو ہر خریدار پہلے سے جانتا ہے",
    chapter: "باب",
    scrollHint: "لوپ میں آگے بڑھنے کے لیے سکرول کریں",
    beats: [
      {
        label: "تقریباً خریداری",
        title: "مارکیٹنگ نے ہاں کہا۔ آپ کا شعور انتظار کہہ رہا تھا۔",
        body: "پرفیکٹ پروڈکٹ پیج۔ پانچ ستارے۔ کوئی اصل اشارہ نہیں۔ آپ ٹیب بند کر دیتے ہیں — پھر سے۔",
        alt: "تصویری جائزوں کا Vouch ہوم فیڈ",
      },
      {
        label: "ثبوت",
        title: "کسی نے پہلے ہی اس کے ساتھ زندگی گزاری ہے۔",
        body: "Vouch پر جائزوں کے ساتھ تصاویر، پس منظر، اور اصل الجھیلی تفصیلات ہوتی ہیں — بیٹری کتنی چلی، سپورٹ نے اصل میں کیا کیا۔",
        alt: "Vouch جائزے پر تبصرے اور جوابات",
      },
      {
        label: "فیصلہ",
        title: "سمارت خریدیں۔ یا فخر سے واپس ہٹیں۔",
        body: "پروڈکٹ پیجز ریٹنگز، تصاویر اور گفتگو ایک جگہ جمع کرتے ہیں — فیصلہ بالآخر محنت سے کیا ہوا لگتا ہے۔",
        alt: "Vouch پروڈکٹ کی تفصیلات کا صفحہ",
      },
    ],
  },
  features: {
    kicker: "Vouch کیوں",
    title: "تجسس اور چیک آؤٹ کے درمیان کے لمحے کے لیے بنایا گیا",
    moments: [
      {
        kicker: "ثبوت",
        title: "تصاویر کے بغیر کچھ نہیں ہوا",
        body: "جائزوں میں اصل استعمال کی تصاویر ہوتی ہیں — صرف ایک نمبر نہیں۔",
        alt: "تبصروں والا Vouch جائزہ",
      },
      {
        kicker: "فیڈ",
        title: "اشتہاری ٹیکس کے بغیر دریافت",
        body: "دوستوں کی طرح فیڈ پر سکرول کریں — پھر برانڈز اور مصنوعات میں جائیں۔",
        alt: "Vouch ہوم فیڈ",
      },
      {
        kicker: "اشارہ",
        title: "بھیڑ شور کو الگ کرتی ہے",
        body: "پسند، ناپسند اور جوابات ان آراء کو سامنے لاتے ہیں جو آپ کے وقت کے قابل ہیں۔",
        alt: "Vouch اطلاعات",
      },
      {
        kicker: "برانڈز",
        title: "اندازے کی بجائے وضاحت",
        body: "پروڈکٹ پیجز پر مجموعی رائے — ٹیمیں اصل مسئلہ ٹھیک کریں، اندازے نہیں۔",
        alt: "Vouch برانڈ پروفائل",
      },
    ],
  },
  how: {
    kicker: "یہ کیسے کام کرتا ہے",
    title: "“شاید” سے “ہو گیا” تک تین مراحل",
    steps: [
      {
        title: "سیٹ حاصل کریں",
        body: "ابتدائی رسائی میں شامل ہوں — وٹ لسٹ یا بیٹا۔ ہم چھوٹے گروہوں میں نشستیں کھولتے ہیں۔",
        alt: "Vouch اطلاعات",
      },
      {
        title: "اپنے تجربے شیئر کریں",
        body: "اپنی مصنوعات کے تصویری جائزے لکھیں، یا اگلی خریداری کے لیے فیڈ دیکھیں۔",
        alt: "Vouch میں جائزہ لکھنا",
      },
      {
        title: "ثبوت کے ساتھ فیصلہ کریں",
        body: "پروڈکٹ پیجز ریٹنگز، تصاویر اور گفتگو جمع کرتے ہیں — مزید ٹیب تلاش نہیں۔",
        alt: "Vouch پروڈکٹ کی تفصیلات",
      },
    ],
  },
  join: {
    kicker: "ابتدائی رسائی",
    title: "اپنی پسند کا راستہ منتخب کریں",
    sub: "شمولیت کی ایک جگہ — فوری اطلاع منتخب کریں، یا عملی بیٹا کے لیے درخواست دیں۔",
    paths: {
      notify: {
        title: "مجھے مطلع کریں",
        blurb: "وائٹ لسٹ میں شامل ہوں۔ جب نشست کھلے گی ہم ای میل کریں گے۔",
      },
      beta: {
        title: "بیٹا کے لیے درخواست دیں",
        blurb: "جلدی آنا چاہتے ہیں؟ ہمیں تھوڑی معلومات دیں، ہم آپ کی درخواست کا جائزہ لیں گے۔",
      },
    },
    tablistLabel: "رسائی کا راستہ",
    formLeadNotify: "صرف ای میل کافی ہے۔ نام اختیاری ہے۔",
    formLeadBeta: "ہم ان کا چھوٹے گروہوں میں جائزہ لیتے ہیں۔",
    formLeadNotifyTitle: "مجھے مطلع کریں",
    formLeadBetaTitle: "بیٹا درخواست",
    email: "ای میل",
    fullName: "پورا نام",
    nameOptional: "نام",
    optional: "(اختیاری)",
    joiningAs: "میں شامل ہو رہا ہوں بطور",
    interests: { consumer: "خریدار", brand: "برانڈ", both: "دونوں" },
    company: "کمپنی",
    whyVouch: "Vouch کیوں؟",
    notePlaceholder: "آپ Vouch کس کام لیں گے؟",
    submittingNotify: "شامل کر رہے ہیں…",
    submittingBeta: "جمع کر رہے ہیں…",
    submitNotify: "وائٹ لسٹ میں شامل ہوں",
    submitBeta: "بیٹا درخواست جمع کریں",
    successNotify: "آپ وائٹ لسٹ میں ہیں۔ جب جگہ کھلے گی ہم ای میل کریں گے۔",
    successBeta: "بیٹا درخواست موصول ہوئی۔ ہم جائزہ لے کر واپس رابطہ کریں گے۔",
    errorName: "براہ کرم بیٹا درخواست کے لیے اپنا نام لکھیں۔",
    errorGeneric: "کچھ غلط ہو گیا",
  },
  footer: {
    tagline: "ایماندارانہ پروڈکٹ جائزے ان لوگوں کے لیے جو اندازہ لگانا ناپسند کرتے ہیں۔",
    features: "خصوصیات",
    story: "کہانی",
    earlyAccess: "ابتدائی رسائی",
    privacy: "رازداری",
    rights: "جملہ حقوق محفوظ ہیں۔",
  },
  privacy: {
    legal: "قانونی",
    title: "رازداری کی پالیسی",
    lastUpdated: "آخری اپڈیٹ",
    sections: [
      {
        title: "جائزہ",
        body: [
          "Vouch (“ہم”) ایک صارفین کا جائزہ پلیٹ فارم ہے جو لوگوں کو اصل تصویروں کے ساتھ جائزوں کے ذریعے مصنوعات دریافت کرنے اور جانچنے میں مدد دیتا ہے۔ یہ رازداری کی پالیسی بتاتی ہے کہ ہم کون سی معلومات جمع کرتے ہیں، انہیں کیسے استعمال کرتے ہیں، اور آپ کے پاس کیا اختیارات ہیں۔",
          "یہ پالیسی Vouch ویب سائٹ، موبائل ایپس اور متعلقہ خدمات (مجموعی طور پر “سروس”) پر لاگو ہوتی ہے۔ اس میں آخری اپڈیٹ LAST_UPDATED_DATE کو ہوا۔",
        ],
      },
      {
        title: "ہم جو معلومات جمع کرتے ہیں",
        body: [
          "اکاؤنٹ کی معلومات: جب آپ اکاؤنٹ بناتے ہیں یا وٹ لسٹ یا بیٹا پروگرام میں شامل ہوتے ہیں، تو ہم آپ کا ای میل پتہ، نام، اور آپ کی فراہم کردہ دیگر تفصیلات (جیسے آپ کا کردار یا آپ Vouch کس کام لیں گے) جمع کرتے ہیں۔",
          "آپ کا بنایا ہوا مواد: آپ کی جمع کردہ جائزے، تصاویر، تبصرے، ریٹنگز اور مصنوعات کے ساتھ آپ کے تعاملات محفوظ کیے جاتے ہیں تاکہ ہم سروس چلا سکیں اور انہیں دوسرے صارفین کو دکھا سکیں۔",
          "استعمال کا ڈیٹا: ہم خودکار طور پر تکنیکی معلومات جمع کرتے ہیں جیسے ڈیوائس کی قسم، براؤزر، دیکھے گئے صفحات، اور IP پتے سے ماخوذ تخمینی مقام۔",
          "رابطہ: اگر آپ سپورٹ کے لیے ہم سے رابطہ کرتے ہیں، تو ہم اس خط و کتابت کا مواد محفوظ رکھتے ہیں تاکہ جواب دے سکیں اور سروس بہتر بنا سکیں۔",
        ],
      },
      {
        title: "ہم آپ کی معلومات کیسے استعمال کرتے ہیں",
        body: [
          "ہم آپ کی معلومات سروس فراہم کرنے اور بہتر بنانے کے لیے استعمال کرتے ہیں، بشمول آپ کے فیڈ کی ذاتی نوعیت، جائزوں کی درجہ بندی، اور جہاں لاگو ہو خریداری کی تصدیق۔",
          "ہم رابطے کی تفصیلات سے لین دین کی ای میلیں (جیسے بیٹا دعوتیں اور اکاؤنٹ نوٹس) بھیجنے کے لیے استعمال کرتے ہیں اور، آپ کی منظوری سے، وقتاً فوقتاً پروڈکٹ اپڈیٹس۔",
          "ہم مجموعی اور گمنام ڈیٹا استعمال کرتے ہیں تاکہ سمجھ سکیں کہ سروس کیسے استعمال ہو رہی ہے اور جائزوں اور سفارشات کی تاثیر ناپ سکیں۔",
          "ہم غلط استعمال کا پتہ لگانے، اپنی شرائط نافذ کرنے اور قانونی تقاضوں کی تعمیل کے لیے آپ کی معلومات استعمال کر سکتے ہیں۔",
        ],
      },
      {
        title: "کوکیز اور تجزیات",
        body: [
          "ہم آپ کو سائن ان رکھنے، ترجیحات یاد رکھنے اور سمجھنے کے لیے کہ سروس کیسے استعمال ہو رہی ہے، کوکیز اور اسی جیسی ٹیکنالوجیز استعمال کرتے ہیں۔ آپ براؤزر کی ترتیبات کے ذریعے کوکیز کنٹرول کر سکتے ہیں، اگرچہ ان کے بغیر کچھ خصوصیات کام نہیں کر سکتیں۔",
          "ہم رازداری کا احترام کرنے والے تجزیاتی ٹولز استعمال کر سکتے ہیں جو آپ کے بارے میں اشتہاری پروفائل نہیں بناتے۔",
        ],
      },
      {
        title: "معلومات کا اشتراک",
        body: [
          "ہم آپ کی ذاتی معلومات نہیں بیچتے۔ ہم ڈیٹا صرف ان سروس فراہم کنندگان کے ساتھ شیئر کرتے ہیں جو رازداری کی ذمہ داریوں کے تحت ہماری سروس چلانے میں مدد دیتے ہیں (جیسے ہوسٹنگ، ای میل ترسیل، اور تجزیات)۔",
          "آپ جو مواد عوامی طور پر شائع کرتے ہیں — جائزے، تصاویر اور تبصرے — ڈیزائن کے مطابق دوسرے صارفین کو نظر آتے ہیں۔ براہ کرم عوامی مواد میں حساس ذاتی معلومات شامل نہ کریں۔",
          "قانون کے تقاضے یا Vouch، ہمارے صارفین یا عوام کے حقوق، حفاظت یا جائیداد کی حفاظت کے لیے ہم معلومات ظاہر کر سکتے ہیں۔",
        ],
      },
      {
        title: "ڈیٹا کی حفاظت",
        body: [
          "ہم آپ کی معلومات کی حفاظت کے لیے صنعت کے معیاری تحفظات جیسے منتقلی اور آرام میں خفیہ کاری، رسائی کنٹرول، اور نگرانی استعمال کرتے ہیں۔ کوئی بھی سسٹم مکمل محفوظ نہیں ہوتا، لیکن ہم خطرے کو کم کرنے اور واقعات کا تیزی سے جواب دینے کی کوشش کرتے ہیں۔",
        ],
      },
      {
        title: "ڈیٹا برقرار رکھنا",
        body: [
          "ہم آپ کی معلومات اتنی دیر تک رکھتے ہیں جب تک آپ کا اکاؤنٹ فعال ہے یا سروس فراہم کرنے کے لیے درکار ہو۔ اگر آپ اپنا اکاؤنٹ حذف کرتے ہیں، تو ہم معقول مدت میں آپ کا ذاتی ڈیٹا حذف یا گمنام کر دیتے ہیں، سوائے جہاں قانون کے مطابق رکھنا ضروری ہو۔",
          "عوامی جائزے اکاؤنٹ حذف ہونے کے بعد بھی گمنام شکل میں نظر آ سکتے ہیں تاکہ پروڈکٹ پیجز دوسرے خریداروں کے لیے مفید رہیں۔",
        ],
      },
      {
        title: "آپ کے حقوق اور اختیارات",
        body: [
          "آپ اپنے اکاؤنٹ کی معلومات کو کسی بھی وقت اپنی اکاؤنٹ ترتیبات سے یا ہم سے رابطہ کر کے دیکھ، درست یا حذف کر سکتے ہیں۔",
          "آپ کی رہائش کی جگہ کے حساب سے، آپ کو GDPR یا CCPA جیسے قوانین کے تحت اضافی حقوق مل سکتے ہیں، جن میں اپنا ڈیٹا برآمد کرنے یا بعض پروسیسنگ پر اعتراض کرنے کا حق شامل ہے۔ ان حقوق کے استعمال کے لیے ہم سے رابطہ کریں۔",
          "آپ ان پیغامات میں دی گئی منسوخی کے لنک کا استعمال کر کے کسی بھی وقت غیر ضروری ای میلوں سے باہر نکل سکتے ہیں۔",
        ],
      },
      {
        title: "بچوں کی رازداری",
        body: [
          "یہ سروس 13 سال سے کم عمر بچوں (یا آپ کے علاقے میں مقررہ کم از کم عمر) کے لیے نہیں ہے، اور ہم جان بوجھ کر ان سے ذاتی معلومات جمع نہیں کرتے۔ اگر آپ کو لگتا ہے کہ کسی بچے نے ہمیں ڈیٹا دیا ہے، تو ہم سے رابطہ کریں، ہم اسے حذف کر دیں گے۔",
        ],
      },
      {
        title: "اس پالیسی میں تبدیلیاں",
        body: [
          "ہم اس رازداری کی پالیسی کو وقتاً فوقتاً اپڈیٹ کر سکتے ہیں۔ ہم نظرثانی شدہ ورژن یہاں پوسٹ کریں گے اور “آخری اپڈیٹ” کی تاریخ بدلیں گے۔ اہم تبدیلیوں کے لیے ہم آپ کو ای میل یا ایپ میں بھی مطلع کر سکتے ہیں۔",
        ],
      },
      {
        title: "ہم سے رابطہ کریں",
        body: [
          "اگر آپ کو اس پالیسی یا ہم آپ کے ڈیٹا کو کیسے سنبھالتے ہیں اس بارے میں کوئی سوال ہے، تو ہم تک privacy@vouch.app پر پہنچیں۔",
        ],
      },
    ],
  },
};

const translations: Record<Lang, Dict> = { en, ur };

type I18nContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  dict: Dict;
};

const I18nContext = createContext<I18nContextValue>({
  lang: "en",
  setLang: () => {},
  dict: en,
});

const languageListeners = new Set<() => void>();

function getLanguageSnapshot(): Lang {
  if (typeof window === "undefined") return "en";

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ur" || stored === "en") return stored;
  } catch {}

  return document.documentElement.dataset.lang === "ur" ? "ur" : "en";
}

function getServerLanguageSnapshot(): Lang {
  return "en";
}

function subscribeToLanguage(listener: () => void) {
  languageListeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    languageListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function notifyLanguageListeners() {
  languageListeners.forEach((listener) => listener());
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ur" ? "rtl" : "ltr";
    notifyLanguageListeners();
  }, []);

  return (
    <I18nContext.Provider value={{ lang, setLang, dict: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
