
import { Link } from "react-router-dom";
import { ShieldAlert, Info } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle";
import SectionHeading from "../components/SectionHeading";
import LaneCard from "../components/LaneCard";
import VideoSection from "../components/VideoSection";
import FAQAccordion from "../components/FAQAccordion";
import WhatsAppButton from "../components/WhatsAppButton";
import InterestListButton from "../components/InterestListButton";
import { lanes } from "../data/laneData";
import { businessOwnerFaqs } from "../data/faqData";
import { privacyReady } from "../config/siteConfig";

const interestSteps = [
  "Send us a message on WhatsApp.",
  "Our team will explain the project.",
  "If appropriate, an agent will guide you through the next steps.",
];

export default function BusinessOwners() {
  usePageTitle(
    "For Business Owners",
    "Practical support for small business owners. Get seen, get ready and prepare for lender conversations. Message Trestle on WhatsApp. No fees. No loan or grant is promised."
  );

  return (
    <>
      {/* A. Hero: WhatsApp first */}
      <section className="relative overflow-hidden bg-mint px-4 py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/10"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold leading-tight text-navy sm:text-5xl">
            Practical Support for Your Small Business.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-navy/80 sm:text-xl">
            Running a small business is not always easy. Trestle helps you
            understand what your business needs and take practical steps
            towards growth.
          </p>

          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton className="w-full sm:w-auto" />
            <InterestListButton className="w-full sm:w-auto" />
          </div>

          <p className="mt-5 text-base font-semibold text-navy">
            Trestle never asks for money or fees.
          </p>
        </div>
      </section>

      {/* B. Video */}
      <VideoSection
        dark
        heading="Understand How Trestle Can Help"
        text="Watch this short video to see how Trestle supports small businesses."
      />

      {/* C. The three lanes in simple language */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="How We Can Help You" />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {lanes.map((lane) => (
              <LaneCard key={lane.title} lane={lane} simple />
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-3xl items-start gap-3 rounded-xl border-l-4 border-gold bg-mint px-6 py-5">
            <Info
              className="mt-0.5 shrink-0 text-brand"
              size={26}
              aria-hidden="true"
            />

            <p className="text-lg font-semibold text-navy">
              Getting ready for a lender conversation does not mean you will
              receive a loan. No loan or grant is promised.
            </p>
          </div>
        </div>
      </section>

      {/* D. How to express interest */}
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="Interested in the Trestle Pilot?" />

          <ol className="mt-10 space-y-4">
            {interestSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-extrabold text-white">
                  {index + 1}
                </span>

                <span className="text-lg font-semibold text-navy">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton className="w-full sm:w-auto" />
            <InterestListButton className="w-full sm:w-auto" />
          </div>

          <div className="mt-8 space-y-2 text-center">
            <p className="text-lg font-bold text-navy">
              Pilot with limited spots. We will contact you if there is a place.
            </p>

            <p className="text-navy/80">
              This is an interest list. It is not registration or automatic
              acceptance.
            </p>

            <p className="text-navy/80">
              No loan or grant is promised. Trestle never asks for money or fees.
            </p>

            {/* Privacy Notice - Only displayed when privacy details are ready */}
            {privacyReady && (
              <p className="text-navy/80">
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
        </div>
      </section>

      {/* E. No-fees notice */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border-t-8 border-gold bg-forest p-8 text-center text-white shadow-lg sm:p-12">
          <ShieldAlert
            size={48}
            className="mx-auto text-gold"
            aria-hidden="true"
          />

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Trestle Never Asks for Money or Fees.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Do not pay anyone claiming they can guarantee you a place, loan or
            grant through Trestle.
          </p>
        </div>
      </section>

      {/* F. FAQ */}
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Questions and Answers" />

          <div className="mt-10">
            <FAQAccordion items={businessOwnerFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
