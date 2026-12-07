import { Link } from "react-router-dom";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found — Nasken Health"
        description="The page you asked for does not exist."
        noindex
      />
      <section className="section section-y">
        <h1>Page not found</h1>
        <p className="lead mt-4">The page you asked for does not exist.</p>
        <p className="mt-6">
          <Link to="/" className="link font-medium">
            Go to the home page
          </Link>
        </p>
      </section>
    </>
  );
}
