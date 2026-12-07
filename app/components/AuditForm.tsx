
"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { auditCta } from "../data/audit-copy";

const emailFallback =
  "mailto:paulius@delvor.lt?subject=Free%20Maps%20Audit";

const deliveryError =
  "We couldn't confirm delivery of your request. You can try again or email us.";

export default function AuditForm() {
  const [activeStep, setActiveStep] = useState<1 | 2 | null>(null);
  const step = activeStep ?? 1;

  const [status, setStatus] = useState<
    "idle" | "sending" | "sent"
  >("idle");

  const [error, setError] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const businessRef = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    if (activeStep === null) return;

    const target =
      activeStep === 1 ? emailRef.current : businessRef.current;

    target?.focus();
  }, [activeStep]);

  function navigate(nextStep: 1 | 2) {
    setError("");
    setActiveStep(nextStep);
  }

  function goBack() {
    navigate(1);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step === 1) {
      navigate(2);
      return;
    }

    if (inFlight.current) return;

    const payload = Object.fromEntries(
      new FormData(event.currentTarget).entries()
    );

    inFlight.current = true;
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/trial-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.status === 202) {
        formRef.current?.reset();
        setStatus("sent");
        return;
      }

      const result = (await response.json()) as {
        message?: string;
      };

      setError(result.message || deliveryError);
      setStatus("idle");
    } catch {
      setError(deliveryError);
      setStatus("idle");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <div className="audit-form">
      {status === "sent" ? (
        <div className="audit-form-state" role="status">
          <h3>Audit request received</h3>
          <p>
            DELVOR will review your details and reply by email.
          </p>
        </div>
      ) : (
        <form
          ref={formRef}
          method="post"
          onSubmit={submit}
          aria-labelledby="audit-form-title"
          aria-busy={status === "sending"}
        >
          <div className="audit-form-heading">
            <ol className="audit-progress" aria-label="Registration steps">
              <li aria-current={step === 1 ? "step" : undefined}>Step 1 · Email</li>
              <li aria-current={step === 2 ? "step" : undefined}>Step 2 · Business details</li>
            </ol>

            <h3 id="audit-form-title">
              {step === 1
                ? "Start with your business email"
                : "Tell us about your business"}
            </h3>
          </div>

          <div className="audit-step" hidden={step !== 1}>
            <label>
              Business email
              <input
                ref={emailRef}
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
              />
            </label>

            {step === 1 && (
              <button
                className="button button-primary"
                type="submit"
              >
                Continue to My Free Audit
              </button>
            )}
          </div>

          <fieldset
            className="audit-step"
            hidden={step !== 2}
            disabled={step !== 2 || status === "sending"}
          >
            <div className="audit-fields">
              <label>
                Business name
                <input
                  ref={businessRef}
                  name="businessName"
                  required
                  minLength={2}
                  maxLength={160}
                  autoComplete="organization"
                />
              </label>

              <label>
                City / service area
                <input
                  name="city"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="address-level2"
                />
              </label>

              <label>
                <span>
                  Google Maps business link <em>(optional)</em>
                </span>

                <input
                  name="profileUrl"
                  type="url"
                  maxLength={2048}
                />
              </label>

              <label>
                <span>
                  Phone number <em>(optional)</em>
                </span>

                <input
                  name="phone"
                  type="tel"
                  maxLength={24}
                  placeholder="+371 20 000 000"
                  autoComplete="tel"
                />
              </label>
            </div>

            <label className="audit-consent">
              <input
                name="consent"
                type="checkbox"
                value="yes"
                required
              />

              <span>
              I&apos;ve read the{" "}
                <a href="/privacy-policy">Privacy policy</a>{" "}
                and agree to DELVOR using these details to
                respond to my request.
              </span>
            </label>

            <div
              className="form-honeypot"
              aria-hidden="true"
            >
              <label>
                Leave this field empty
                <input
                  name="companyWebsite"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            <div className="audit-form-actions">
              <button
                className="button button-quiet"
                type="button"
                onClick={goBack}
              >
                Back
              </button>

              {step === 2 && (
                <button
                  className="button button-primary"
                  type="submit"
                >
                  {status === "sending"
                    ? "Sending..."
                    : auditCta}
                </button>
              )}
            </div>
          </fieldset>

          {error && (
            <p className="form-error audit-error" role="alert">
              {error}
            </p>
          )}
        </form>
      )}

      {status !== "sent" && (
        <p className="audit-email">
          Prefer email?{" "}
          <a href={emailFallback}>paulius@delvor.lt</a>
        </p>
      )}
    </div>
  );
}
