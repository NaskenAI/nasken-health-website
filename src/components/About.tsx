import { Link } from "react-router-dom";

// Home-page summary; the full founder text is on /about.
export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-y">
      <div className="section grid gap-4 md:grid-cols-[1fr_2fr] md:gap-10">
        <h2 id="about-heading">About</h2>
        <div>
          <p className="lead">
            Nasken Health was founded in 2025 by Sandesh GV, who has worked as a
            software engineer for more than 13 years, at Bosch, Oracle and Meta. He is
            based in Boston.
          </p>
          <p className="mt-3">
            <Link to="/about" className="link font-medium">
              More about Sandesh GV
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
