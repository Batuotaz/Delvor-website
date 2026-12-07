import Link from "next/link";
import AuditSection from "./components/AuditSection";
import GeoGridComparison from "./components/GeoGridComparison";
import IndustryStrip from "./components/IndustryStrip";
import WhyDelvor from "./components/WhyDelvor";
import { auditCta } from "./data/audit-copy";

const comparison = [
  {
    title: "Google Ads",
    points: [
      "Ongoing advertising costs.",
      "Visibility tied to advertising spend.",
      "Paid traffic stops when campaigns stop.",
      "Sponsored search placement.",
    ],
  },
  {
    title: "DELVOR Local SEO",
    points: [
      "No cost per organic click.",
      "Build stronger organic visibility.",
      "Long-term ranking strategy.",
      "Organic Google Maps presence.",
    ],
  },
];

const services = [
  {
    icon: "↗",
    title: "Google Maps Ranking Growth",
    description: "Find where your visibility drops and focus on the searches that matter to your business.",
  },
  {
    icon: "◎",
    title: "Top 3 Ranking Strategy",
    description: "Prioritize the search terms and areas where you have a realistic opportunity to compete for Top 3 positions.",
  },
  {
    icon: "≋",
    title: "Local Competitor Analysis",
    description: "See which businesses show up ahead of you and where you have room to improve.",
  },
  {
    icon: "✓",
    title: "Done-for-You Local SEO",
    description: "We handle your local SEO growth while you focus on running your business.",
  },
  {
    icon: "↻",
    title: "Ongoing Ranking Monitoring",
    description: "Track your Google Maps ranking progress over time.",
  },
];

const steps = [
  ["Request Your Free Audit", "Share your business details so we can analyze your Google Maps visibility."],
  ["Discover Your Opportunities", "Receive an assessment of your rankings, competitors and areas for improvement."],
  ["Grow with DELVOR", "We develop an individual approach based on your business, location and competition."],
];

const faqs = [
  ["What does the free Google Maps audit include?", "We map where your business ranks for relevant searches, compare nearby competitors and recommend what to improve first. We confirm heatmap coverage during your review."],
  ["How does DELVOR improve my Google Maps visibility?", "We use your rankings and competitor data to prioritize local SEO work, then track how your visibility changes across the searches and areas you serve."],
  ["How long does it take to see improvements?", "Timing depends on where you rank today, which searches you target and how competitive your area is. We discuss what to expect after reviewing your business."],
  ["Do I need to manage anything myself?", "Share your business details for the audit. If we work together, DELVOR handles the agreed SEO work and keeps you informed about progress and decisions that need your input."],
  ["How much does DELVOR cost?", "The audit is free. We quote ongoing SEO individually after the audit, based on your goals, competition and the work involved."],
  ["What happens after I receive my free audit?", "You can act on the recommendations yourself or discuss an ongoing SEO plan with Paulius. The decision is yours."],
];

export default function Home() {
  return (
    <main className="audit-home">
      <section className="audit-hero section-shell">
        <div className="audit-hero-copy">
          <p className="eyebrow">Google Maps Growth</p>
          <h1>
            <span>Rank Higher.</span>{" "}
            <span>Get Found.</span>{" "}
            <span>Win More Customers.</span>
          </h1>
          <p className="audit-lede">
            We help local businesses climb Google Maps rankings, compete for Google&apos;s Top 3 positions and attract more customers searching for their services.
          </p>
          <div className="button-row">
            <Link className="button button-primary" href="#free-audit">{auditCta}</Link>
            <Link className="button button-quiet" href="#how-it-works">See How It Works</Link>
          </div>
          <p className="hero-assurance">Free audit · No credit card required · No obligation</p>
        </div>
        <figure className="audit-hero-visual">
          <GeoGridComparison />
          <figcaption>Illustrative rankings for a fictional business.</figcaption>
        </figure>
      </section>

      <IndustryStrip />

      <section id="why-maps" className="audit-band" aria-labelledby="why-maps-title">
        <div className="audit-matters section-shell">
          <h2 id="why-maps-title">Stop Relying on Paid Clicks Alone.</h2>
          <div className="matter-compare">
            {comparison.map(({ title, points }, index) => (
              <div className={index === 0 ? "matter-card" : "matter-card matter-card-featured"} key={title}>
                <h3>{title}</h3>
                <ul className="audit-checklist">
                  {points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="audit-services section-shell">
        <div className="section-heading">
          <p className="eyebrow">What DELVOR Does</p>
          <h2>Your Google Maps Growth. Handled for You.</h2>
          <p>
            We help nearby customers discover your business when they search for the services you offer.
          </p>
          <p className="audit-service-scope">Start with a free audit. Ongoing SEO is a separate paid service.</p>
        </div>
        <div>
          <ul className="service-list">
            {services.map(({ icon, title, description }) => (
              <li key={title}>
                <span aria-hidden="true">{icon}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link className="button button-primary service-cta" href="#free-audit">{auditCta}</Link>
        </div>
      </section>

      <section id="how-it-works" className="audit-band" aria-labelledby="how-it-works-title">
        <div className="audit-process section-shell">
          <p className="eyebrow">How It Works</p>
          <h2 id="how-it-works-title">Your Path to Better Local Visibility.</h2>
          <ol>
            {steps.map(([title, description], index) => (
              <li key={title}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyDelvor />

      <section id="faq" className="audit-faq section-shell" aria-labelledby="faq-title">
        <div className="section-heading">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title">Everything You Need to Know.</h2>
        </div>
        <div className="audit-accordion">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <AuditSection />
    </main>
  );
}
