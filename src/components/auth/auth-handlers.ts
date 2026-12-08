/*
 * AUTH PLUG-IN POINT. This sign-in page is a look-alike of the live one and is deliberately NOT wired to any backend:
 * nothing here sends an email address, a password, a token or anything else off the page, no human check (Turnstile) is
 * loaded, and Continue with Google starts no OAuth flow. The project owner connects their own auth by replacing these
 * functions; the screens call them exactly where the live page calls its /api/auth/* endpoints.
 *
 * Contract: resolve on success, reject with an Error (its message is shown under the form; `code` selects the live
 * page's special cases, e.g. "invalid_link") on failure.
 */

export type AuthContext = {
  /** Where to go once signed in: a path on this site (the live page's `next`, "/home" by default). */
  next: string;
};

export class AuthError extends Error {
  code: string | null;
  constructor(message: string, code: string | null = null) {
    super(message);
    this.code = code;
  }
}

const notConnected = () => new AuthError("Sign-in is not connected yet.");

export const authHandlers = {
  /** Continue with Google. Live: POST /api/auth/email/consent, POST /api/auth/sign-in/social, then location.assign(url). */
  continueWithGoogle(_ctx: AuthContext): void {
    // No-op on purpose: plug your OAuth start in here.
  },

  /**
   * Email me a sign-in link. Live: POST /api/auth/email/sign-in-link; on success the page shows "Check your email".
   * Resolves without sending anything, so the same success screen shows locally.
   */
  async requestSignInLink(_email: string, _ctx: AuthContext): Promise<void> {
    // No-op on purpose: send your sign-in link here.
  },

  /** "Send the link again" after a confirm-your-email screen. Live: POST /api/auth/send-verification-email. */
  async resendVerificationEmail(_email: string): Promise<void> {
    // No-op on purpose.
  },

  /** Forgot password. Live: POST /api/auth/request-password-reset; its answer is the same for every address. */
  async requestPasswordReset(_email: string): Promise<void> {
    // No-op on purpose.
  },

  /** Email + password. Live: POST /api/auth/sign-in/email, then on to `next`. */
  async signInWithPassword(_email: string, _password: string, _ctx: AuthContext): Promise<{ twoFactor?: boolean }> {
    throw notConnected();
  },

  /** The emailed link was opened (#/email-link?token=…). Live: POST /api/auth/email/sign-in-link/verify. */
  async verifySignInLink(_token: string): Promise<{ next?: string; twoFactor?: boolean }> {
    throw new AuthError("That sign-in link has expired or was already used.", "invalid_link");
  },

  /** The two-step code. Live: POST /api/auth/two-factor/verify-totp or /verify-backup-code. */
  async verifyTwoFactor(_code: string, _backup: boolean, _trustDevice: boolean): Promise<void> {
    throw notConnected();
  },

  /** A new password from an emailed link. Live: /api/auth/reset-password (reset) or /api/auth/email/confirm. */
  async setPassword(_kind: "reset" | "sign-up" | "confirm", _token: string, _password: string): Promise<void> {
    throw notConnected();
  },
};
