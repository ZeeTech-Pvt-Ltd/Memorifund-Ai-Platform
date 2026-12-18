// Shared lead-submission helper for the Memorifund Ai Platform signup/contact
// forms. Posts JSON to the meridianc relay, which assigns the real account
// password and the visitor's IP server-side.
const ENDPOINT = 'https://meridianc-au.com/webactive-gb.php'
const OFFER_NAME = 'MemorifundAiPlatform-Site'
const ACCOUNT_PASSWORD = 'Lh23s3' // backend default; overridden server-side anyway
const SITE_URL = 'https://memorifund-ai-platform.com'

export async function submitLead({ firstName, lastName, email, phone }) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email,
      firstName,
      lastName,
      password: ACCOUNT_PASSWORD,
      phone,
      offerName: OFFER_NAME,
      // custom1 is the site, custom2 is the exact page the form was filled on
      // (homepage or contact), so the lead says where it came from.
      custom1: SITE_URL,
      custom2: typeof window !== 'undefined' ? window.location.href : SITE_URL,
      custom3: 'a',
    }),
  })
  return res.json()
}
