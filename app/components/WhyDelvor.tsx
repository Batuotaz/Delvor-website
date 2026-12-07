import type { ReactNode } from "react";

const advantages = [
  ["Google Maps Specialists", "Local SEO focused on the searches that bring nearby customers to your business."],
  ["Data-Driven Decisions", "Use local rankings and competitor analysis to decide what to improve first."],
  ["Individual Strategy", "Focus on the searches and service areas that matter most to your business."],
  ["Measurable Progress", "Track ranking changes over time across your priority searches and locations."],
];

export default function WhyDelvor({ verifiedClientEvidence }: { verifiedClientEvidence?: ReactNode }) {
  return (
    <section className="audit-trust section-shell" aria-labelledby="why-delvor-title">
      <div className="audit-trust-intro">
        <div>
          <p className="eyebrow">Why DELVOR</p>
          <h2 id="why-delvor-title">Your Growth. Our Focus.</h2>
        </div>
        <p>DELVOR specializes in Local SEO and Google Maps ranking improvements. We build your visibility strategy around your business, the areas you serve and the competitors your customers see.</p>
      </div>
      <ul className="audit-trust-list">
        {advantages.map(([title, description]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
      <div className="audit-trust-contact">
        <div>
          <h3>Paulius Skiotys</h3>
          <p>Founder of DELVOR</p>
        </div>
        <p>Work directly with the person responsible for your local visibility strategy.</p>
        <a href="mailto:paulius@delvor.lt">paulius@delvor.lt</a>
      </div>
      {verifiedClientEvidence}
    </section>
  );
}
