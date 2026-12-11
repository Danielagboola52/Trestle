import { Eye, ClipboardCheck, Handshake } from "lucide-react";

export const lanes = [
  {
    letter: "A",
    title: "Get Seen",
    icon: Eye,
    description:
      "Find potential buyers, understand your customers and improve how you present and price your products or services.",
    // Simple wording for the Business Owners page (used in a later stage)
    simple:
      "We help you think about how to find more buyers, understand customers and set suitable prices.",
  },
  {
    letter: "B",
    title: "Get Ready",
    icon: ClipboardCheck,
    description:
      "Build simple business records, organise important documents and prepare for business opportunities.",
    simple:
      "We help you organise your business records and important documents.",
  },
  {
    letter: "C",
    title: "Get Funded",
    icon: Handshake,
    description:
      "Prepare your business records, documents and written orders for conversations with potential lenders.",
    simple:
      "We help you prepare your business information and documents for conversations with potential lenders.",
  },
];

export const steps = [
  {
    title: "Understand",
    text: "An agent speaks with the business owner and conducts a short five-question check.",
  },
  {
    title: "Identify",
    text: "The answers help determine the most suitable starting lane.",
  },
  {
    title: "Support",
    text: "The business receives practical support based on its needs.",
  },
  {
    title: "Review",
    text: "Progress is reviewed and the next steps are identified.",
  },
];
