import { useState } from "react";
import { contact } from "../data/contact.js";
import { site } from "../data/site.js";
import { submitContactForm } from "../services/contactApi.js";
import Button from "../components/ui/Button.jsx";

export default function ContactPage() {
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("TRANSMITTING...");
    try {
      const result = await submitContactForm(form);
      setStatus(result.message);
      if (result.ok) {
        setForm({ name: "", email: "", message: "" });
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "TRANSMISSION_FAILED");
    }
  }

  return (
    <section className="contact-grid">
      <div>
        <div className="contact-info">
          <div className="badge code-sm">INIT_CONTACT</div>
          <h1 className="display-xl">
            UPLINK<span>_</span>
          </h1>
          <p className="body-lg contact-note">{contact.note}</p>
          <div className="contact-meta">
            <div>
              <span className="label">DIRECT_LINE:</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
            <div>
              <span className="label">LOCATION_DATA:</span>
              <span style={{ color: "var(--on-surface)" }}>{site.location}</span>
            </div>
          </div>
        </div>

        <div className="social-row">
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GITHUB
          </a>
          <a href={`mailto:${contact.email}`}>EMAIL</a>
        </div>
      </div>

      <div className="contact-form-panel">
        <div className="form-top-line" aria-hidden="true" />
        <div className="form-head">
          <span className="label-caps" style={{ color: "var(--on-surface-variant)" }}>
            {contact.channel}
          </span>
          <span className="code-sm awaiting">AWAITING_INPUT</span>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            ID_TAG / NAME
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="ENTER_NAME..."
              required
            />
          </label>
          <label>
            RETURN_ADDRESS / EMAIL
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              placeholder="ENTER_EMAIL..."
              required
            />
          </label>
          <label>
            PAYLOAD / MESSAGE
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={updateField}
              placeholder="TRANSMIT_DATA..."
              required
            />
          </label>
          <Button type="submit">EXECUTE_SUBMIT</Button>
        </form>
        {status && <p className="form-status">{status}</p>}
      </div>
    </section>
  );
}
