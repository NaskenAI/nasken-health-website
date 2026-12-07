import { Github } from "lucide-react";
import { SCRIBECHECK_URL, external } from "@/lib/links";

const Work = () => {
  return (
    <section id="work" className="py-20 bg-ink-900 text-white">
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl font-semibold text-white mb-4">Work</h2>
      </div>

      <div className="section grid md:grid-cols-3 gap-8">
        <div
          className="rounded-xl border border-white/10 p-8 flex flex-col hover:shadow-soft transition"
          style={{ background: "var(--card)" }}
        >
          <h3 className="font-semibold text-lg mb-3">scribecheck</h3>
          <p className="text-sm text-white/70 leading-relaxed mb-6 flex-1">
            An open-source tool that checks AI-written clinical notes against the consultation
            transcript and flags omissions, changed facts and unsupported statements. Pre-alpha:
            tested on development data so far.
          </p>
          <a
            href={SCRIBECHECK_URL}
            {...external}
            className="inline-flex items-center gap-2 text-sm font-medium text-leaf-400 hover:text-leaf-300 underline underline-offset-4"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Work;
