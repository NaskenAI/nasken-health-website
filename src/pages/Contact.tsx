import Seo from "@/components/Seo";
import Contact from "@/components/Contact";

export default function ContactPage() {
  return (
    <>
      <Seo
        path="/contact"
        title="Contact — Nasken Health"
        description="Contact Nasken Health by email or book a 30-minute call."
      />
      <Contact as="h1" />
    </>
  );
}
