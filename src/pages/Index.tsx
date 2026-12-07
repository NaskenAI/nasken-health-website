import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Work from "@/components/Work";
import InDevelopment from "@/components/InDevelopment";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const { hash } = useLocation();

  // Links such as "/#services" from other pages arrive before the section exists;
  // scroll once the page has rendered.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
  }, [hash]);

  return (
    <div className="min-h-screen">
      <Helmet>
        <meta
          name="description"
          content="Nasken Health is the healthcare practice of Nasken Inc., Boston: technical assessments for digital health teams, healthcare data and FHIR engineering, and clinical AI evaluation."
        />
      </Helmet>
      <Hero />
      <Services />
      <About />
      <InDevelopment />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
