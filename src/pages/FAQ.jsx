import usePageTitle from "../hooks/usePageTitle";
import SectionHeading from "../components/SectionHeading";
import FAQAccordion from "../components/FAQAccordion";
import TrustNotice from "../components/TrustNotice";
import Button from "../components/Button";
import { faqs } from "../data/faqData";

export default function FAQ() {
  usePageTitle(
    "Frequently Asked Questions",
    "Answers to common questions about Trestle, the small-business support pilot under the African Masterclass Series 6.0. No loans, no grants and no fees."
  );

  return (
    <>
      <section className="bg-mint px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            title="Frequently Asked Questions"
            text="Clear answers about how Trestle works and what it does not do."
          />
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
          <div className="mt-10 text-center">
            <p className="text-lg text-navy/80">Still have a question?</p>
            <Button to="/contact" className="mt-4">
              Contact the Team
            </Button>
          </div>
        </div>
      </section>

      <TrustNotice />
    </>
  );
}