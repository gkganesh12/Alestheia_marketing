import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <section className="contact section-wrap" id="contact">
      {/* Background decorations */}
      <div className="contact__glow" aria-hidden="true" />
      <div className="contact__grid-bg" aria-hidden="true" />

      <div className="container">
        <div className="contact__inner">

          <div className="contact__left reveal">
            <p className="section-eyebrow">Let's build</p>
            <h2 className="contact__headline">
              Ready to build<br/>
              something<br/>
              <span className="gradient-text">remarkable?</span>
            </h2>
            <p className="contact__sub">
              Tell us about your project. We'll respond within one business day
              with honest thoughts, not a sales deck.
            </p>

            {/* Trust signals */}
            <div className="contact__trust">
              {[
                { icon: '⏱', text: 'Response within 24 hours' },
                { icon: '🔒', text: 'All conversations under NDA' },
                { icon: '✦', text: 'No commitment required' },
              ].map((t) => (
                <div key={t.text} className="contact__trust-item">
                  <span aria-hidden="true" className="contact__trust-icon">{t.icon}</span>
                  <span>{t.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="contact__right reveal">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M5 14l6 6L23 8" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>Message received.</h3>
                <p>We'll be in touch within one business day.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__field">
                  <label className="contact__label" htmlFor="contact-email">
                    Work email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="contact__input"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                <div className="contact__field">
                  <label className="contact__label" htmlFor="contact-message">
                    What are you building?
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="contact__textarea"
                    placeholder="Tell us about your project, timeline, and any technical constraints..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact__submit"
                  disabled={!email.trim()}
                >
                  Send message
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M1.5 8h13M9.5 3.5L14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <p className="contact__privacy">
                  No spam. We'll use your email only to respond to this message.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
