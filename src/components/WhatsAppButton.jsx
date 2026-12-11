import { MessageCircle } from "lucide-react";
import Button from "./Button";
import { whatsappLink } from "../config/siteConfig";

export default function WhatsAppButton({
  children = "Message Us on WhatsApp",
  variant = "primary",
  className = "",
}) {
  return (
    <Button href={whatsappLink} variant={variant} className={className}>
      <MessageCircle size={22} aria-hidden="true" />
      {children}
    </Button>
  );
}