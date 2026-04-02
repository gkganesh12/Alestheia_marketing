import './About.css'

const PILLARS = [
  {
    number: '01',
    title: 'Radical Transparency',
    body: 'Aletheia means "truth" in Greek. We believe that the best software is built in the open — with clear communication, honest timelines, and no hidden complexity.',
  },
  {
    number: '02',
    title: 'Security by Default',
    body: 'Security is not a feature you bolt on. Every system we build starts with a threat model, ends with a pentest, and is monitored continuously in between.',
  },
  {
    number: '03',
    title: 'Velocity with Discipline',
    body: 'We ship fast because we plan well. Solid architecture, automated tests, and CI/CD pipelines mean we move at speed without accumulating technical debt.',
  },
]

export default function About() {
  return (
    <section className="about section-wrap" id="about">
      <div className="container">
        <div className="about__layout">

          {/* Left: Manifesto */}
          <div className="about__left slide-left">
            <p className="section-eyebrow">Philosophy</p>
            <h2 className="about__statement">
              We don't just build AI.<br/>
              We build AI you can<br/>
              <em>trust to stay on.</em>
            </h2>
            <p className="about__desc">
              Most AI projects fail not because the models are wrong, but because the
              infrastructure around them — the security, the reliability, the observability — was
              an afterthought. We flip that script.
            </p>
            <div className="about__proof">
              <div className="about__proof-item">
                <span className="about__proof-num">5+</span>
                <span className="about__proof-text">Years operating at the intersection of AI and security</span>
              </div>
              <div className="about__proof-item">
                <span className="about__proof-num">0</span>
                <span className="about__proof-text">Critical breaches across all client deployments</span>
              </div>
            </div>
          </div>

          {/* Right: Pillars */}
          <div className="about__right stagger">
            {PILLARS.map((p) => (
              <div key={p.number} className="about__pillar">
                <span className="about__pillar-num">{p.number}</span>
                <div>
                  <h3 className="about__pillar-title">{p.title}</h3>
                  <p className="about__pillar-body">{p.body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
