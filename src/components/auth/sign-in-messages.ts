/**
 * The live sign-in page's own words for an error a provider callback sends back (`?error=…&via=google|whop`, in the
 * query or after the #), and the address rules for `next` (live: auth/sign-in.js, top of the file).
 */

const EXPIRED_W = "That Whop sign-in expired or was already used. Start again with “Continue with Whop”.";
const EXPIRED_G = "That Google sign-in expired or was already used. Start again with “Continue with Google”.";
const EXPIRED = "That sign-in expired or was already used. Start again.";
export const TOO_MANY = "Too many tries. Wait a minute and try again.";

const COMMON: Record<string, string> = {
  no_access: "This email does not have access yet. Use the email on your membership, or enter an access code.",
  access_expired: "Your access has expired. Renew your membership to sign in.",
  membership_ended: "Your membership has ended. Your work and balance are still here: renew to sign in again.",
  account_disabled: "This account is disabled. Contact support if you think this is a mistake.",
  use_whop_sign_in: "Your membership is linked to Whop: use Continue with Whop.",
  signups_paused: "Sign-ups are paused for a little while. Please try again later. People who already have an account can sign in as usual.",
  too_many_requests: TOO_MANY,
};
const GENERIC_MESSAGES: Record<string, string> = {
  ...COMMON,
  access_denied: "Sign-in was cancelled.",
  account_not_linked: "An account with this email already exists. Use Email me a sign-in link instead.",
};
const WHOP_MESSAGES: Record<string, string> = {
  ...COMMON,
  no_membership: "This Whop account has no active VidsLab membership. Join on Whop, or continue with the Whop account you bought it with.",
  membership_ended: "Your VidsLab membership has ended. Renew it on Whop to sign in again: your work and balance are still here.",
  no_access: "This account does not have access yet. Use the email on your membership, or enter an access code.",
  account_not_linked: "An account with this email already exists. Use Email me a sign-in link, then connect Whop in Settings → Account.",
  whop_email_unverified: "Verify your email address on Whop first, then try again.",
  whop_email_missing: "Whop did not share your email address. Allow email access on Whop and try again.",
  whop_email_in_use: "Your Whop email is already used by another VidsLab account. Contact support and we will sort it out.",
  whop_unavailable: "We could not reach Whop just now. Try again in a minute.",
  access_denied: "Whop sign-in was cancelled.",
};
const GOOGLE_MESSAGES: Record<string, string> = {
  ...COMMON,
  google_email_unverified: "Google could not confirm this email address. Use Email me a sign-in link instead.",
  google_email_missing: "Google did not share your email address. Allow it and try again.",
  google_email_in_use: "This email is already connected to another Google account here. Contact support and we will sort it out.",
  account_not_linked: "An account with this email already exists. Use Email me a sign-in link, then connect Google in Settings → Account.",
  access_denied: "Google sign-in was cancelled.",
};
const STATE_CODES = ["state_not_found", "state_mismatch", "state_invalid", "invalid_code", "no_code", "nonce_binding_missing", "invalid_callback_request", "no_callback_url", "oauth_provider_not_found", "issuer_mismatch", "unable_to_get_user_info"];
for (const c of [...STATE_CODES, "whop_sign_in_failed"]) WHOP_MESSAGES[c] = EXPIRED_W;
for (const c of [...STATE_CODES, "google_sign_in_failed"]) GOOGLE_MESSAGES[c] = EXPIRED_G;
for (const c of [...STATE_CODES, "google_sign_in_failed", "whop_sign_in_failed"]) GENERIC_MESSAGES[c] = EXPIRED;
const own = (table: Record<string, string>, code: string) => (Object.prototype.hasOwnProperty.call(table, code) ? table[code] : undefined);

/** The error a callback sent back, as the page's own words, or null. */
export function errorFromUrl(params: URLSearchParams, hashParams: URLSearchParams): string | null {
  const code = params.get("error") || hashParams.get("error");
  if (code) {
    const via = params.get("via") || hashParams.get("via");
    if (via === "google") return own(GOOGLE_MESSAGES, code) || "Google sign-in did not work. Try again.";
    if (via === "whop") return own(WHOP_MESSAGES, code) || "Sign-in did not work. Try again.";
    return own(GENERIC_MESSAGES, code) || "Sign-in did not work. Try again.";
  }
  const refused = params.get("refused");
  return refused ? refused.slice(0, 300) : null;
}

/** The address loses its error marks once read (the hash too when it is the backend's own "#/sign-in" error address). */
export function clearErrorFromUrl(hashParams: URLSearchParams) {
  const q = new URLSearchParams(location.search);
  ["error", "error_description", "via", "refused"].forEach((k) => q.delete(k));
  const s = q.toString();
  const keepHash = /^#\/?sign-in\??$/.test(location.hash) || (/^#\/?sign-in\?/.test(location.hash) && hashParams.has("error")) ? "" : location.hash;
  history.replaceState(null, "", `${location.pathname}${s ? `?${s}` : ""}${keepHash}`);
}

// One site path: no "//", no backslash, no control characters.
export const SAFE_PATH = /^\/(?!\/)[^\s\\\u0000-\u001f\u007f]*$/;

/** Where to go once signed in (live NEXT): a path on this site that is not the sign-in page, else /home. */
export function nextFrom(raw: string): string {
  return SAFE_PATH.test(raw) && !raw.startsWith("/sign-in") && !/^\/dashboard\/?$/.test(raw) ? raw : "/home";
}
