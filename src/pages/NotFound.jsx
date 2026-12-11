import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold text-navy">Page not found</h1>
      <Link to="/" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-bold text-white hover:bg-forest">
        Back to Home
      </Link>
    </section>
  );
}