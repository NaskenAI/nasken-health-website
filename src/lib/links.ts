// Single source for every external link and contact detail used on the site.
// Change a value here and it updates everywhere.

/** Calendly booking link. Keep utm_source so bookings from this site can be told apart. */
export const BOOKING_URL = "https://calendly.com/sandeshgv-nasken/30min?utm_source=naskenhealth";

export const CONTACT_EMAIL = "info@nasken.ai";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export const NASKEN_URL = "https://www.nasken.ai";
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/sandeshgv";
export const COMPANY_LINKEDIN_URL = "https://www.linkedin.com/company/nasken-health/";
export const FACEBOOK_URL = "https://www.facebook.com/naskenhealth";
export const SCRIBECHECK_URL = "https://github.com/NaskenAI/scribecheck";

export const ADDRESS_LINES = ["867 Boylston Street, 5th Floor", "Boston, MA 02116, USA"] as const;

/** Props for links that leave the site: open in a new tab without giving it window.opener. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
