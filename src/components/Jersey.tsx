/** A club jersey: name and number, as on the timetable. */
export default function Jersey({ n, name, kit }: { n: number | null; name: string; kit: number }) {
  return (
    <svg className={`js k${kit % 3}`} viewBox="0 0 120 134" aria-hidden="true">
      <path className="js-b" d="M39 7 19 15 3 46l20 10 6-9v77c20 6 42 6 62 0V47l6 9 20-10-16-31-20-8c-8 13-34 13-42 0z" />
      <path className="js-s" d="M3 46l20 10 2.400-3.600-20-10.400zM117 46 97 56l-2.400-3.600 20-10.400zM29 112c20 6 42 6 62 0v5c-20 6-42 6-62 0z" />
      <path className="js-n" d="M39 7c8 13 34 13 42 0l-5-2c-6 9-26 9-32 0z" />
      <text x="60" y="44" textAnchor="middle" className="js-t" textLength={name.length > 7 ? 54 : undefined} lengthAdjust="spacingAndGlyphs">{name.toUpperCase()}</text>
      {n !== null ? <text x="60" y="94" textAnchor="middle" className="js-d">{n}</text> : <image href="/shield.svg" x="38" y="50" width="44" height="50" />}
    </svg>
  );
}
