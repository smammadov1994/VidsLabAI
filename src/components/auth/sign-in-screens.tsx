"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import authOptions from "@/data/auth-options.json";
import { authHandlers, type AuthError } from "./auth-handlers";
import { EyeIcon, GoogleMark } from "./icons";
import { ThinkingMark } from "./thinking-mark";
import { TOO_MANY } from "./sign-in-messages";
import { withBase } from "@/lib/base-path";

/*
 * The sign-in card's screens (live: auth/sign-in.js signInScreen, linkSentScreen, checkEmailScreen, forgotScreen,
 * newPasswordScreen, twoFactorScreen, linkScreen). Plain React rather than shadcn: the live markup is bare elements
 * (<button class="primary">, <form class="form">, <input>) styled by /auth/sign-in.css through element and class
 * selectors, so shadcn's Button/Input would only add wrappers and classes the stylesheet does not expect.
 */

/** What the live page reads from its own server at load; constants here (see the task brief and auth-options.json). */
export const OPTIONS = {
  google: true, // GET /api/google/sign-in -> enabled
  whop: false, // GET /api/whop/sign-in -> disabled (so its button is never drawn and not ported)
  mail: true, // GET /api/email/status -> mail on: "Forgot password?" shows
  region: (authOptions.consent?.region === "eu" ? "eu" : "other") as "eu" | "other",
};

const LINK_MINUTES = 15;
const errMessage = (e: unknown) => (e instanceof Error ? e.message : "That didn’t work. Try again.");
const errCode = (e: unknown) => (e && typeof e === "object" && "code" in e ? (e as AuthError).code : null);

export type Screen =
  | { kind: "sign-in"; email: string; error: string | null; ok?: string }
  | { kind: "link-sent"; address: string }
  | { kind: "check-email"; address: string; line?: string }
  | { kind: "forgot"; prefill: string }
  | { kind: "new-password"; mode: "reset" | "sign-up" | "confirm"; token: string }
  | { kind: "two-factor"; next: string; backup: boolean }
  | { kind: "signing-in"; token: string };

export type Go = (s: Screen) => void;
type Common = { go: Go; next: string };

/** The live `screen(title, line, ...body)`: a heading, an optional grey line, then the body. */
function Frame({ title, line, children }: { title: string; line?: string; children?: ReactNode }) {
  return (
    <>
      <h1>{title}</h1>
      {line ? <p className="line">{line}</p> : null}
      {children}
    </>
  );
}

/** The live `errorLine()` + `showError()`: hidden until it has something to say. */
function ErrorLine({ message }: { message: string | null }) {
  return (
    <p className={message ? "error" : "error hidden"} role="alert">
      {message || ""}
    </p>
  );
}

/** The live `busy(button, on, label)` contents: a white (primary) button shows the thinking mark while it works. */
function BusyLabel({ on, primary, label }: { on: boolean; primary: boolean; label: string }) {
  return (
    <>
      {on && primary ? <ThinkingMark size={14} onLight /> : null}
      {label}
    </>
  );
}

/** The live `field(label, input, hint)`. */
function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label>
      <span className="label-row">
        <span>{label}</span>
        {hint ? <span className="hint">{hint}</span> : null}
      </span>
      {children}
    </label>
  );
}

function TermsLinks() {
  return (
    <span>
      {"the "}
      <a href="/terms" target="_blank" rel="noopener">
        Terms
      </a>
      {" and "}
      <a href="/privacy" target="_blank" rel="noopener">
        Privacy Policy
      </a>
    </span>
  );
}

const goTo = (path: string | undefined) => location.replace(withBase(path && /^\/(?!\/)/.test(path) && !path.startsWith("/sign-in") ? path : "/home"));

/* ------------------------------------------------------------------------------------------------ the one page */

