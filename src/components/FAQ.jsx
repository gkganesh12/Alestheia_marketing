import { useState } from 'react'
import './FAQ.css'

const faqs = [
  {
    q: 'What makes Aletheia different from other AI agencies?',
    a: 'We combine deep AI engineering expertise with enterprise-grade cybersecurity. Every system we build is secure by design — not as an afterthought. Our team includes former SOC analysts, ML engineers, and DevSecOps specialists.',
  },
  {
    q: 'How does your engagement process work?',
    a: 'We follow a proven 4-step process: Discovery & Audit → Architecture & Design → Engineering & Deployment → Scaling & Protection. Each engagement starts with a free consultation to understand your goals and technical landscape.',
  },
  {
    q: 'Do you offer team augmentation?',
    a: 'Yes. We can embed AI engineers, security analysts, and DevSecOps professionals directly into your existing team. Our people work with your stack, your tools, and your processes — fully integrated.',
  },
  {
    q: 'Which industries do you specialize in?',
    a: 'We specialize in regulated, high-stakes industries including healthcare (HIPAA), finance (SOC 2, PCI-DSS), defense & government (ITAR, FedRAMP), legal, and supply chain logistics.',
  },
  {
    q: 'What tech stack do you work with?',
    a: 'We\'re stack-agnostic but typically work with Python, TypeScript, React/Next.js, PyTorch/TensorFlow, Kubernetes, and major cloud providers (AWS, GCP, Azure). We adapt to your existing infrastructure.',
  },
  {
    q: 'How do you handle security and compliance?',
    a: 'Security is embedded in every phase — from threat modeling during architecture to automated security scanning in CI/CD, to real-time monitoring post-deployment. We follow OWASP, NIST, and industry-specific compliance frameworks.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section className="faq reveal" id="faq">
      <div className="faq-header">
        <span className="section-label">FAQ</span>
        <h2 className="section-heading">
          Everything You Need to <span className="accent">Know</span>
        </h2>
        <p className="section-desc">
          No fine print, no surprises. Just honest answers to the questions that matter.
        </p>
      </div>

      <div className="faq-list" role="region" aria-label="Frequently Asked Questions">
        {faqs.map((faq, i) => (
          <div className={`faq-item ${openIndex === i ? 'open' : ''}`} key={i}>
            <button
              className="faq-question"
              onClick={() => toggle(i)}
              aria-expanded={openIndex === i}
              aria-controls={`faq-answer-${i}`}
            >
              {faq.q}
              <span className="faq-toggle" aria-hidden="true">+</span>
            </button>
            <div className="faq-answer" id={`faq-answer-${i}`} role="region">
              <p>{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
