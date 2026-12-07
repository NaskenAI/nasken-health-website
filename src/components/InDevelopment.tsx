// Products without public backing are listed here only: one line each, labelled
// "In development", with no claims about use, results or availability dates.
const products = [
  {
    name: "Between-session journaling app",
    text: "An app for patients to keep a journal between therapy sessions and share a summary with their therapist. Not yet available.",
  },
];

const InDevelopment = () => {
  return (
    <section id="in-development" className="py-16 bg-ink-900 text-white">
      <div className="section max-w-3xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">In development</h2>
        <ul className="space-y-4">
          {products.map((p) => (
            <li
              key={p.name}
              className="rounded-xl border border-white/10 p-6"
              style={{ background: "var(--card)" }}
            >
              <span className="inline-block text-xs font-medium uppercase tracking-wide text-leaf-400 mb-2">
                In development
              </span>
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-white/70 mt-1">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default InDevelopment;
