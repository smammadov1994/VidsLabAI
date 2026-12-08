/**
 * A page module's own stylesheet. The live shell appends it to <head> after the page's stylesheets
 * (shell.js `loadCss(def.css)`); a <link> rendered at the top of <body> lands at the same place in the cascade
 * (after every stylesheet the root layout loads), and is in the server HTML so nothing paints unstyled first.
 * No `precedence` prop on purpose: React would hoist it into its own ordering instead.
 */
export function PageStylesheet({ href }: { href: string }) {
  return <link rel="stylesheet" href={href} />;
}
