// Products without public backing are listed only as cards like this: labelled
// "In development", one or two sentences, no claims about use, results or dates.
const products = [
  {
    name: "Between-session journaling app",
    text: "An app for patients to keep a journal between therapy sessions and share a summary with their therapist. Not yet available.",
  },
  {
    name: "Post-discharge risk identification",
    text: "A tool to identify which patients need attention in the weeks after discharge. Not yet available.",
  },
];

export default function InDevelopmentCards() {
  return (
    <>
      {products.map((p) => (
        <article key={p.name} className="card flex flex-col">
          <p className="w-fit rounded bg-accent-tint px-2 py-0.5 text-sm font-medium text-accent-dark">
            In development
          </p>
          <h3 className="mt-3">{p.name}</h3>
          <p className="mt-2 text-ink-muted">{p.text}</p>
        </article>
      ))}
    </>
  );
}
