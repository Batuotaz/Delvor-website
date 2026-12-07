import AuditForm from "./AuditForm";

const deliverables = [
  "Detailed Google Maps ranking heatmap",
  "Local competitor analysis",
  "Identification of missed visibility opportunities",
  "Personalized improvement recommendations",
];

export default function AuditSection({ sampleReportPath }: { sampleReportPath?: `/${string}.pdf` }) {
  return (
    <section id="free-audit" className="audit-band audit-band-intake" aria-labelledby="free-audit-title">
      <div className="audit-intake section-shell">
        <div className="audit-intake-copy">
          <p className="eyebrow">Free Google Maps Audit</p>
          <h2 id="free-audit-title">Discover What&apos;s Holding Your Business Back.</h2>
          <ul className="audit-checklist">
            {deliverables.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <p className="audit-intake-note">Personally reviewed. Tailored to your business. Completely free.</p>
          {sampleReportPath && (
            <a className="button button-quiet audit-sample-link" href={sampleReportPath} download>
              Download a Sample Audit Report (PDF)
            </a>
          )}
        </div>
        <AuditForm />
      </div>
    </section>
  );
}
