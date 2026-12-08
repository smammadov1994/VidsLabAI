"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { clearErrorFromUrl, errorFromUrl, nextFrom } from "./sign-in-messages";
import {
  CheckEmailScreen,
  ForgotScreen,
  LinkSentScreen,
  NewPasswordScreen,
  SignInScreen,
  SigningInScreen,
  TwoFactorScreen,
  type Screen,
} from "./sign-in-screens";

/**
 * div#card: which screen shows, routed from the address exactly like the bottom of the live auth/sign-in.js.
 * The server render is the plain sign-in screen (what the live page draws for a bare /sign-in); the address is read once
 * mounted.
 */

const TITLES: Record<Exclude<Screen["kind"], "sign-in" | "new-password">, string> = {
  "link-sent": "Check your email",
  "check-email": "Check your email",
  forgot: "Forgot your password?",
  "two-factor": "Enter your code",
  "signing-in": "Signing you in",
};
const NEW_PASSWORD_TITLES = { reset: "Set a new password", "sign-up": "Finish creating your account", confirm: "Confirm your email" };

function titleOf(s: Screen): string {
  if (s.kind === "sign-in") return "Sign in";
  if (s.kind === "new-password") return NEW_PASSWORD_TITLES[s.mode];
  return TITLES[s.kind];
}

type View = { screen: Screen; drawn: number; next: string; withPassword: boolean };

export function SignInCard() {
  // `drawn` counts moves: every move to a screen draws it fresh (the live page replaces the card's children each time).
  const [view, setView] = useState<View>({ screen: { kind: "sign-in", email: "", error: null }, drawn: 0, next: "/home", withPassword: false });
  const { screen, drawn, next, withPassword } = view;

  const go = useCallback((s: Screen) => setView((v) => ({ ...v, screen: s, drawn: v.drawn + 1 })), []);

  // The address is read and cleaned once per page load (a second run, e.g. React's dev double effect, would read the
  // already-cleaned address and lose the error).
  const routed = useRef(false);
  useEffect(() => {
    const reload = () => location.reload();
    window.addEventListener("hashchange", reload);
    if (routed.current) return () => window.removeEventListener("hashchange", reload);
    routed.current = true;
    const params = new URLSearchParams(location.search);
    const hashPath = (location.hash.replace(/^#\/?/, "").split("?")[0] || "").replace(/\/+$/, "");
    const hashParams = new URLSearchParams(location.hash.split("?")[1] || "");
    const nextPath = nextFrom(params.get("next") || "");
    // `mode` (?mode=up, from "Get started") is read here for parity, but the live page draws the same one screen for new
    // and returning people (sign-in.js calls signInScreen("in", …) whatever the mode), so it changes nothing.
    void params.get("mode");

    const token = hashParams.get("token") || "";
    const firstError = errorFromUrl(params, hashParams);
    clearErrorFromUrl(hashParams);
    let first: Screen;
    if (hashPath === "email-link" && token) first = { kind: "signing-in", token };
    else if (hashPath === "reset-password" && token) first = { kind: "new-password", mode: "reset", token };
    else if (hashPath === "confirm-sign-up" && token) first = { kind: "new-password", mode: "sign-up", token };
    else if (hashPath === "confirm-email" && token) first = { kind: "new-password", mode: "confirm", token };
    else if (hashPath === "forgot-password") first = { kind: "forgot", prefill: hashParams.get("email") || "" };
    else if (hashPath === "two-factor") first = { kind: "two-factor", next: hashParams.get("next") || nextPath, backup: false };
    // A claim link needs the backend's preview of the account; with none here it ends like a failed preview does live.
    else if (hashPath === "sign-in/claim" && hashParams.get("ticket")) first = { kind: "sign-in", email: "", error: "That link has expired. Sign in again." };
    else first = { kind: "sign-in", email: (params.get("email") || "").trim().slice(0, 254), error: firstError };
    // The address is only readable once mounted (the server HTML is the plain screen, so hydration matches): one update.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setView((v) => ({ screen: first, drawn: v.drawn + 1, next: nextPath, withPassword: params.has("password") }));

    // A link opened in this very tab changes only the part after "#": start the page over so it reads it (listener above).
    return () => window.removeEventListener("hashchange", reload);
  }, []);

  useEffect(() => {
    document.title = `${titleOf(screen)} · VidsLab`;
  }, [screen]);

  const common = { go, next };
  const key = `${screen.kind}-${drawn}`;
  return (
    <div className="card" id="card" aria-live="polite">
      {screen.kind === "sign-in" ? (
        <SignInScreen key={key} {...common} {...screen} withPassword={withPassword} />
      ) : screen.kind === "link-sent" ? (
        <LinkSentScreen key={key} {...common} {...screen} />
      ) : screen.kind === "check-email" ? (
        <CheckEmailScreen key={key} {...common} {...screen} />
      ) : screen.kind === "forgot" ? (
        <ForgotScreen key={key} {...common} {...screen} />
      ) : screen.kind === "new-password" ? (
        <NewPasswordScreen key={key} {...common} {...screen} />
      ) : screen.kind === "two-factor" ? (
        <TwoFactorScreen key={key} {...common} {...screen} />
      ) : (
        <SigningInScreen key={key} {...common} {...screen} />
      )}
    </div>
  );
}
