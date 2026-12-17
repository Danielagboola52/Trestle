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
  interestFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfjgCJMJx66I4iLjqzyXFsYDEgcScppohFwxqXhusTJ_Eg1Yw/viewform", // do NOT fill until privacy notice + consent wording approved (Google Form link only)
  projectSummaryPdfUrl: "/documents/trestle-project-summary.pdf",
  budgetSummaryPdfUrl: "/documents/trestle-budget-summary.pdf",

  // Privacy notice
  dataControllerName: "Amarachi Grace and Daniel Agboola", // [TO CONFIRM] full legal names, and whether AMS has approved this
  retentionText:
    "If you submit the interest form, we keep your answers for 3 months after you submit it. After that, we delete them, unless you have taken part in the pilot and we have told you how long we will keep your information.", // [TO CONFIRM] what happens to people who join the pilot
  privacyEffectiveDate: "14 December 2026", // [TO CONFIRM] use the date you publish
  privacyLastUpdated: "",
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