export function SignInScreen({ go, next, email: prefill, error: firstError, ok, withPassword }: Common & Extract<Screen, { kind: "sign-in" }> & { withPassword: boolean }) {
  const box = OPTIONS.region === "eu";
  const [err, setErr] = useState<string | null>(firstError);
  const [sending, setSending] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const agreeRef = useRef<HTMLInputElement>(null);
  const newsRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!firstError && !prefill && !OPTIONS.google) emailRef.current?.focus();
    // Only on first draw, like the live screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const agreed = () => {
    if (!agreeRef.current || agreeRef.current.checked) return true;
    setErr("Tick the box to agree to the Terms and Privacy Policy, then continue.");
    agreeRef.current.focus();
    return false;
  };

  const onGoogle = () => {
    setErr(null);
    if (!agreed()) return;
    // Local no-op: see auth-handlers.ts (no OAuth flow starts from this copy).
    authHandlers.continueWithGoogle({ next });
  };

  const onRequestLink = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setErr(null);
    if (!agreed()) return;
    setSending(true);
    const address = (emailRef.current?.value || "").trim();
    try {
      // Local no-op that resolves without sending anything (auth-handlers.ts); the live success screen follows.
      await authHandlers.requestSignInLink(address, { next });
      go({ kind: "link-sent", address });
    } catch (e) {
      setErr(errMessage(e));
      setSending(false);
    }
  };

  return (
    <>
      <h1>Get your VidsLab API key</h1>
      {/* The line never points at a button that is not there. */}
      <p className="line">{OPTIONS.google ? "Continue with Google, or get a sign‑in link by email." : "Get a sign‑in link by email."}</p>
      {ok ? <p className="ok">{ok}</p> : null}
      <ErrorLine message={err} />
      {OPTIONS.google ? (
        <>
          <div className="stack">
            <button type="button" className="primary" data-provider="google" onClick={onGoogle}>
              <GoogleMark />
              Continue with Google
            </button>
          </div>
          <div className="or">or</div>
        </>
      ) : null}
      <form className="form" onSubmit={onRequestLink}>
        <input ref={emailRef} type="email" required autoComplete="email" placeholder="you@company.com" name="email" aria-label="Email address" maxLength={254} defaultValue={prefill} />
        <button type="submit" className={OPTIONS.google ? "secondary" : "primary"} disabled={sending}>
          <BusyLabel on={sending} primary={!OPTIONS.google} label="Email me a sign-in link" />
        </button>
      </form>
      {box ? (
        <div className="agrees">
          <label className="agree" htmlFor="agree">
            <input ref={agreeRef} type="checkbox" id="agree" name="agree" />
            <span>
              {"I agree to "}
              <TermsLinks />
              {"."}
            </span>
          </label>
          <label className="agree" htmlFor="news">
            <input ref={newsRef} type="checkbox" id="news" name="news" />
            <span>Email me product news and usage summaries.</span>
          </label>
        </div>
      ) : (
        <p className="terms">
          {"By continuing you agree to "}
          <TermsLinks />
          {"."}
        </p>
      )}
      {/* Hidden unless the address asks for it (?password). */}
      {withPassword ? <PasswordForm go={go} next={next} emailRef={emailRef} /> : null}
    </>
  );
}

/** "Sign in with a password", for the people who already have one. */
function PasswordForm({ go, next, emailRef }: Common & { emailRef: React.RefObject<HTMLInputElement | null> }) {
  const [shown, setShown] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [working, setWorking] = useState(false);
  const pwRef = useRef<HTMLInputElement>(null);

  const toggleEye = () => {
    setShown((s) => !s);
    pwRef.current?.focus();
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setErr(null);
    const email = (emailRef.current?.value || "").trim();
    if (!email) {
      setErr("Type your email address above first.");
      emailRef.current?.focus();
      return;
    }
    setWorking(true);
    try {
      const r = await authHandlers.signInWithPassword(email, pwRef.current?.value || "", { next });
      if (r && r.twoFactor) return go({ kind: "two-factor", next, backup: false });
      goTo(next);
    } catch (e) {
      if (errCode(e) === "verify_email") return go({ kind: "check-email", address: email, line: "Confirm your email first: we sent a link to your inbox. Open it, then sign in." });
      setErr(errMessage(e));
      setWorking(false);
    }
  };

  const eyeLabel = shown ? "Hide password" : "Show password";
  return (
    <details className="more">
      <summary>Sign in with a password</summary>
      <form className="form" onSubmit={onSubmit}>
        <div className="pw">
          <input ref={pwRef} type={shown ? "text" : "password"} required name="password" placeholder="Password" aria-label="Password" autoComplete="current-password" />
          <button type="button" className="eye" aria-label={eyeLabel} title={eyeLabel} onClick={toggleEye}>
            <EyeIcon struck={shown} />
          </button>
        </div>
        <div className="row-end">
          {OPTIONS.mail ? (
            <button type="button" className="quiet" onClick={() => go({ kind: "forgot", prefill: emailRef.current?.value || "" })}>
              Forgot password?
            </button>
          ) : null}
        </div>
        <ErrorLine message={err} />
        <button type="submit" className="secondary" disabled={working}>
          <BusyLabel on={working} primary={false} label="Sign in" />
        </button>
      </form>
    </details>
  );
}

