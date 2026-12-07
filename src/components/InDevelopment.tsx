// Products without public backing are listed here only: one line each, labelled
// "In development", with no claims about use, results or availability dates.
const products = [
  {
    name: "Between-session journaling app",
    text: "An app for patients to keep a journal between therapy sessions and share a summary with their therapist. Not yet available.",
  },
];

export default function InDevelopment() {
  return (
    <section id="in-development" aria-labelledby="in-development-heading" className="section-y border-t border-line">
      <div className="section">
        <h2 id="in-development-heading">In development</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {products.map((p) => (
            <li key={p.name} className="card md:col-span-2">
              <p className="inline-block rounded bg-accent-tint px-2 py-0.5 text-sm font-medium text-accent-dark">
                In development
              </p>
              <h3 className="mt-3">{p.name}</h3>
              <p className="mt-2 text-ink-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
