import './LogoBar.css'

const CLIENTS = [
  'Anthropic', 'Palantir', 'Scale AI', 'Cohere', 'Mistral',
  'Stability AI', 'HuggingFace', 'DataRobot', 'C3.ai', 'Weights & Biases',
  'Anthropic', 'Palantir', 'Scale AI', 'Cohere', 'Mistral',
  'Stability AI', 'HuggingFace', 'DataRobot', 'C3.ai', 'Weights & Biases',
]

export default function LogoBar() {
  return (
    <section className="logobar" aria-label="Trusted by leading AI organizations">
      <div className="container">
        <p className="logobar__label">Trusted by teams building AI</p>
      </div>

      <div className="logobar__track-wrap" aria-hidden="true">
        <div className="logobar__track">
          {CLIENTS.map((name, i) => (
            <span key={i} className="logobar__client">{name}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
