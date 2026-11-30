// ============ Site-wide settings ============
// Change your booking page or form key here — every page picks it up.

// Your Calendly public page URL
export const BOOKING_URL = 'https://calendly.com/david-btaylor';

// Web3Forms access key. Web3Forms keys are public by design (they are sent from the browser).
// A PUBLIC_WEB3FORMS_KEY build variable overrides this default (see .env.example).
const DEFAULT_FORM_KEY = '7ddd043d-d5e1-492a-b80c-e3d6c9699cf1';
export const FORM_KEY = (import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined) || DEFAULT_FORM_KEY;

export const SITE = {
  name: 'Taylored AI',
  url: 'https://tayloredai.com',
  email: 'contact@tayloredai.com',
};