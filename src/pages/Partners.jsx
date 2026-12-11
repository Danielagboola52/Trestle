import {
  Target,
  Layers,
  Users,
  MessageCircle,
  ClipboardCheck,
  CheckCircle2,
  CalendarClock,
  Mail,
} from "lucide-react";
import usePageTitle from "../hooks/usePageTitle";
import siteConfig, { emailLink } from "../config/siteConfig";
import SectionHeading from "../components/SectionHeading";
import VideoSection from "../components/VideoSection";
import DocumentCard from "../components/DocumentCard";
import Button from "../components/Button";
import { lanes } from "../data/laneData";

// B. Project overview points
const overviewPoints = [
  {
    icon: Target,
    title: "Purpose",
    text: "To help small businesses improve visibility, strengthen business readiness and prepare for potential financing opportunities.",
  },
  {
    icon: Layers,
    title: "Three support lanes",
    text: "Get Seen, Get Ready and Get Funded. A business can start in more than one lane.",
  },
  {
    icon: Users,
    title: "Trained local agents",
    text: "Agents from the local community guide each business, face to face and by message.",
  },
  {
    icon: MessageCircle,
    title: "Simple, accessible tools",
    text: "WhatsApp, Google Forms, Google Sheets and printed handouts.",
  },
  {
    icon: ClipboardCheck,
    title: "Five-question entry check",
    text: "A short check of about 15 minutes that helps suggest the most suitable starting lane.",
  },
];

// C. Extra detail for each lane, matched by letter
const laneDetails = {
  A: "Lane A is a main practical focus of the reduced Starter MVP. It supports businesses in finding buyers, understanding customers and presenting and pricing their products or services.",
  B: "Lane B is also a main practical focus of the reduced Starter MVP. It supports businesses in keeping simple records, organising documents, understanding certificates and preparing for opportunities.",
  C: "Lane C focuses on lender-readiness preparation: records, documents and written orders. It is preparation only. Trestle provides no loans and no grants. Lender feedback and actual financing outcomes are planned, not achieved.",
};

// G. Completed / early work vs planned
const earlyWork = [
  "Triage-and-Ladder programme design",
  "Five-question entry check",
  "Initial programme planning",
];

const plannedWork = [
  "Buyer introductions",
  "Lender engagement and feedback",
  "Records challenges",
  "Further pilot activities",
  "Expansion to the planned countries",
];

export default function Partners() {
  usePageTitle(
    "For Partners",
    "Learn about the Trestle small-business support pilot under the African Masterclass Series 6.0, a structured, people-led approach. Contact the team to explore working together."
  );

  return (
    <>
      {/* A. Hero */}
      <section className="relative overflow-hidden bg-mint px-4 py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/10"
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold leading-tight text-navy sm:text-5xl">
            Supporting Small Businesses Through Practical, Structured Support.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-navy/80 sm:text-xl">
            Trestle is a small-business support pilot under the African
            Masterclass Series 6.0 that uses a guided approach to help
            businesses improve visibility, strengthen business readiness and
            prepare for potential financing opportunities.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <Button href="#video" className="w-full sm:w-auto">
              Watch the Project Video
            </Button>
            <Button to="/contact" variant="secondary" className="w-full sm:w-auto">
              Contact the Team
            </Button>
          </div>
        </div>
      </section>

      {/* B. Project overview */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Project Overview"
            text="Trestle is a pilot that helps small businesses understand what support they need and take practical next steps."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {overviewPoints.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl bg-mint p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <Icon size={32} className="text-brand" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-navy">{title}</h3>
                <p className="mt-2 text-navy/80">{text}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl rounded-xl border-l-4 border-gold bg-mint px-6 py-5 text-lg font-bold text-navy">
            Trestle is a service-led model run by people. It is not an
            application and not a lending platform.
          </p>
        </div>
      </section>

      {/* C. Programme model */}
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="The Programme Model" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {lanes.map((lane) => {
              const Icon = lane.icon;
              return (
                <article
                  key={lane.title}
                  className="flex flex-col rounded-2xl border-t-4 border-brand bg-white p-8 shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={36} className="text-brand" aria-hidden="true" />
                    <span className="text-sm font-bold uppercase tracking-wide text-navy/70">
                      Lane {lane.letter}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold text-navy">
                    {lane.title}
                  </h3>
                  <p className="mt-3 text-navy/80">{lane.description}</p>
                  <p className="mt-4 text-navy/80">{laneDetails[lane.letter]}</p>
                </article>
              );
            })}
          </div>

          {/* Scope: planned wording only */}
          {/* [TO CONFIRM] exact wording, which city or country starts first,
              and whether a smaller first cohort applies */}
          <div className="mx-auto mt-10 max-w-3xl rounded-xl border-l-4 border-gold bg-white px-6 py-5">
            <p className="text-lg text-navy">
              <span className="font-bold">Pilot scope (planned): </span>
              the plan is to support at least 150 businesses across five
              planned countries: Nigeria, Ghana, Uganda, Kenya and Cameroon.
              These countries are planned, not confirmed operating locations.
            </p>
          </div>
        </div>
      </section>

      {/* D. Existing project video */}
      <VideoSection
        id="video"
        dark
        heading="Watch the Full Project Video"
        text="This video explains the Trestle approach, the three support lanes and how the pilot is planned to work."
      />

      {/* E + F. Documents */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="Project Documents" />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {/* E. One-page project summary */}
            <DocumentCard
              title="One-Page Project Summary"
              description="A short summary of the Trestle pilot: purpose, approach and the three support lanes."
              url={siteConfig.projectSummaryPdfUrl}
              placeholderText="One-page project summary: To be provided."
              buttonLabel="Download the Project Summary (PDF)"
            />
            {/* F. Budget summary */}
            <DocumentCard
              title="Budget Summary"
              description="A summary of the planned budget for the pilot."
              url={siteConfig.budgetSummaryPdfUrl}
              placeholderText="Budget summary: To be provided."
              buttonLabel="Download the Budget Summary (PDF)"
            />
          </div>
        </div>
      </section>

      {/* G. Completed / early work vs planned */}
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Where the Project Is Today"
            text="Early work is not a proven result. We keep what has been done separate from what is planned."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <article className="rounded-2xl border-t-4 border-brand bg-white p-8 shadow-md">
              <h3 className="flex items-center gap-3 text-2xl font-extrabold text-navy">
                <CheckCircle2 size={30} className="text-brand" aria-hidden="true" />
                Completed / early work
              </h3>
              <ul className="mt-6 space-y-3">
                {earlyWork.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg text-navy/90">
                    <CheckCircle2
                      size={22}
                      className="mt-1 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border-t-4 border-gold bg-white p-8 shadow-md">
              <h3 className="flex items-center gap-3 text-2xl font-extrabold text-navy">
                <CalendarClock size={30} className="text-navy" aria-hidden="true" />
                Planned
              </h3>
              <ul className="mt-6 space-y-3">
                {plannedWork.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg text-navy/90">
                    <CalendarClock
                      size={22}
                      className="mt-1 shrink-0 text-navy/70"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* H. Partnership contact */}
      <section className="bg-forest px-4 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Mail size={44} className="mx-auto text-gold" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Let&apos;s Explore Opportunities to Work Together.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            We welcome conversations with organisations and individuals
            interested in supporting practical approaches to small-business
            development.
          </p>
          <Button href={emailLink} variant="light" className="mt-8">
            Contact the Trestle Team
          </Button>
          <p className="mt-8 text-white/80">
            Trestle does not provide loans or grants. No funding is guaranteed.
          </p>
        </div>
      </section>
    </>
  );
}