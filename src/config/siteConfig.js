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
  youtubeVideoUrl: "https://youtube.com/shorts/Csk8nyjxM_I?feature=share", // existing project video
  interestFormUrl: "", // do NOT fill until privacy notice + consent wording approved
  projectSummaryPdfUrl: "",
  budgetSummaryPdfUrl: "",

  social: {
    linkedin: "https://www.linkedin.com/company/trestle2026/", // [TO CONFIRM]
    facebook: "", // [TO CONFIRM]
  },
};

export const whatsappLink = `https://wa.me/${
  siteConfig.whatsappNumber
}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

export const emailLink = `mailto:${siteConfig.email}`;

export default siteConfig;
