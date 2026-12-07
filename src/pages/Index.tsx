import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Seo from "@/components/Seo";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import InDevelopment from "@/components/InDevelopment";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Index() {
  const { hash } = useLocation();

  // Links such as "/#services" from other pages arrive before the section exists;
  // scroll once the page has rendered.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
  }, [hash]);

  return (
    <>
      <Seo
        path="/"
        title="Nasken Health — Healthcare technology consulting"
        description="Nasken Health is the healthcare practice of Nasken Inc., Boston: technical assessments for digital health teams, healthcare data and FHIR engineering, and clinical AI evaluation."
      />
      <Hero />
      <Services />
      <Work />
      <InDevelopment />
      <About />
      <Contact />
    </>
  );
}
