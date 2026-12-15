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
    problem: "Why Vouch",
    how: "How it works",
    features: "Features",
    brands: "For brands",
    faq: "FAQ",
    earlyAccess: "Get early access",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    langLabel: "Language",
    home: "Vouch home",
  },
  hero: {
    reviewsLive: "real reviews live",
    privateBeta: "Private beta · seats opening in waves",
    titleTop: "See what it’s really like",
    titleAccent: "before you buy.",
    sub: "Vouch is a social app for honest product reviews. People who actually own a product post their rating, their story and their own photos — and the community shows which reviews are worth trusting.",
    ctaEarly: "Get early access",
    ctaHow: "See how it works",
    chips: ["Photo-backed reviews", "English & اردو", "Free for shoppers"],
    phoneAlt: "The Vouch home feed showing photo reviews from real people",
    float: {
      rating: "Rated by owners",
      photos: "Real photos",
      photosValue: "3 from the reviewer",
      helpful: "found this helpful",
      question: "Does the battery really last all day?",
      answer: "Easily — about a day and a half for me.",
    },
  },
  problem: {
    kicker: "The problem",
    title: "Buying online is still a guessing game",
    sub: "You want one honest answer: is it actually good? Instead you get this.",
    cards: [
      {
        title: "Every product says 4.9 stars",
        body: "Ratings you can’t trace back to a real person are decoration, not evidence.",
      },
      {
        title: "Influencers are paid to love it",
        body: "Sponsored unboxings show day one. Nobody shows you month three.",
      },
      {
        title: "The truth is scattered",
        body: "The honest answer is buried in comment threads, family group chats and a friend’s DM.",
      },
    ],
    fakeReviews: "reviews",
    sponsored: "Sponsored",
    paidPost: "OMG obsessed with this 😍 link in bio!",
    chats: ["Anyone tried this?", "Mine broke in a week", "Depends which seller", "Is it original??"],
    bridge: "Vouch puts the people who actually bought it in one place —",
    bridgeAccent: "with a name, photos and an honest verdict.",
  },
  anatomy: {
    kicker: "What is a vouch?",
    title: "A review built to be trusted",
    sub: "Every review on Vouch is made of the same honest parts — so you can judge it in seconds.",
    card: {
      name: "Mariam Yusuf",
      time: "3 weeks of use",
      product: "AirFlow Pro Earbuds",
      brand: "Sonora",
      title: "Great sound, average case",
      body: "Noise cancelling is excellent on the bus and the battery lasts my whole commute both ways. But the case hinge already feels loose after three weeks.",
      commenter: "Ali R.",
      comment: "@Mariam does the case still click shut?",
      photoAlt: "Reviewer photo",
    },
    callouts: [
      { title: "A real person", body: "Every review is tied to an email-verified profile with its own history of reviews." },
      { title: "The exact product", body: "Tagged to a product and its brand, so it adds up on the right product page." },
      { title: "An honest rating", body: "One to five stars, plus a title that gives the verdict in plain words." },
      { title: "Their own photos", body: "Up to 10 photos from the reviewer’s camera — the wear, the unboxing, the real size." },
      { title: "The crowd’s signal", body: "Likes and dislikes show which reviews other shoppers found useful." },
      { title: "A conversation", body: "Ask the reviewer a follow-up, or @mention a friend who was about to buy." },
    ],
  },
  how: {
    kicker: "How it works",
    title: "From “should I buy this?” to a confident answer",
    step: "Step",
    scrollHint: "Scroll to walk through it",
    steps: [
      {
        label: "Discover",
        title: "Follow what you care about",
        body: "Pick your interests, then follow people and brands. Your feed fills with their reviews, and Explore searches across reviews, products, brands and people.",
        alt: "Explore screen with search and top categories",
      },
      {
        label: "Check",
        title: "Open a product, see everything",
        body: "Each product page collects its rating, photos and every review. Filter by stars, or search inside the reviews for the one thing you care about.",
        alt: "Product page listing every review",
      },
      {
        label: "Vouch",
        title: "Share what you lived with",
        body: "Bought something? Find it — or add it if it’s new — rate it, say what stood out, add photos and publish. Your review helps the next person decide.",
        alt: "Writing a review with a rating and photos",
      },
    ],
  },
  features: {
    kicker: "Inside the app",
    title: "Everything you need to decide. Nothing you don’t.",
    items: [
      { title: "A feed of real experiences", body: "Reviews from the people and brands you follow — scroll it like any social app.", alt: "Vouch home feed" },
      { title: "Search everything", body: "Reviews, products, brands and people from one search bar, plus top categories.", alt: "Vouch explore and search" },
      { title: "Conversations, not just stars", body: "Comment, reply, @mention, like or dislike — and get notified when people respond.", alt: "Comments on a Vouch review" },
      { title: "Profiles that earn trust", body: "See everything a reviewer has posted, who they follow and who follows them.", alt: "A Vouch user profile" },
      { title: "English and اردو", body: "The whole app works in English and Urdu, with full right-to-left layout." },
      { title: "Light or dark", body: "Follows your phone, or pick the look you like." },
    ],
    bilingual: { en: "Great value, solid build", ur: "زبردست قیمت، مضبوط بناوٹ" },
  },
  brands: {
    kicker: "For brands",
    title: "Hear what customers really think",
    sub: "Your customers are already talking. Vouch gives you one place to see it, learn from it and answer back.",
    points: [
      { title: "A home for your products", body: "Your brand page lists every product with its rating and number of reviews." },
      { title: "Feedback you can act on", body: "Spot the patterns across reviews — what people love and what they want fixed." },
      { title: "Join the conversation", body: "Reply in the comments and build followers who want to hear about your next launch." },
      { title: "Verified, not invented", body: "Pages started by the community are marked unofficial until the brand verifies them." },
    ],
    cta: "Register interest as a brand",
    alt: "A brand profile on Vouch with followers, reviews and products",
  },
  principles: {
    kicker: "Our promise",
    title: "Trust is the whole product",
    items: [
      { title: "Verified accounts", body: "Every account confirms its email before it can post." },
      { title: "Ads are always labelled", body: "Sponsored content says “Sponsored”. It is never dressed up as a review." },
      { title: "Unofficial brands are flagged", body: "You always know whether a brand page is run by the brand or the community." },
      { title: "Your data isn’t for sale", body: "We don’t sell your personal information. Read our privacy policy." },
    ],
  },
  faq: {
    kicker: "FAQ",
    title: "Questions, answered",
    items: [
      {
        q: "What is Vouch, in one line?",
        a: "A social app where people share honest, photo-backed reviews of products they’ve actually used, so others can decide what to buy.",
      },
      {
        q: "Who can write a review?",
        a: "Anyone with a verified account. We ask that you only review products you have used yourself.",
      },
      {
        q: "What if the product isn’t on Vouch yet?",
        a: "Add it while you write your review — enter the brand and product name and it gets its own page.",
      },
      {
        q: "Does it work in Urdu?",
        a: "Yes. Switch between English and اردو in Settings; the whole app, including the layout, flips to right-to-left.",
      },
      {
        q: "Is it free?",
        a: "Yes, Vouch is free for shoppers. It is supported by ads that are always labelled “Sponsored”.",
      },
      {
        q: "When can I get it?",
        a: "We’re in private beta and opening seats in small waves. Join the waitlist below and we’ll email you when yours is ready.",
      },
    ],
  },
  join: {
    kicker: "Early access",
    title: "Be one of the first to vouch",
    sub: "Join the waitlist for an invite, or apply for the hands-on beta if you want in sooner.",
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
    tagline: "Honest, photo-backed product reviews from people who actually bought it.",
    how: "How it works",
    features: "Features",
    brands: "For brands",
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
    problem: "Vouch کیوں",
    how: "یہ کیسے کام کرتا ہے",
    features: "خصوصیات",
    brands: "برانڈز کے لیے",
    faq: "سوالات",
    earlyAccess: "ابتدائی رسائی حاصل کریں",
    themeToLight: "لائٹ موڈ میں کریں",
    themeToDark: "ڈارک موڈ میں کریں",
    langLabel: "زبان",
    home: "Vouch ہوم",
  },
  hero: {
    reviewsLive: "اصلی جائزے لائیو ہیں",
    privateBeta: "نجی بیٹا · نشستیں مرحلہ وار کھل رہی ہیں",
    titleTop: "خریدنے سے پہلے",
    titleAccent: "اصل حقیقت جانیں۔",
    sub: "Vouch ایماندار پروڈکٹ جائزوں کی سوشل ایپ ہے۔ جن لوگوں کے پاس واقعی وہ پروڈکٹ ہے وہ اپنی ریٹنگ، اپنا تجربہ اور اپنی تصاویر شیئر کرتے ہیں — اور کمیونٹی بتاتی ہے کہ کون سے جائزے بھروسے کے قابل ہیں۔",
    ctaEarly: "ابتدائی رسائی حاصل کریں",
    ctaHow: "دیکھیں یہ کیسے کام کرتا ہے",
    chips: ["تصاویر کے ساتھ جائزے", "English اور اردو", "خریداروں کے لیے مفت"],
    phoneAlt: "Vouch ہوم فیڈ جس میں اصل لوگوں کے تصویری جائزے ہیں",
    float: {
      rating: "مالکان کی ریٹنگ",
      photos: "اصل تصاویر",
      photosValue: "جائزہ نگار کی 3 تصاویر",
      helpful: "کو یہ مفید لگا",
      question: "کیا بیٹری واقعی پورا دن چلتی ہے؟",
      answer: "بالکل — میرے لیے تقریباً ڈیڑھ دن۔",
    },
  },
  problem: {
    kicker: "مسئلہ",
    title: "آن لائن خریداری آج بھی اندازوں کا کھیل ہے",
    sub: "آپ کو بس ایک ایماندار جواب چاہیے: کیا یہ واقعی اچھا ہے؟ مگر ملتا یہ ہے۔",
    cards: [
      {
        title: "ہر پروڈکٹ کی ریٹنگ 4.9 ستارے",
        body: "جن ریٹنگز کا کسی اصل شخص سے تعلق نہ ہو وہ ثبوت نہیں، صرف سجاوٹ ہیں۔",
      },
      {
        title: "انفلوئنسرز کو پسند کرنے کے پیسے ملتے ہیں",
        body: "اسپانسرڈ اَن باکسنگ پہلا دن دکھاتی ہے۔ تیسرا مہینہ کوئی نہیں دکھاتا۔",
      },
      {
        title: "سچ بکھرا ہوا ہے",
        body: "ایماندار جواب کمنٹس، فیملی گروپ چیٹس اور کسی دوست کے میسج میں دبا ہوتا ہے۔",
      },
    ],
    fakeReviews: "جائزے",
    sponsored: "اسپانسرڈ",
    paidPost: "مجھے یہ بہت پسند ہے 😍 لنک بائیو میں!",
    chats: ["کسی نے یہ استعمال کیا ہے؟", "میرا ایک ہفتے میں خراب ہو گیا", "سیلر پر منحصر ہے", "کیا یہ اصلی ہے؟؟"],
    bridge: "Vouch ان لوگوں کو ایک جگہ اکٹھا کرتا ہے جنہوں نے واقعی خریدا —",
    bridgeAccent: "نام، تصاویر اور ایماندار رائے کے ساتھ۔",
  },
  anatomy: {
    kicker: "Vouch کیا ہے؟",
    title: "ایسا جائزہ جس پر بھروسہ کیا جا سکے",
    sub: "Vouch پر ہر جائزہ انہی ایماندار حصوں سے بنتا ہے — تاکہ آپ سیکنڈوں میں فیصلہ کر سکیں۔",
    card: {
      name: "مریم یوسف",
      time: "3 ہفتے استعمال کے بعد",
      product: "AirFlow Pro Earbuds",
      brand: "Sonora",
      title: "زبردست آواز، کیس اوسط",
      body: "بس میں نوائز کینسلنگ بہترین ہے اور بیٹری آنے جانے کا پورا سفر نکال دیتی ہے۔ مگر تین ہفتوں میں ہی کیس کا قبضہ ڈھیلا لگنے لگا ہے۔",
      commenter: "علی ر.",
      comment: "@مریم کیا کیس اب بھی ٹھیک سے بند ہوتا ہے؟",
      photoAlt: "جائزہ نگار کی تصویر",
    },
    callouts: [
      { title: "ایک اصل شخص", body: "ہر جائزہ ای میل سے تصدیق شدہ پروفائل سے جڑا ہے جس کے اپنے پچھلے جائزے ہیں۔" },
      { title: "درست پروڈکٹ", body: "پروڈکٹ اور برانڈ کے ساتھ ٹیگ، تاکہ یہ صحیح پروڈکٹ پیج پر شامل ہو۔" },
      { title: "ایماندار ریٹنگ", body: "ایک سے پانچ ستارے، اور ایک عنوان جو سیدھے الفاظ میں فیصلہ بتائے۔" },
      { title: "اپنی تصاویر", body: "جائزہ نگار کے کیمرے سے 10 تک تصاویر — استعمال، اَن باکسنگ، اصل سائز۔" },
      { title: "کمیونٹی کا اشارہ", body: "پسند اور ناپسند بتاتے ہیں کہ دوسرے خریداروں کو کون سے جائزے مفید لگے۔" },
      { title: "بات چیت", body: "جائزہ نگار سے مزید پوچھیں، یا خریدنے والے کسی دوست کو @مینشن کریں۔" },
    ],
  },
  how: {
    kicker: "یہ کیسے کام کرتا ہے",
    title: "“کیا میں یہ خریدوں؟” سے پُراعتماد جواب تک",
    step: "مرحلہ",
    scrollHint: "آگے بڑھنے کے لیے سکرول کریں",
    steps: [
      {
        label: "دریافت",
        title: "جو آپ کو پسند ہے اسے فالو کریں",
        body: "اپنی دلچسپیاں چنیں، پھر لوگوں اور برانڈز کو فالو کریں۔ آپ کا فیڈ ان کے جائزوں سے بھر جاتا ہے، اور ایکسپلور میں جائزے، پروڈکٹس، برانڈز اور لوگ تلاش کریں۔",
        alt: "تلاش اور اہم کیٹیگریز والی ایکسپلور اسکرین",
      },
      {
        label: "جانچ",
        title: "پروڈکٹ کھولیں، سب کچھ دیکھیں",
        body: "ہر پروڈکٹ پیج پر اس کی ریٹنگ، تصاویر اور تمام جائزے ہوتے ہیں۔ ستاروں سے فلٹر کریں، یا جائزوں میں وہی بات تلاش کریں جو آپ کے لیے اہم ہے۔",
        alt: "تمام جائزوں والا پروڈکٹ پیج",
      },
      {
        label: "Vouch",
        title: "اپنا تجربہ شیئر کریں",
        body: "کچھ خریدا؟ اسے تلاش کریں — یا نیا ہو تو شامل کریں — ریٹنگ دیں، بتائیں کیا خاص لگا، تصاویر لگائیں اور شائع کریں۔ آپ کا جائزہ اگلے شخص کی مدد کرتا ہے۔",
        alt: "ریٹنگ اور تصاویر کے ساتھ جائزہ لکھنا",
      },
    ],
  },
  features: {
    kicker: "ایپ کے اندر",
    title: "فیصلے کے لیے سب کچھ۔ فالتو کچھ نہیں۔",
    items: [
      { title: "اصل تجربات کا فیڈ", body: "جن لوگوں اور برانڈز کو آپ فالو کرتے ہیں ان کے جائزے — کسی بھی سوشل ایپ کی طرح سکرول کریں۔", alt: "Vouch ہوم فیڈ" },
      { title: "سب کچھ تلاش کریں", body: "ایک ہی سرچ بار سے جائزے، پروڈکٹس، برانڈز اور لوگ، ساتھ میں اہم کیٹیگریز۔", alt: "Vouch ایکسپلور اور تلاش" },
      { title: "صرف ستارے نہیں، بات چیت", body: "تبصرہ کریں، جواب دیں، @مینشن کریں، پسند یا ناپسند کریں — اور جواب آنے پر اطلاع پائیں۔", alt: "Vouch جائزے پر تبصرے" },
      { title: "بھروسہ کمانے والی پروفائلز", body: "دیکھیں کسی جائزہ نگار نے کیا کیا لکھا، وہ کسے فالو کرتا ہے اور کون اسے۔", alt: "Vouch صارف کی پروفائل" },
      { title: "English اور اردو", body: "پوری ایپ انگریزی اور اردو میں، مکمل دائیں سے بائیں لے آؤٹ کے ساتھ۔" },
      { title: "لائٹ یا ڈارک", body: "آپ کے فون کے مطابق، یا جو انداز آپ کو پسند ہو۔" },
    ],
    bilingual: { en: "Great value, solid build", ur: "زبردست قیمت، مضبوط بناوٹ" },
  },
  brands: {
    kicker: "برانڈز کے لیے",
    title: "جانیں صارفین واقعی کیا سوچتے ہیں",
    sub: "آپ کے صارفین پہلے ہی بات کر رہے ہیں۔ Vouch آپ کو ایک جگہ دیتا ہے جہاں آپ اسے دیکھیں، سیکھیں اور جواب دیں۔",
    points: [
      { title: "آپ کی پروڈکٹس کا گھر", body: "آپ کا برانڈ پیج ہر پروڈکٹ کو اس کی ریٹنگ اور جائزوں کی تعداد کے ساتھ دکھاتا ہے۔" },
      { title: "قابلِ عمل رائے", body: "جائزوں میں رجحانات دیکھیں — لوگوں کو کیا پسند ہے اور وہ کیا بہتر چاہتے ہیں۔" },
      { title: "گفتگو میں شامل ہوں", body: "تبصروں میں جواب دیں اور ایسے فالوورز بنائیں جو آپ کی اگلی لانچ کا انتظار کریں۔" },
      { title: "تصدیق شدہ، فرضی نہیں", body: "کمیونٹی کے بنائے ہوئے پیجز تب تک غیر سرکاری دکھائے جاتے ہیں جب تک برانڈ ان کی تصدیق نہ کرے۔" },
    ],
    cta: "بطور برانڈ دلچسپی ظاہر کریں",
    alt: "Vouch پر فالوورز، جائزوں اور پروڈکٹس والی برانڈ پروفائل",
  },
  principles: {
    kicker: "ہمارا وعدہ",
    title: "بھروسہ ہی اصل پروڈکٹ ہے",
    items: [
      { title: "تصدیق شدہ اکاؤنٹس", body: "ہر اکاؤنٹ پوسٹ کرنے سے پہلے اپنی ای میل کی تصدیق کرتا ہے۔" },
      { title: "اشتہارات پر ہمیشہ لیبل", body: "اسپانسرڈ مواد پر “اسپانسرڈ” لکھا ہوتا ہے۔ اسے کبھی جائزہ بنا کر پیش نہیں کیا جاتا۔" },
      { title: "غیر سرکاری برانڈز کی نشاندہی", body: "آپ ہمیشہ جانتے ہیں کہ برانڈ پیج برانڈ چلا رہا ہے یا کمیونٹی۔" },
      { title: "آپ کا ڈیٹا برائے فروخت نہیں", body: "ہم آپ کی ذاتی معلومات نہیں بیچتے۔ ہماری رازداری کی پالیسی پڑھیں۔" },
    ],
  },
  faq: {
    kicker: "سوالات",
    title: "اکثر پوچھے گئے سوالات",
    items: [
      {
        q: "ایک جملے میں Vouch کیا ہے؟",
        a: "ایک سوشل ایپ جہاں لوگ استعمال کی ہوئی پروڈکٹس کے ایماندار، تصویری جائزے شیئر کرتے ہیں تاکہ دوسرے فیصلہ کر سکیں کہ کیا خریدنا ہے۔",
      },
      {
        q: "جائزہ کون لکھ سکتا ہے؟",
        a: "کوئی بھی جس کا اکاؤنٹ تصدیق شدہ ہو۔ ہماری درخواست ہے کہ صرف وہی پروڈکٹس ریویو کریں جو آپ نے خود استعمال کی ہوں۔",
      },
      {
        q: "اگر پروڈکٹ ابھی Vouch پر نہیں ہے تو؟",
        a: "جائزہ لکھتے وقت اسے شامل کر دیں — برانڈ اور پروڈکٹ کا نام لکھیں اور اس کا اپنا پیج بن جائے گا۔",
      },
      {
        q: "کیا یہ اردو میں کام کرتی ہے؟",
        a: "جی ہاں۔ سیٹنگز میں English اور اردو کے درمیان تبدیل کریں؛ پوری ایپ، لے آؤٹ سمیت، دائیں سے بائیں ہو جاتی ہے۔",
      },
      {
        q: "کیا یہ مفت ہے؟",
        a: "جی ہاں، Vouch خریداروں کے لیے مفت ہے۔ یہ اشتہارات سے چلتی ہے جن پر ہمیشہ “اسپانسرڈ” لکھا ہوتا ہے۔",
      },
      {
        q: "یہ مجھے کب ملے گی؟",
        a: "ہم نجی بیٹا میں ہیں اور چھوٹے مرحلوں میں نشستیں کھول رہے ہیں۔ نیچے ویٹ لسٹ میں شامل ہوں، آپ کی باری پر ہم ای میل کریں گے۔",
      },
    ],
  },
  join: {
    kicker: "ابتدائی رسائی",
    title: "سب سے پہلے Vouch کرنے والوں میں شامل ہوں",
    sub: "دعوت کے لیے ویٹ لسٹ میں شامل ہوں، یا جلدی آنا چاہتے ہیں تو عملی بیٹا کے لیے درخواست دیں۔",
    paths: {
      notify: {
        title: "مجھے مطلع کریں",
        blurb: "ویٹ لسٹ میں شامل ہوں۔ جب نشست کھلے گی ہم ای میل کریں گے۔",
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
    submitNotify: "ویٹ لسٹ میں شامل ہوں",
    submitBeta: "بیٹا درخواست جمع کریں",
    successNotify: "آپ ویٹ لسٹ میں ہیں۔ جب جگہ کھلے گی ہم ای میل کریں گے۔",
    successBeta: "بیٹا درخواست موصول ہوئی۔ ہم جائزہ لے کر واپس رابطہ کریں گے۔",
    errorName: "براہ کرم بیٹا درخواست کے لیے اپنا نام لکھیں۔",
    errorGeneric: "کچھ غلط ہو گیا",
  },
  footer: {
    tagline: "ان لوگوں کے ایماندار، تصویری پروڈکٹ جائزے جنہوں نے واقعی خریدا۔",
    how: "یہ کیسے کام کرتا ہے",
    features: "خصوصیات",
    brands: "برانڈز کے لیے",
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
