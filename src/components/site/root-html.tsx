import type { ReactNode, HTMLAttributes } from "react";
import { STYLESHEETS, type StylesheetSet } from "@/lib/stylesheets";
import "@/app/globals.css";

type BodyProps = HTMLAttributes<HTMLBodyElement> & Record<`data-${string}`, string>;

/**
 * Shared <html>/<head>/<body> shell for every root layout. Each page family on the live
 * site loads its own stylesheet set; we load the same files in the same order.
 */
export function RootHtml({
  set,
  htmlClassName,
  bodyProps,
  preload = [],
  children,
}: {
  set: StylesheetSet;
  htmlClassName?: string;
  bodyProps?: BodyProps;
  preload?: string[];
  children: ReactNode;
}) {
  return (
    <html lang="en" className={htmlClassName} suppressHydrationWarning>
      <head>
        {preload.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="" />
        ))}
        {STYLESHEETS[set].map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body {...bodyProps}>{children}</body>
    </html>
  );
}
