const siteConfig = {
  brandName: "Trestle", // [TO CONFIRM] spelling is confirmed as "Trestle" in chat; keep here
  tagline: "Understand • Connect • Grow",
  description:
    "Trestle is a people-led small-business support pilot under the African Masterclass Series (AMS) 6.0.",

  // Logos (files in /public/images)
  logo: "/images/trestle-logo.png",
  logoRound: "/images/trestle-logo-round.png",

  // Contact
  email: "trestle2026@gmail.com",
  whatsappNumber: "2349033705280", // international format, no + or spaces
  whatsappMessage:
    "Hello, I would like to learn more about Trestle and the small-business support pilot.",

  // [TO CONFIRM] leave empty until supplied/approved
  youtubeVideoUrl: "https://youtube.com/shorts/Csk8nyjxM_I?feature=share",
  interestFormUrl: "", // do NOT fill until privacy notice + consent wording approved (Google Form link only)
  projectSummaryPdfUrl: "",
  budgetSummaryPdfUrl: "",

  // Privacy notice. [TO CONFIRM] Fill these ONLY after the notice is approved.
  // While any of the three below is empty, the privacy page stays hidden.
  dataControllerName: "", // [TO CONFIRM] full legal name of the responsible person or organisation
  retentionText: "", // [TO CONFIRM] e.g. how long form responses are kept, in simple words
  privacyEffectiveDate: "", // [TO CONFIRM] e.g. "15 January 2027"
  privacyLastUpdated: "", // [TO CONFIRM]
  privacyVersion: "1.0",

  social: {
    linkedin: "https://www.linkedin.com/company/trestle2026/",
    facebook: "https://www.facebook.com/profile.php?id=61597202836365",
  },
};

// True only when the privacy details have been supplied and approved.
export const privacyReady = Boolean(
  siteConfig.dataControllerName &&
    siteConfig.retentionText &&
    siteConfig.privacyEffectiveDate
);

export const whatsappLink = `https://wa.me/${
  siteConfig.whatsappNumber
}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

export const emailLink = `mailto:${siteConfig.email}`;

export default siteConfig;
