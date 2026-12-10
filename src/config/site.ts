/**
 * Site-wide contact details and social links, shared by the navbar menu,
 * footer and contact surfaces so they never drift apart.
 * Add Fiverr, Upwork, etc. here once the profiles exist.
 */
export const site = {
  name: "Narcis Nacev",
  email: "narcis.karanfilov@gmail.com",
  phone: "+389 71 344 010",
  phoneHref: "tel:+38971344010",
  /**
   * Public scheduling page (Cal.com / Calendly). While empty, "Book a call"
   * falls back to an email instead.
   */
  /** Web3Forms access key: public by design, it only lets forms send to the inbox above. */
  formAccessKey: "aaf7b423-d921-4c60-a8e0-df9076cc2d41",
  bookingUrl: "https://cal.com/narcisnacev/15min",
  socials: [
    { label: "GitHub", href: "https://github.com/NarcisNacev1" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nacevnarcis" }
  ]
};
