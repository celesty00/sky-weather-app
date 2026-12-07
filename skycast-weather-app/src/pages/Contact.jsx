import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="page content-page">
      <p className="eyebrow">GET IN TOUCH</p>
      <h1>Contact us</h1>
      <p className="subheading">Use the form below to try the contact form.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" placeholder="Your name" required />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" placeholder="Write your message..." required />
        <button className="primary-button" type="submit">Submit message</button>
        {submitted && <p className="success-message" role="status">Thank you! Your form was submitted in this demo.</p>}
      </form>
      <p className="api-note">This is a front-end demonstration. It does not send or store messages.</p>
    </main>
  );
}