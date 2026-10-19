import { useState } from "react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { SERVICE_VALUES, DEFAULT_SERVICE } from "../i18n/translations.js";
import SectionTitle from "./SectionTitle.jsx";
import "./Contact.css";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const { t } = useLang();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="kontakt" className="contact page-section">
      <div className="contact-inner">
        <SectionTitle eyebrow={t.contact.eyebrow} heading={t.contact.title} sub={t.contact.sub} />

        <div className="contact-layout" data-reveal>
          <p className="contact-intro">{t.contact.intro}</p>

          {status === "success" ? (
            <div className="contact-form-success" tabIndex={-1}>
              <span className="contact-form-success-glow" aria-hidden="true" />
              <p className="contact-form-success-eyebrow">{t.contact.successEyebrow}</p>
              <h3 className="contact-form-success-title">{t.contact.successTitle}</h3>
              <p className="contact-form-success-text">{t.contact.successBody}</p>
              <button
                type="button"
                className="contact-form-success-cta"
                onClick={() => setStatus("idle")}
              >
                {t.contact.successAgain}
              </button>
            </div>
          ) : (
            <div className="contact-form-wrap">
              <form
                className="contact-form"
                name="contact"
                method="POST"
                action="/"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="form-name" value="contact" />
                {/* Netlify uses this as the notification subject; the `email`
                    field below automatically becomes the Reply-To. */}
                <input type="hidden" name="subject" value="Novi upit s videon.hr" />
                <p className="contact-form-honey">
                  <label>
                    {t.contact.honeypot}
                    <input tabIndex={-1} autoComplete="off" name="bot-field" />
                  </label>
                </p>

                <div className="contact-form-row">
                  <div className="contact-form-field">
                    <label className="contact-form-label" htmlFor="cf-name">
                      {t.contact.name}
                    </label>
                    <input
                      id="cf-name"
                      className="contact-form-input"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="contact-form-field">
                    <label className="contact-form-label" htmlFor="cf-email">
                      {t.contact.email}
                    </label>
                    <input
                      id="cf-email"
                      className="contact-form-input"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-form-field">
                    <label className="contact-form-label" htmlFor="cf-phone">
                      {t.contact.phone} <i>{t.contact.phoneOptional}</i>
                    </label>
                    <input
                      id="cf-phone"
                      className="contact-form-input"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                    />
                  </div>
                  <div className="contact-form-field">
                    <label className="contact-form-label" htmlFor="cf-service">
                      {t.contact.service}
                    </label>
                    <select
                      id="cf-service"
                      className="contact-form-input"
                      name="service"
                      defaultValue={DEFAULT_SERVICE}
                    >
                      {SERVICE_VALUES.map((value, i) => (
                        <option key={value} value={value}>
                          {t.contact.serviceLabels[i]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="contact-form-field">
                  <label className="contact-form-label" htmlFor="cf-message">
                    {t.contact.message}
                  </label>
                  <textarea
                    id="cf-message"
                    className="contact-form-textarea"
                    name="message"
                    required
                  />
                </div>

                {status === "error" && (
                  <p className="contact-form-error">
                    {t.contact.errorBody}{" "}
                    <a href="mailto:kristijans4@yahoo.com">kristijans4@yahoo.com</a>.
                  </p>
                )}

                <div className="contact-form-actions">
                  <button
                    type="submit"
                    className="contact-form-submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? t.contact.sending : t.contact.submit}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
