import siteConfig from "../config/siteConfig";

// Short summary shown at the top of the page, in simple English.
export const privacySummary = [
  "Trestle is a people-led support pilot under the African Masterclass Series (AMS) 6.0.",
  "The interest form asks for: your name, phone number, town, main business activity, whether you use WhatsApp, how you heard about Trestle, and your 18+ and consent confirmations.",
  "We use this to contact you about the Trestle pilot. The interest list is not registration and does not guarantee a place.",
  "We do not sell your information. We do not share it with lenders, buyers or partners unless you clearly agree first.",
  "Your answers are stored in Google Forms and Google Sheets. Only named team members can see them.",
  `You can ask to see, correct or delete your information at any time: ${siteConfig.email}.`,
  "Trestle never asks for money or fees. Trestle does not provide loans or grants.",
];

// The full notice. [TO CONFIRM] Have this reviewed by someone with legal or
// data protection knowledge before the interest form opens.
export const privacySections = [
  {
    id: "about",
    title: "1. About this notice",
    blocks: [
      "This notice explains what personal information Trestle collects, why we collect it, how we protect it and what rights you have.",
      "Trestle is a people-led small-business support pilot under the African Masterclass Series (AMS) 6.0. It is a service run by people. It is not an app and not a lending institution.",
      "If we ask for your consent, we will ask clearly and separately. You do not have to agree.",
    ],
  },
  {
    id: "who",
    title: "2. Who is responsible for your information",
    blocks: [
      `The person or organisation responsible for your personal information (the data controller) is: ${siteConfig.dataControllerName}.`,
      `For any privacy question or request, email ${siteConfig.email}.`,
      "Trestle plans to support businesses in five countries: Nigeria, Ghana, Uganda, Kenya and Cameroon. These are planned locations, not confirmed.",
    ],
  },
  {
    id: "collect",
    title: "3. What information we collect",
    blocks: [
      "The interest form (a Google Form) asks for:",
      [
        "Your name",
        "Your phone number",
        "Your town",
        "Your main business activity",
        "Whether you use WhatsApp",
        "How you heard about Trestle",
        "Your confirmation that you are 18 or older",
        "Your consent",
      ],
      "If you message us on WhatsApp, we can see your phone number, your profile name and what you write.",
      // [TO CONFIRM] Check that this matches what agents really record.
      "If you are later invited to take part and choose to continue, an agent may ask you the short five-question check. It covers whether you have a buyer or order, whether you could deliver a larger order, whether you keep written records, whether you have basic documents, and what blocks your business most. An agent may also see business records or documents that you choose to show them.",
      "We do not ask for passwords, bank account details or card numbers. We do not ask for identity documents through the interest form.",
    ],
  },
  {
    id: "why",
    title: "4. Why we use your information",
    blocks: [
      [
        "To record that you are interested in the Trestle pilot.",
        "To contact you about the pilot, including if there is a place for you.",
        "To understand the needs of small businesses and suggest a starting support lane.",
        "To review and improve the pilot. Where possible, reports use combined or anonymous information, not details that identify you.",
      ],
      "Joining the interest list does not guarantee a place in the pilot. We will contact you if there is a place.",
    ],
  },
  {
    id: "basis",
    title: "5. Our reason for using your information",
    // [TO CONFIRM] Legal review for each country. Laws differ.
    blocks: [
      "We mainly use your information because you gave your consent. You can withdraw your consent at any time. This does not affect what we did before you withdrew it.",
      "We may also use information where the law requires it, or where the law allows it and your rights are not harmed.",
    ],
  },
  {
    id: "sharing",
    title: "6. Who can see your information",
    blocks: [
      "Only named Trestle team members and trained agents who need the information for the pilot can see it.",
      "We do not sell your information.",
      "We will not share your information with lenders, buyers or partners unless you have clearly agreed first.",
      "We use these services to run Trestle: Google (Forms and Sheets), WhatsApp and our website host. They may handle your information for us.",
      "We may share information if the law requires it.",
    ],
  },
  {
    id: "transfers",
    title: "7. Where your information is kept",
    blocks: [
      "Google and our other services may store information on computers in countries outside your own. Team members in the planned countries may also access it.",
      "When information moves between countries, we will check the local rules and use suitable safeguards.",
    ],
  },
  {
    id: "security",
    title: "8. How we protect your information",
    // [TO CONFIRM] Make sure every point below is true before publishing.
    blocks: [
      [
        "Only named team members can open the form responses.",
        "The accounts that hold the responses use extra sign-in security.",
        "We review who has access.",
      ],
      "No method of storing or sending information is completely safe, but we take care to protect yours.",
    ],
  },
  {
    id: "keep",
    title: "9. How long we keep your information",
    blocks: [
      siteConfig.retentionText,
      "When we no longer need your information, we will delete it or make it anonymous.",
    ],
  },
  {
    id: "messages",
    title: "10. Messages from us",
    blocks: [
      "We will use your contact details to talk to you about the Trestle pilot.",
      "If we want to send you other updates, we will ask separately and you can say no. Joining the interest list does not sign you up for updates. You can ask us to stop at any time by messaging us.",
    ],
  },
  {
    id: "rights",
    title: "11. Your rights",
    blocks: [
      "Depending on the law in your country, you may have the right to:",
      [
        "ask to see the information we hold about you",
        "ask us to correct it",
        "ask us to delete it",
        "object to, or ask us to limit, how we use it",
        "withdraw your consent",
        "complain to your country's data protection authority",
      ],
      `To use any of these rights, email ${siteConfig.email}. We may need to check who you are first.`,
    ],
  },
  {
    id: "age",
    title: "12. Age",
    blocks: [
      "The Trestle interest list is for people aged 18 or older. We do not knowingly collect information from anyone under 18.",
    ],
  },
  {
    id: "website",
    title: "13. This website",
    // [TO CONFIRM] Update this section if analytics or other tracking is ever added.
    blocks: [
      "This website does not use analytics or advertising trackers, and it has no forms that collect personal information.",
      "The text font is stored on our own site. A video from YouTube loads only after you click play. Our website host may keep basic technical records, such as your IP address, when you visit.",
    ],
  },
  {
    id: "changes",
    title: "14. Changes to this notice",
    blocks: [
      "We may update this notice. When we do, we will change the date and version at the top of this page.",
    ],
  },
  {
    id: "contact",
    title: "15. Contact us",
    blocks: [
      `Email: ${siteConfig.email}`,
      `Responsible for your information: ${siteConfig.dataControllerName}`,
    ],
  },
];
