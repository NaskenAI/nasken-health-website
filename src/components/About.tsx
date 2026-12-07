import { Link } from "react-router-dom";

// Home-page summary; the full founder text is on /about.
export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-y border-t border-line">
      <div className="section">
        <h2 id="about-heading">About</h2>
        <p className="lead mt-4">
          Nasken Health was founded in 2025 by Sandesh GV, who has worked as a software engineer
          for more than 13 years, at Bosch, Oracle and Meta. He is based in Boston.
        </p>
        <p className="mt-4">
          <Link to="/about" className="link font-medium">
            More about Sandesh GV
          </Link>
        </p>
      </div>
    </section>
  );
}
