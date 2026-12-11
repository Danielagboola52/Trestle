import { Store, Building2 } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import LaneCard from "../components/LaneCard";
import VideoSection from "../components/VideoSection";
import TrustNotice from "../components/TrustNotice";
import Button from "../components/Button";
import { lanes, steps } from "../data/laneData";

export default function Home() {
  usePageTitle(); // <--- Added right here as the first line inside Home()

  return (
    <>
      <Hero />

      {/* What is Trestle? (the navbar "About" link scrolls here) */}
      <section id="about" className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading title="What is Trestle?" />
          <p className="mt-6 text-lg text-navy/80">
            Trestle is a small-business support pilot that helps businesses
            identify the support they need and take practical steps towards
            growth.
          </p>
          <p className="mt-4 text-lg text-navy/80">
            Through trained local agents, simple tools and guided support,
            Trestle helps businesses improve visibility, organise their records
            and prepare for conversations about financing.
          </p>
          <p className="mt-8 rounded-xl border-l-4 border-gold bg-mint px-6 py-5 text-left text-lg font-bold text-navy">
            Trestle is a people-led support service, not an app or a lending
            institution.
          </p>
        </div>
      </section>

      {/* Three lanes */}
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="Three Areas of Support. One Clear Path Forward." />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {lanes.map((lane) => (
              <LaneCard key={lane.title} lane={lane} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="How Trestle Works" />
          <div className="relative mt-14">
            {/* Connecting line: desktop only */}
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 bg-gold/60 md:block"
            />
            <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 md:block md:text-center">
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-extrabold text-white ring-4 ring-white md:mx-auto">
                    {index + 1}
                  </span>
                  <div className="md:mt-5">
                    <h3 className="text-xl font-bold text-navy">{step.title}</h3>
                    <p className="mt-2 text-navy/80">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Existing project video */}
      <VideoSection
        id="video"
        dark
        heading="Discover How Trestle Works"
        text="Watch this short video to understand the Trestle approach and how the programme supports small businesses."
      />

      {/* Audience selection */}
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <article className="flex flex-col rounded-2xl border-t-4 border-brand bg-white p-8 shadow-md sm:p-10">
            <Store size={40} className="text-brand" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-extrabold text-navy sm:text-3xl">
              Do You Run a Small Business?
            </h2>
            <p className="mt-4 flex-1 text-lg text-navy/80">
              Find out how Trestle can help you improve your business
              visibility, organise your records and prepare for opportunities.
            </p>
            <Button to="/business-owners" className="mt-8 self-start">
              Explore Business Support
            </Button>
          </article>

          <article className="flex flex-col rounded-2xl border-t-4 border-gold bg-forest p-8 text-white shadow-md sm:p-10">
            <Building2 size={40} className="text-gold" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
              Would You Like to Support Trestle?
            </h2>
            <p className="mt-4 flex-1 text-lg text-white/85">
              Learn about our approach, explore the pilot model and discover
              opportunities to engage with the project team.
            </p>
            <Button to="/partners" variant="light" className="mt-8 self-start">
              Explore Partnership Opportunities
            </Button>
          </article>
        </div>
      </section>

      <TrustNotice />
    </>
  );
}
