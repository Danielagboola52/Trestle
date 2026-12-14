
import { Link } from "react-router-dom";
import { Mail, MessageCircle, ShieldAlert } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle";
import siteConfig, {
  emailLink,
  whatsappLink,
  privacyReady,
} from "../config/siteConfig";
import SectionHeading from "../components/SectionHeading";
import TrustNotice from "../components/TrustNotice";

// Reusable row for a contact method. Empty url means "coming soon".
function ContactItem({ label, url, text, external = true }) {
  return (
    <li className="flex items-center justify-between gap-4 border-b border-navy/10 py-4 last:border-b-0">
      <span className="font-bold text-navy">{label}</span>

      {url ? (
        <a
          href={url}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="break-all font-semibold text-brand underline underline-offset-4 hover:text-forest"
        >
          {text}
        </a>
      ) : (
        <span className="text-navy/70">Coming soon</span>
      )}
    </li>
  );
}

export default function Contact() {
  usePageTitle(
    "Contact",
    "Contact the Trestle team by email or WhatsApp. Trestle never asks business owners for money or fees."
  );

  return (
    <>
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            title="Get in Touch"
            text="Business owners, partners and supporters are all welcome to contact the team."
          />

          {/* Main Contact Cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center rounded-2xl border-t-4 border-brand bg-white p-8 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <MessageCircle
                size={40}
                className="text-brand"
                aria-hidden="true"
              />

              <span className="mt-4 text-xl font-extrabold text-navy">
                Message us on WhatsApp
              </span>

              <span className="mt-1 text-navy/80">
                Best for business owners
              </span>
            </a>

            <a
              href={emailLink}
              className="flex flex-col items-center rounded-2xl border-t-4 border-gold bg-white p-8 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Mail
                size={40}
                className="text-brand"
                aria-hidden="true"
              />

              <span className="mt-4 text-xl font-extrabold text-navy">
                Send us an email
              </span>

              <span className="mt-1 break-all text-navy/80">
                {siteConfig.email}
              </span>
            </a>
          </div>

          {/* All Contact Options */}
          <div className="mt-10 rounded-2xl bg-white p-8 shadow-md">
            <h2 className="text-2xl font-extrabold text-navy">
              All contact options
            </h2>

            <ul className="mt-4">
              <ContactItem
                label="Email"
                url={emailLink}
                text={siteConfig.email}
                external={false}
              />

              <ContactItem
                label="WhatsApp"
                url={whatsappLink}
                text="Open WhatsApp chat"
              />

              <ContactItem
                label="LinkedIn"
                url={siteConfig.social.linkedin}
                text="Visit our LinkedIn page"
              />

              <ContactItem
                label="Facebook"
                url={siteConfig.social.facebook}
                text="Visit our Facebook page"
              />
            </ul>
          </div>

          {/* No-Fees Notice */}
          <div className="mt-10 flex items-start gap-3 rounded-xl border-l-4 border-gold bg-white px-6 py-5">
            <ShieldAlert
              className="mt-0.5 shrink-0 text-brand"
              size={26}
              aria-hidden="true"
            />

            <p className="text-lg font-semibold text-navy">
              Trestle never asks business owners for money or fees. Do not pay
              anyone claiming they can guarantee you a place, loan or grant.
            </p>
          </div>

          {/* Privacy Notice - Only displayed when privacy details are ready */}
          {privacyReady && (
            <p className="mt-6 text-center text-navy/80">
              Read our{" "}
              <Link
                to="/privacy"
                className="font-semibold text-brand underline underline-offset-4"
              >
                Privacy Notice
              </Link>
              .
            </p>
          )}
        </div>
      </section>

      <TrustNotice />
    </>
  );
}
