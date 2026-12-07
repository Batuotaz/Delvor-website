const industries = [
  ["Medical & Dental", "M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"],
  ["Automotive", "m5 10 2-5h10l2 5M3 16v-4l2-2h14l2 2v4H3Zm2 0v3m14-3v3M7 13h1m8 0h1"],
  ["Beauty & Wellness", "M12 20C7 20 3 17 3 11c4 0 7 2 9 5 2-3 5-5 9-5 0 6-4 9-9 9Zm0-4c-3-3-3-7 0-11 3 4 3 8 0 11Z"],
  ["Professional Services", "M3 7h18v13H3V7Zm5 0V4h8v3M3 12c5 3 13 3 18 0m-9 1v3"],
  ["Home Services", "m3 11 9-8 9 8M5 10v11h14V10m-9 11v-6h4v6"],
  ["Hospitality", "M3 6v14m18-9v9M3 17h18M3 13h6m0 4v-6h8c2 0 4 1 4 3v3"],
] as const;

export default function IndustryStrip() {
  return (
    <section className="industry-strip section-shell" aria-labelledby="industry-title">
      <h2 id="industry-title">Built for Local Businesses</h2>
      <ul className="industry-list">
        {industries.map(([label, path]) => (
          <li key={label}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d={path} />
            </svg>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
