import { ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";

const defaultItems = [
  "Trestle does not provide loans or grants.",
  "No funding is guaranteed.",
  "Trestle never asks business owners to pay money or fees.",
  "Joining the interest list does not guarantee a place in the pilot.",
];

export default function TrustNotice({
  title = "Transparency Matters",
  items = defaultItems,
}) {
  return (
    <section className="bg-white px-4 py-16 sm:py-20" aria-labelledby="transparency">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title={title} />
        <div className="mt-10 rounded-2xl border-2 border-gold/60 bg-mint p-6 sm:p-10">
          <ul className="grid gap-5 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 shrink-0 text-brand" size={26} aria-hidden="true" />
                <span className="text-lg font-semibold text-navy">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}