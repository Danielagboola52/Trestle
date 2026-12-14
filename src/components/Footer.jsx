
import { Link } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";
import siteConfig, {
  whatsappLink,
  emailLink,
  privacyReady,
} from "../config/siteConfig";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "For Business Owners", to: "/business-owners" },
  { label: "For Partners", to: "/partners" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

function SocialLink({ label, url }) {
  // Show a real link if a URL exists, otherwise a clear placeholder
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-gold"
    >
      {label}
    </a>
  ) : (
    <span className="text-white/50">{label} (coming soon)</span>
  );
}

export default function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-forest text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">

        {/* Brand Information */}
        <div>
          <img
            src={siteConfig.logoRound}
            alt={`${siteConfig.brandName} logo`}
            className="h-20 w-20 rounded-full"
            loading="lazy"
          />

          <p className="mt-4 max-w-sm text-sm text-white/80">
            {siteConfig.description} Trestle is a people-led support service,
            not an app or a lending institution.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <h2 className="text-lg font-bold text-gold">Explore</h2>

          <ul className="mt-4 space-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}

            {/* Privacy Notice - only visible when privacy details are ready */}
            {privacyReady && (
              <li>
                <Link to="/privacy" className="hover:text-gold">
                  Privacy Notice
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h2 className="text-lg font-bold text-gold">Get in Touch</h2>

          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-gold" />

              <a href={emailLink} className="hover:text-gold">
                {siteConfig.email}
              </a>
            </li>

            <li className="flex items-center gap-2">
              <MessageCircle size={18} className="text-gold" />

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                Message us on WhatsApp
              </a>
            </li>

            <li className="flex gap-4 pt-2">
              <SocialLink
                label="LinkedIn"
                url={siteConfig.social.linkedin}
              />

              <SocialLink
                label="Facebook"
                url={siteConfig.social.facebook}
              />
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {siteConfig.brandName}. A small-business
        support pilot under the African Masterclass Series 6.0. Trestle never
        asks for money or fees.
      </div>
    </footer>
  );
}
