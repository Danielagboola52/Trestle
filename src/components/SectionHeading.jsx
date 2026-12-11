export default function SectionHeading({ title, text, light = false }) {
    return (
      <div className="mx-auto max-w-3xl text-center">
        <h2
          className={`text-3xl font-extrabold leading-tight sm:text-4xl ${
            light ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded bg-gold" />
        {text && (
          <p className={`mt-5 text-lg ${light ? "text-white/85" : "text-navy/80"}`}>
            {text}
          </p>
        )}
      </div>
    );
  }