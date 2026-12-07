import Seo from "@/components/Seo";

const Terms = () => {
  return (
    <>
      <Seo
        path="/terms"
        title="Terms of Service — Nasken Health"
        description="Review the Terms of Service for Nasken Health. Learn about user responsibilities, intellectual property, disclaimers, and applicable law for use of our website."
      />

      <section className="section section-y">
        <div className="legal">
          <h1>Terms of Service</h1>

          <p>
            NASKEN INC. (“Nasken Health”), responsible for this website, informs all
            users of the terms and conditions applicable when accessing and using this
            website.
          </p>

          <p>
            By accessing this website, you are considered a user and agree to comply
            with the terms outlined here as well as any applicable laws and regulations.
            Nasken Inc. reserves the right to modify any content or terms at any time
            without prior notice. The latest version will always be available on this
            page.
          </p>

          <h2>Identification Data</h2>
          <ul>
            <li>
              <strong>Domain name:</strong> https://www.naskenhealth.com
            </li>
            <li>
              <strong>Trade name:</strong> Nasken Health
            </li>
            <li>
              <strong>Corporate name:</strong> Nasken Inc.
            </li>
            <li>
              <strong>Company registration:</strong> Delaware C-Corp
            </li>
            <li>
              <strong>Registered office:</strong> 867 Boylston Street, 5th Floor,
              Boston, MA 02116, USA
            </li>
            <li>
              <strong>Email:</strong> <a href="mailto:info@nasken.ai">info@nasken.ai</a>
            </li>
          </ul>

          <h2>Intellectual and Industrial Property Rights</h2>
          <p>
            The website and its contents, including text, graphics, trademarks, logos,
            and source code, are the property of Nasken Inc. or licensed third parties.
            They are protected by U.S. and international intellectual property laws.
            Reproduction, distribution, modification, or public communication of any
            content without prior written authorization is strictly prohibited.
          </p>

          <h2>Disclaimer of Liability</h2>
          <p>
            Nasken Inc. is not responsible for any improper or unlawful use of the
            website or its contents. The company assumes no responsibility for technical
            issues or service interruptions beyond its control, nor for damages that may
            arise from the use of external links or third-party sites.
          </p>

          <h2>User Obligations</h2>
          <p>
            Users agree to use this website lawfully, avoiding activities that may harm
            Nasken Inc., other users, or the website infrastructure. Uploading malicious
            code, spam, or false information is prohibited.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            This website may contain links to external resources. Nasken Inc. is not
            responsible for the accuracy, availability, or content of third-party
            websites. Use of external links is at the user’s own risk.
          </p>

          <h2>Privacy and Cookies</h2>
          <p>
            Use of this website is also subject to our{" "}
            <a href="/privacy">Privacy Policy</a> and Cookie Policy . Users can revisit
            consent settings below.
          </p>
          <button
            type="button"
            onClick={() => window.revisitConsent?.()}
            className="inline-flex items-center px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800"
          >
            Revisit consent
          </button>

          <h2>Limitation of Liability</h2>
          <p>
            Nasken Inc. will not be liable for indirect, incidental, or consequential
            damages arising from use or inability to use this website, even if advised
            of the possibility of such damages. Content is provided “as is” without
            warranty.
          </p>

          <h2>Applicable Law and Jurisdiction</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws of the
            Commonwealth of Massachusetts, United States. Users agree that any disputes
            arising from or related to this website shall be subject to the exclusive
            jurisdiction of the courts located in Boston, MA.
          </p>

          <p>
            For questions about these Terms, contact{" "}
            <a href="mailto:info@nasken.ai">info@nasken.ai</a>.
          </p>
        </div>
      </section>
    </>
  );
};

export default Terms;
