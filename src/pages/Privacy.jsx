import { ShieldCheck, Clock } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle";
import siteConfig, { privacyReady } from "../config/siteConfig";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { privacySummary, privacySections } from "../data/privacyData";

export default function Privacy() {
  usePageTitle(
    "Privacy Notice",
    "How Trestle collects, uses and protects personal information. Trestle never asks for money or fees."
  );

  // Not approved yet: show a short page. No placeholder text is ever shown.
  if (!privacyReady) {
    return (
      <section className="bg-mint px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Clock size={44} className="mx-auto text-brand" aria-hidden="true" />
          <SectionHeading title="Privacy Notice" />
          <p className="mt-6 text-lg text-navy/80">
            Our Privacy Notice is being finalised. It will be published before
            the interest list opens.
          </p>
          <p className="mt-4 text-lg text-navy/80">
            This website does not have forms that collect personal information.
            If you message us on WhatsApp, we can see your number and your
            message.
          </p>
          <Button to="/contact" className="mt-8">
            Contact the Team
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold text-navy sm:text-5xl">
            Privacy Notice
          </h1>
          <p className="mt-3 text-navy/80">
            Version {siteConfig.privacyVersion}. Effective{" "}
            {siteConfig.privacyEffectiveDate}.
            {siteConfig.privacyLastUpdated &&
              ` Last updated ${siteConfig.privacyLastUpdated}.`}
          </p>

          {/* Plain-language summary */}
          <div className="mt-8 rounded-2xl border-l-4 border-gold bg-white p-6 shadow-md sm:p-8">
            <h2 className="flex items-center gap-3 text-2xl font-extrabold text-navy">
              <ShieldCheck size={30} className="text-brand" aria-hidden="true" />
              In short
            </h2>
            <ul className="mt-4 space-y-3">
              {privacySummary.map((line) => (
                <li key={line} className="text-lg text-navy/90">
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {/* Contents */}
          <nav aria-label="Contents" className="mt-10">
            <h2 className="text-xl font-bold text-navy">Contents</h2>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2">
              {privacySections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#privacy-${s.id}`}
                    className="font-semibold text-brand underline underline-offset-4 hover:text-forest"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Full notice */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-12">
          {privacySections.map((section) => (
            <article
              key={section.id}
              id={`privacy-${section.id}`}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-extrabold text-navy">
                {section.title}
              </h2>
              <div className="mt-4 space-y-4">
                {section.blocks.map((block, i) =>
                  Array.isArray(block) ? (
                    <ul
                      key={i}
                      className="list-disc space-y-2 pl-6 text-lg text-navy/90"
                    >
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i} className="text-lg text-navy/90">
                      {block}
                    </p>
                  )
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}