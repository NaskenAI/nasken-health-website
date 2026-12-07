import { Github } from "lucide-react";
import InDevelopmentCards from "@/components/InDevelopment";
import { SCRIBECHECK_URL, external } from "@/lib/links";

export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="section-y border-y border-line bg-white"
    >
      <div className="section">
        <h2 id="work-heading">Work</h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="card flex flex-col">
            <p className="w-fit rounded bg-paper px-2 py-0.5 text-sm font-medium text-ink-muted border border-line">
              Open source
            </p>
            <h3 className="mt-3">scribecheck</h3>
            <p className="mt-2 flex-1 text-ink-muted">
              An open-source tool that checks AI-written clinical notes against the
              consultation transcript and flags omissions, changed facts and unsupported
              statements. Pre-alpha: tested on development data so far.
            </p>
            <p className="mt-5 border-t border-line pt-4">
              <a
                href={SCRIBECHECK_URL}
                {...external}
                className="link inline-flex items-center gap-2 font-medium"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                scribecheck on GitHub
              </a>
            </p>
          </article>

          <InDevelopmentCards />
        </div>
      </div>
    </section>
  );
}
