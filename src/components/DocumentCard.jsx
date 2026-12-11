import { FileText } from "lucide-react";
import Button from "./Button";

// Reusable card for downloadable documents.
// - url: link to the PDF. Empty string means "not supplied yet".
// - placeholderText: what to show while url is empty.
export default function DocumentCard({
  title,
  description,
  url,
  placeholderText,
  buttonLabel = "Download PDF",
}) {
  const hasFile = Boolean(url);

  return (
    <article
      className={`flex h-full flex-col rounded-2xl bg-white p-8 shadow-md ${
        hasFile
          ? "border-t-4 border-brand"
          : "border-2 border-dashed border-navy/30"
      }`}
    >
      <FileText size={40} className="text-brand" aria-hidden="true" />
      <h3 className="mt-5 text-2xl font-extrabold text-navy">{title}</h3>

      {hasFile ? (
        <>
          <p className="mt-3 flex-1 text-lg text-navy/80">{description}</p>
          <Button href={url} className="mt-6 self-start">
            {buttonLabel}
          </Button>
        </>
      ) : (
        <p className="mt-3 flex-1 text-lg font-semibold text-navy/80">
          {placeholderText}
        </p>
      )}
    </article>
  );
}