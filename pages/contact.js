import { useState } from "react";
import Layout from "../components/Layout";
import styles from "../styles/Contact.module.css";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ state: "loading", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus({ state: "error", message: data.message });
        return;
      }

      setStatus({ state: "success", message: data.message });
      setForm(initialForm);
    } catch {
      setStatus({ state: "error", message: "Something went wrong. Please try again." });
    }
  }

  return (
    <Layout title="Contact" description="Get in touch with Alex Morgan.">
      <section className={styles.section}>
        <h1>Get In Touch</h1>
        <p className={styles.intro}>
          Have a project in mind or just want to say hi? Fill out the form below and I&apos;ll
          reply as soon as I can.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={status.state === "loading"} className={styles.submit}>
            {status.state === "loading" ? "Sending..." : "Send Message"}
          </button>

          {status.state === "success" && <p className={styles.success}>{status.message}</p>}
          {status.state === "error" && <p className={styles.error}>{status.message}</p>}
        </form>
      </section>
    </Layout>
  );
}
