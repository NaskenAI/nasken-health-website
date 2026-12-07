import { Github } from "lucide-react";
import { SCRIBECHECK_URL, external } from "@/lib/links";

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="section-y border-t border-line">
      <div className="section">
        <h2 id="work-heading">Work</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="card flex flex-col md:col-span-2">
            <h3>scribecheck</h3>
            <p className="mt-3 flex-1 text-ink-muted">
              An open-source tool that checks AI-written clinical notes against the consultation
              transcript and flags omissions, changed facts and unsupported statements. Pre-alpha:
              tested on development data so far.
            </p>
            <p className="mt-6">
              <a href={SCRIBECHECK_URL} {...external} className="link inline-flex items-center gap-2 font-medium">
                <Github className="h-4 w-4" aria-hidden="true" />
                scribecheck on GitHub
              </a>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
