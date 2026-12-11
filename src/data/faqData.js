import siteConfig from "../config/siteConfig";

// The 11 questions for the main FAQ page
export const faqs = [
  {
    id: "what-is-trestle",
    question: "What is Trestle?",
    answer:
      "Trestle is a small-business support pilot under the African Masterclass Series (AMS) 6.0. Trained local agents and simple tools help small businesses get seen, get ready and prepare for conversations with potential lenders. Trestle is a people-led support service. It is not an app or a lending institution.",
  },
  {
    id: "eligibility",
    question: "Who is eligible to express interest?",
    // [TO CONFIRM] full eligibility rules. Only "18 or older" is confirmed.
    answer:
      "Small business owners who are 18 or older can express interest. The pilot is small, so places are limited. The team will share more details when they contact you.",
  },
  {
    id: "five-question-check",
    question: "How does the five-question check work?",
    // [TO CONFIRM] final wording of the five questions
    answer:
      "An agent speaks with you and asks five short questions. They are about whether you have a buyer or order, whether you could deliver a larger order, whether you keep written records, whether you have basic documents, and what blocks your business the most. Your answers help the agent choose the best place to start.",
  },
  {
    id: "three-lanes",
    question: "What are the three support lanes?",
    answer:
      "Get Seen helps you find buyers, understand your customers and think about pricing. Get Ready helps you keep simple records and organise your documents. Get Funded helps you prepare for conversations with potential lenders. A business can start in more than one lane.",
  },
  {
    id: "loans",
    question: "Does Trestle provide loans?",
    answer:
      "No. Trestle is not a lender and does not provide loans. Get Funded helps you prepare your records, documents and written orders for conversations with potential lenders. Getting ready does not mean you will receive a loan.",
  },
  {
    id: "grants",
    question: "Does Trestle provide grants?",
    answer: "No. Trestle does not provide grants. No funding is guaranteed.",
  },
  {
    id: "pay",
    question: "Do I have to pay to participate?",
    answer:
      "No. Trestle never asks business owners for money or fees. Do not pay anyone who says they can guarantee you a place, loan or grant through Trestle.",
  },
  {
    id: "guarantee",
    question: "Does joining the interest list guarantee acceptance?",
    answer:
      "No. The interest list is not registration and does not guarantee a place. The pilot has limited spots. We will contact you if there is a place.",
  },
  {
    id: "location",
    question: "Where is the pilot starting?",
    // [TO CONFIRM] Lagos is the planned start, subject to confirmation
    answer:
      "Trestle  is planning to support businesses in five countries: Nigeria, Ghana, Uganda, Kenya and Cameroon. These are planned locations, not confirmed. We will share the starting location when it is Confirmed.",
  },
  {
    id: "partners-contact",
    question: "How can sponsors or partners contact the team?",
    answer: `Please email ${siteConfig.email} or visit the Contact page. We welcome conversations with organisations and individuals interested in supporting practical approaches to small-business development.`,
  },
  {
    id: "personal-information",
    question: "How will my personal information be handled?",
    // [TO CONFIRM] responsible organisation + approved privacy notice
    answer:
      "This website does not have forms that collect personal information. The interest list will only open after a privacy notice has been approved, and it will explain what information is collected and why. If you message us on WhatsApp, we can see your number and your message.",
  },
];

// Extra question that only appears on the Business Owners page
export const contactTeamFaq = {
  id: "contact-team",
  question: "How do I contact the team?",
  answer: `Send us a message on WhatsApp, or email ${siteConfig.email}.`,
};

// The 7 questions for the Business Owners page, in the order from the brief
const pick = (id) => faqs.find((f) => f.id === id);

export const businessOwnerFaqs = [
  pick("what-is-trestle"),
  pick("eligibility"),
  pick("loans"),
  pick("grants"),
  pick("pay"),
  contactTeamFaq,
  pick("guarantee"),
];
