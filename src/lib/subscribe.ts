// Newsletter signup (homepage + end of every guide).
//
// The signup posts straight to a Google Form (native HTML form POST to
// the form's formResponse endpoint — no iframe, no new service, no cost).
// The form itself must be created once in the user's own browser, signed
// in as Google account "溜达虎":
//   1. Create a Google Form titled "SubLive 每周一个追剧小技巧" with ONE
//      question: email, required, email-format validation; answers go to
//      a linked Google Sheet.
//   2. From the form's live URL take the formResponse endpoint:
//      https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
//   3. From the form's pre-filled-link / page source take the email
//      question's entry id, e.g. "entry.1234567890".
//   4. Fill the two constants below, rebuild, and verify a test submit
//      lands in the Sheet before pushing to main.
//
// Until both are filled in, SubscribeCard renders nothing — the site
// never shows a form that posts nowhere.
export const SUBSCRIBE_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSfD7DRaRbjkqQIf89RZRPtxSVzBclZCU_2eWHr9DHj9mVcU1A/formResponse';
export const SUBSCRIBE_EMAIL_ENTRY = 'entry.1274271562';
