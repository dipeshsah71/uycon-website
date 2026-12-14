import type { BilingualText, Language } from "@/types/cms";

export function pickText(text: BilingualText | string | undefined, lang: Language): string {
  if (!text) return "";
  if (typeof text === "string") return text;
  return text[lang] || text.en || "";
}

export const UI_DICT = {
  nav: {
    home: { en: "Home", ne: "गृहपृष्ठ" },
    about: { en: "About Us", ne: "हाम्रो बारेमा" },
    whatWeDo: { en: "What We Do", ne: "हाम्रा कार्यहरू" },
    team: { en: "Our Team", ne: "हाम्रो टोली" },
    impact: { en: "Our Impact", ne: "हाम्रो प्रभाव" },
    partnership: { en: "Partnership", ne: "साझेदारी" },
    getInvolved: { en: "Get Involved", ne: "संलग्न हुनुहोस्" },
    donors: { en: "Our Donors", ne: "हाम्रा दाताहरू" },
    resources: { en: "Resources", ne: "स्रोतहरू" },
    contact: { en: "Contact Us", ne: "सम्पर्क" },
    donate: { en: "Donate / Support Us", ne: "सहयोग गर्नुहोस्" },
    searchPlaceholder: {
      en: "Search programs, news, documents, FAQs...",
      ne: "कार्यक्रम, समाचार, कागजात वा प्रश्न खोज्नुहोस्...",
    },
    transparency: { en: "Transparency Portal", ne: "पारदर्शिता पोर्टल" },
    financialReports: { en: "Financial Audit Reports", ne: "वित्तीय लेखापरीक्षण" },
    volunteerPortal: { en: "Volunteer Portal", ne: "स्वयंसेवक पोर्टल" },
  },
  hero: {
    badge: {
      en: "Youth-Led Non-Governmental Organization • Nepal",
      ne: "युवा-नेतृत्व गैर-सरकारी संस्था • नेपाल",
    },
    ctaMission: { en: "Discover Our Mission", ne: "हाम्रो उद्देश्य जान्नुहोस्" },
    ctaActivities: { en: "Explore Our Activities", ne: "कार्यक्रमहरू हेर्नुहोस्" },
    ctaPartner: { en: "Partner With Us", ne: "साझेदारी गर्नुहोस्" },
    scroll: { en: "Scroll to explore", ne: "तल हेर्नुहोस्" },
  },
  stats: {
    title: { en: "Impact Statistics", ne: "प्रभाव तथ्याङ्क" },
    subtitle: {
      en: "Authentic organizational metrics managed transparently through the UYCON Admin CMS.",
      ne: "UYCON प्रशासक प्रणालीबाट पारदर्शी रूपमा अद्यावधिक गरिने आधिकारिक तथ्याङ्क।",
    },
    programs: { en: "Programs Conducted", ne: "सञ्चालित कार्यक्रम" },
    communities: { en: "Communities Reached", ne: "पुगेका समुदाय" },
    volunteers: { en: "Volunteers Engaged", ne: "सक्रिय स्वयंसेवक" },
    benefited: { en: "People Benefited", ne: "लाभान्वित व्यक्ति" },
    partnerships: { en: "Partnerships Established", ne: "स्थापित साझेदारी" },
    projects: { en: "Total Projects", ne: "कुल परियोजना" },
  },
  sections: {
    aboutPreview: { en: "About UYCON", ne: "UYCON को परिचय" },
    readMore: { en: "Read More", ne: "थप पढ्नुहोस्" },
    focusAreas: { en: "Our Focus Areas", ne: "हाम्रा मुख्य कार्यक्षेत्रहरू" },
    learnMore: { en: "Learn More", ne: "थप जान्नुहोस्" },
    featuredPrograms: { en: "Featured Programs & Activities", ne: "प्रमुख कार्यक्रम तथा गतिविधिहरू" },
    viewDetails: { en: "View Details", ne: "विवरण हेर्नुहोस्" },
    progress: { en: "Our Progress & Achievements", ne: "हाम्रो प्रगति र उपलब्धिहरू" },
    awards: { en: "Awards & Recognition", ne: "सम्मान तथा पुरस्कार" },
    mapTitle: { en: "Our Presence in Nepal", ne: "नेपालमा हाम्रो उपस्थिति" },
    mapSubtitle: {
      en: "Explore verified activity districts, municipalities, and focus categories across Nepal.",
      ne: "नेपालका प्रमाणित जिल्ला, स्थानीय तह र कार्यक्रम क्षेत्रहरू नक्सामा हेर्नुहोस्।",
    },
    partnersTitle: { en: "Our Partners & Donors", ne: "हाम्रा साझेदार तथा दाताहरू" },
    becomePartner: { en: "Become Our Partner", ne: "हाम्रो साझेदार बन्नुहोस्" },
    eventGlimpses: { en: "Event Glimpses", ne: "कार्यक्रम झलकहरू" },
    latestNews: { en: "Latest News & Updates", ne: "ताजा समाचार तथा सूचनाहरू" },
    volunteerCtaHeading: {
      en: "Be the Change. Join Our Movement.",
      ne: "परिवर्तनको हिस्सा बन्नुहोस्। हाम्रो अभियानमा जोडिनुहोस्।",
    },
    volunteerCtaBtn: { en: "Become a Volunteer", ne: "स्वयंसेवक बन्नुहोस्" },
    partnerCtaHeading: {
      en: "Together, We Can Create Greater Impact.",
      ne: "सँगै मिलेर, हामी अझ ठूलो प्रभाव सिर्जना गर्न सक्छौँ।",
    },
    partnerCtaBtn: { en: "Collaborate With UYCON", ne: "UYCON सँग सहकार्य गर्नुहोस्" },
  },
  footer: {
    quickLinks: { en: "Quick Links", ne: "द्रुत लिङ्कहरू" },
    sections: { en: "Important Sections", ne: "महत्त्वपूर्ण खण्डहरू" },
    contactInfo: { en: "Contact Information", ne: "सम्पर्क विवरण" },
    newsletterTitle: { en: "Newsletter Subscription", ne: "समाचारपत्र सदस्यता" },
    newsletterDesc: {
      en: "Receive verified updates on UYCON programs, annual reports, and volunteer calls.",
      ne: "UYCON का कार्यक्रम, वार्षिक प्रतिवेदन र स्वयंसेवक आह्वानको जानकारी प्राप्त गर्नुहोस्।",
    },
    subscribe: { en: "Subscribe", ne: "सदस्य बन्नुहोस्" },
    privacy: { en: "Privacy Policy", ne: "गोपनीयता नीति" },
    terms: { en: "Terms & Conditions", ne: "नियम तथा सर्तहरू" },
    adminPortal: { en: "Admin CMS", ne: "प्रशासक पोर्टल" },
  },
} as const;
