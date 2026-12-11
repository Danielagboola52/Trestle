export default function LaneCard({ lane, simple = false }) {
    const Icon = lane.icon;
  
    return (
      <article className="group rounded-2xl border border-mint bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-brand transition group-hover:bg-brand group-hover:text-white">
          <Icon size={28} aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-brand">
          Lane {lane.letter}
        </p>
        <h3 className="mt-1 text-2xl font-bold text-navy">{lane.title}</h3>
        <div className="mt-3 h-1 w-10 rounded bg-gold" />
        <p className="mt-4 text-lg text-navy/80">
          {simple ? lane.simple : lane.description}
        </p>
      </article>
    );
  }