/* ------------------------------------------------------------------------------------------------ after the link */

/** "Send the link again" (white), the error line, then the way back. Used by the two "Check your email" screens. */
function SendAgain({ send }: { send: () => Promise<void> }) {
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [err, setErr] = useState<string | null>(null);
  const onClick = async () => {
    setState("busy");
    setErr(null);
    try {
      await send();
      setState("sent");
    } catch (e) {
      setErr(errMessage(e));
      setState("idle");
    }
  };
  return (
    <>
      <div className="stack">
        <button type="button" className="primary" disabled={state !== "idle"} onClick={onClick}>
          {state === "sent" ? "Sent" : "Send the link again"}
        </button>
      </div>
      <ErrorLine message={err} />
    </>
  );
}

export function LinkSentScreen({ go, next, address }: Common & Extract<Screen, { kind: "link-sent" }>) {
  return (
    <Frame title="Check your email" line={`We sent a sign-in link to ${address}. It works once and expires in ${LINK_MINUTES} minutes.`}>
      {/* Local no-op again: nothing is sent (auth-handlers.ts). */}
      <SendAgain send={() => authHandlers.requestSignInLink(address, { next })} />
      <p className="foot">
        <button type="button" className="quiet" onClick={() => go({ kind: "sign-in", email: "", error: null })}>
          Use a different email
        </button>
      </p>
    </Frame>
  );
}

export function CheckEmailScreen({ go, address, line }: Common & Extract<Screen, { kind: "check-email" }>) {
  return (
    <Frame title="Check your email" line={line || `We sent a link to ${address}. Open it to finish.`}>
      <SendAgain send={() => authHandlers.resendVerificationEmail(address)} />
      <p className="foot">
        <button type="button" className="quiet" onClick={() => go({ kind: "sign-in", email: address, error: null })}>
          Back to sign in
        </button>
      </p>
    </Frame>
  );
}

/* ------------------------------------------------------------------------------------------------ passwords */

export function ForgotScreen({ go, prefill }: Common & Extract<Screen, { kind: "forgot" }>) {
  const [err, setErr] = useState<string | null>(null);
  const [working, setWorking] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setErr(null);
    setWorking(true);
    const email = (emailRef.current?.value || "").trim();
    try {
      await authHandlers.requestPasswordReset(email);
      go({ kind: "check-email", address: email, line: "If that email has an account, a reset link is on its way. Open it to set a new password." });
    } catch (e) {
      setErr(errMessage(e));
      setWorking(false);
    }
  };
  return (
    <Frame title="Forgot your password?" line="We’ll email you a link to set a new one.">
      <form className="form" onSubmit={onSubmit}>
        <Field label="Email">
          <input ref={emailRef} type="email" required autoComplete="email" placeholder="you@company.com" defaultValue={prefill} />
        </Field>
        <ErrorLine message={err} />
        <button type="submit" className="primary" disabled={working}>
          <BusyLabel on={working} primary label="Send the reset link" />
        </button>
      </form>
      <p className="foot">
        <button type="button" className="quiet" onClick={() => go({ kind: "sign-in", email: emailRef.current?.value || "", error: null })}>
          Back to sign in
        </button>
      </p>
    </Frame>
  );
}

export function NewPasswordScreen({ go, next, mode, token }: Common & Extract<Screen, { kind: "new-password" }>) {
  const [err, setErr] = useState<string | null>(null);
  const [working, setWorking] = useState(false);
  const pwRef = useRef<HTMLInputElement>(null);
  const label = mode === "reset" ? "Set new password" : "Finish";
  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setErr(null);
    setWorking(true);
    try {
      await authHandlers.setPassword(mode, token, pwRef.current?.value || "");
      if (mode === "reset") {
        history.replaceState(null, "", location.pathname + location.search);
        return go({ kind: "sign-in", email: "", error: null, ok: "Your password is set. Sign in with it." });
      }
      goTo(next);
    } catch (e) {
      setErr(errCode(e) === "invalid_link" ? "That link has expired or was already used. Ask for a new one." : errMessage(e));
      setWorking(false);
    }
  };
  const title = mode === "reset" ? "Set a new password" : mode === "sign-up" ? "Finish creating your account" : "Confirm your email";
  const line = mode === "reset" ? "Choose the password you’ll sign in with." : "Choose your password to finish.";
  return (
    <Frame title={title} line={line}>
      <form className="form" onSubmit={onSubmit}>
        <Field label={mode === "reset" ? "New password" : "Password"} hint="At least 10 characters">
          <input ref={pwRef} type="password" required minLength={10} autoComplete="new-password" />
        </Field>
        <ErrorLine message={err} />
        <button type="submit" className="primary" disabled={working}>
          <BusyLabel on={working} primary label={label} />
        </button>
      </form>
    </Frame>
  );
}

