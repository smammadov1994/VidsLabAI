/** A section's number and name over its heading, as on the front page. */
export const Kicker = ({ n, label }: { n: string; label: string }) => (
  <p className="vlpr-k">
    <span>{n}</span>
    {label}
  </p>
);
