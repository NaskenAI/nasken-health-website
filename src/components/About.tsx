import { Link } from "react-router-dom";
import healthcareTeam from "@/assets/healthcare-team.jpg";
import { NASKEN_URL, external } from "@/lib/links";

const About = () => {
  return (
    <section id="about" className="py-20 bg-ink-900 text-white">
      <div className="section grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <h2 className="text-4xl font-semibold text-white mb-4">About Nasken Health</h2>

          <div className="space-y-6 text-white/80">
            <p>
              Nasken Health is the healthcare practice of Nasken Inc., founded by Sandesh GV in
              2025. We work with teams building digital health products on technical
              assessments, healthcare data engineering and the evaluation of clinical AI.
            </p>
            <p>
              For work outside healthcare, see{" "}
              <a
                href={NASKEN_URL}
                {...external}
                className="text-leaf-400 hover:text-leaf-300 underline underline-offset-4"
              >
                nasken.ai
              </a>
              .
            </p>
            <p>
              <Link
                to="/about"
                className="text-leaf-400 hover:text-leaf-300 underline underline-offset-4"
              >
                About the founder
              </Link>
            </p>
          </div>
        </div>

        {/* Image (decorative; replaced in the layout pass) */}
        <div className="relative">
          <img
            src={healthcareTeam}
            alt=""
            className="rounded-xl w-full border border-white/10 shadow-soft"
          />
          <div className="absolute inset-0 rounded-xl bg-leaf-500/10"></div>
        </div>
      </div>
    </section>
  );
};

export default About;
