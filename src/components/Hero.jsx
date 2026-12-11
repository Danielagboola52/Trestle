import siteConfig from "../config/siteConfig";
import { lanes } from "../data/laneData";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-mint px-4 py-16 text-center sm:py-24">
      {/* Soft decorative circles (purely visual) */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-gold/15" />

      <div className="relative mx-auto max-w-4xl">
        <img
          src={siteConfig.logo}
          alt={`${siteConfig.brandName}: ${siteConfig.tagline}`}
          className="mx-auto h-24 w-auto sm:h-32"
        />

        <h1 className="mt-10 text-4xl font-extrabold leading-tight text-navy sm:text-5xl lg:text-6xl">
          Helping African Businesses Find the Support They Need to Grow.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-navy/80 sm:text-xl">
          Trestle connects small businesses with practical support to help them
          become more visible, organised and ready for opportunities.
        </p>

        {/* The three service pills */}
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {lanes.map((lane) => (
            <li
              key={lane.title}
              className="rounded-full bg-forest px-6 py-2.5 text-base font-bold text-white"
            >
              {lane.title}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <Button to="/business-owners">I Run a Small Business</Button>
          <Button to="/partners" variant="secondary">
            I Am a Sponsor or Partner
          </Button>
        </div>
      </div>
    </section>
  );
}