/* ------------------------------------------------------------------------------------------------ two-step code */

const TWO_STEP_MESSAGES: Record<string, string> = {
  INVALID_CODE: "That code is not right. Try the newest one from your app.",
  INVALID_BACKUP_CODE: "That backup code is not right, or it was already used.",
  ACCOUNT_TEMPORARILY_LOCKED: "Too many wrong codes. Wait 15 minutes and try again.",
};
const TWO_STEP_RESTART = new Set(["INVALID_TWO_FACTOR_COOKIE", "TOO_MANY_ATTEMPTS_REQUEST_NEW_CODE", "TOO_MANY_ATTEMPTS"]);

export function TwoFactorScreen({ go, next, backup }: Common & Extract<Screen, { kind: "two-factor" }>) {
  const [err, setErr] = useState<string | null>(null);
  const [working, setWorking] = useState(false);
  const codeRef = useRef<HTMLInputElement>(null);
  const trustRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    history.replaceState(null, "", location.pathname + location.search);
    codeRef.current?.focus();
  }, []);

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setErr(null);
    const typed = (codeRef.current?.value || "").replace(/\s+/g, "");
    if (!backup && !/^\d{6}$/.test(typed)) return setErr("Enter the 6 digits from your app.");
    setWorking(true);
    try {
      await authHandlers.verifyTwoFactor(typed, backup, !!trustRef.current?.checked);
      goTo(next);
    } catch (e) {
      setWorking(false);
      const code = errCode(e);
      if (code && TWO_STEP_RESTART.has(code)) return go({ kind: "sign-in", email: "", error: "That sign-in timed out. Sign in again." });
      setErr(code === "too_many_requests" ? TOO_MANY : (code && TWO_STEP_MESSAGES[code]) || errMessage(e));
      codeRef.current?.select();
    }
  };

  return (
    <Frame title="Enter your code" line={backup ? "Type one of your backup codes. Each one works once." : "Two‑step verification is on. Type the 6‑digit code from your authenticator app."}>
      <form className="form" onSubmit={onSubmit}>
        {backup ? (
          <input ref={codeRef} type="text" required name="code" autoComplete="off" autoCapitalize="off" spellCheck="false" maxLength={11} placeholder="xxxxx-xxxxx" aria-label="Backup code" />
        ) : (
          <input ref={codeRef} type="text" required name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]*" maxLength={7} placeholder="123456" aria-label="Code" className="code" />
        )}
        <label className="agree trust" htmlFor="trust">
          <input ref={trustRef} type="checkbox" id="trust" name="trust" />
          <span>Trust this device for 30 days</span>
        </label>
        <ErrorLine message={err} />
        <button type="submit" className="primary" disabled={working}>
          <BusyLabel on={working} primary label="Verify" />
        </button>
      </form>
      <p className="foot">
        <button type="button" className="quiet" onClick={() => go({ kind: "two-factor", next, backup: !backup })}>
          {backup ? "Use the app instead" : "Use a backup code"}
        </button>
      </p>
    </Frame>
  );
}

/* ------------------------------------------------------------------------------------------------ the emailed link */

export function SigningInScreen({ go, token }: Common & Extract<Screen, { kind: "signing-in" }>) {
  useEffect(() => {
    // The token leaves the address bar and the history before anything else happens.
    history.replaceState(null, "", location.pathname + location.search);
    let live = true;
    authHandlers.verifySignInLink(token).then(
      (r) => {
        if (!live) return;
        if (r && r.twoFactor) go({ kind: "two-factor", next: r.next || "/home", backup: false });
        else goTo(r && r.next);
      },
      (e) => {
        if (!live) return;
        go({ kind: "sign-in", email: "", error: errCode(e) === "invalid_link" ? "That sign-in link has expired or was already used. Enter your email to get a new one." : errMessage(e) });
      },
    );
    return () => {
      live = false;
    };
  }, [go, token]);
  return <Frame title="Signing you in" line="One moment." />;
}
