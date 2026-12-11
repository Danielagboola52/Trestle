import { ClipboardList } from "lucide-react";
import Button from "./Button";
import siteConfig from "../config/siteConfig";

export default function InterestListButton({ variant = "secondary", className = "" }) {
  // Form not approved yet: show a clearly disabled placeholder
  if (!siteConfig.interestFormUrl) {
    return (
      <span
        aria-disabled="true"
        className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-dashed border-navy/30 bg-white/70 px-7 py-3.5 text-center text-base font-bold text-navy/60 ${className}`}
      >
        <ClipboardList size={20} aria-hidden="true" />
        Interest list opening soon
      </span>
    );
  }

  return (
    <Button href={siteConfig.interestFormUrl} variant={variant} className={className}>
      <ClipboardList size={20} aria-hidden="true" />
      Join the Interest List
    </Button>
  );
}