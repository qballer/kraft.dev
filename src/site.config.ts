/**
 * Site-wide settings and external links.
 * PLACEHOLDER: a link set to `null` is not live yet; the page shows "coming soon" instead.
 */
export const site = {
  name: 'Kraft Dev',
  url: 'https://kraft.dev',
  tagline: 'Engineering Kraft in the age of AI agents',
  description:
    'Kraft Dev is a monthly in-person meetup in Tel Aviv for engineers, engineering leaders and product builders: engineering craft in the age of AI agents.',
} as const;

export const links = {
  /** Luma event page for the next meetup: shows a register button when set. Meetup #1 was https://luma.com/mbvm63vq. */
  luma: null as string | null,
  /** Kraft Dev calendar on Luma: subscribers get an email when a new meetup is published. */
  lumaCalendar: 'https://luma.com/kraft-dev',
};

/**
 * Google Form that receives the "Join the WhatsApp community" form (responses land in Doron's Google account).
 * Fields are posted as form-encoded entry.<id> values; empty string disables the form.
 */
export const joinFormEndpoint: string =
  'https://docs.google.com/forms/d/e/1FAIpQLSe5sxT61-_doAk1WbFjIwyykqLDFIXLXcPKSw1sX6JcfaClOg/formResponse';

/** Google Form entry ids for each field of the join form. */
export const joinFormFields: Record<string, string> = {
  fullName: 'entry.617977784',
  company: 'entry.1845830470',
  role: 'entry.1896308029',
  email: 'entry.1921723595',
  phone: 'entry.436260838',
  linkedin: 'entry.1342158336',
};

/** Google Tag Manager container id (GA4 is configured inside GTM). Empty string = nothing loaded. */
export const gtmContainerId: string = 'GTM-WX9PVFV8';
