
import { useState } from 'react'

function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setResult(null)

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please complete all fields before submitting.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (formData.message.trim().length < 10) {
      setError('Feedback must contain at least 10 characters.')
      return
    }

    // Temporary demonstration until the n8n webhook is connected.
    setResult({
      sentiment: 'Positive',
      category: 'Product Experience',
      urgency: 'Low',
      summary: 'Thank you! Your feedback has been received successfully.',
    })

    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="dashboard">

      {/* Welcome banner */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            <span className="hero-label-dot"></span>
            INTELLIGENT FEEDBACK PLATFORM
          </span>

          <h2>
            Every voice matters.
            <br />
            <span>Every insight counts.</span>
          </h2>

          <p>
            Transform customer feedback into meaningful insights
            with intelligent AI-powered analysis.
          </p>

          <div className="hero-features">
            <span>✦ Smart classification</span>
            <span>✦ Sentiment detection</span>
            <span>✦ Priority tracking</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>
          <div className="visual-center">✦</div>
          <div className="floating-card floating-card-one">
            <span>😊</span>
            <div>
              <strong>Sentiment</strong>
              <small>AI Detection</small>
            </div>
          </div>
          <div className="floating-card floating-card-two">
            <span>⚡</span>
            <div>
              <strong>Smart Priority</strong>
              <small>Instant sorting</small>
            </div>
          </div>
        </div>
      </section>

      {/* Section heading */}
      <div className="section-heading">
        <div>
          <span className="section-kicker">WORKSPACE</span>
          <h3>Feedback Center</h3>
          <p>Share feedback and discover what it tells us.</p>
        </div>
        <div className="secure-label">
          <span>●</span> Secure submission
        </div>
      </div>

      {/* Main dashboard */}
      <div className="dashboard-grid">

        {/* Feedback form */}
        <section className="panel form-panel">
          <div className="panel-heading">
            <div className="heading-icon purple-icon">✎</div>
            <div>
              <h3>Share your feedback</h3>
              <p>We would love to hear from you.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Alex Johnson"
              value={formData.name}
              onChange={handleChange}
            />

            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />

            <div className="message-label-row">
              <label htmlFor="message">Your message</label>
              <span>{formData.message.length}/1000</span>
            </div>

            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your experience, suggestions or concerns..."
              rows="6"
              maxLength={1000}
              value={formData.message}
              onChange={handleChange}
            />

            {error && (
              <div className="error-message">
                <span>!</span> {error}
              </div>
            )}

            <button type="submit" className="submit-button">
              <span>Submit feedback</span>
              <span className="button-arrow">→</span>
            </button>

            <p className="privacy-note">
              <span>🔒</span> Your information is handled securely.
            </p>
          </form>
        </section>

        {/* AI analysis */}
        <section className="panel result-panel">
          <div className="panel-heading">
            <div className="heading-icon cyan-icon">✦</div>
            <div>
              <h3>AI Insights</h3>
              <p>Intelligent feedback analysis.</p>
            </div>
            <span className="ai-tag">AI POWERED</span>
          </div>

          {!result ? (
            <div className="empty-result">
              <div className="empty-illustration">
                <div className="empty-illustration-inner">✧</div>
              </div>
              <h4>Your insights start here</h4>
              <p>
                Submit your feedback and see how AI identifies
                sentiment, category, urgency and key information.
              </p>

              <div className="insight-preview">
                <div><span>😊</span> Sentiment analysis</div>
                <div><span>🏷️</span> Category detection</div>
                <div><span>⚡</span> Urgency identification</div>
              </div>
            </div>
          ) : (
            <div className="analysis-results">
              <div className="success-banner">
                <span>✓</span>
                Feedback received successfully
              </div>

              <div className="result-item">
                <div className="result-symbol sentiment-symbol">😊</div>
                <div className="result-description">
                  <small>SENTIMENT</small>
                  <strong>{result.sentiment}</strong>
                </div>
                <span className="result-chip positive-chip">Positive</span>
              </div>

              <div className="result-item">
                <div className="result-symbol category-symbol">▦</div>
                <div className="result-description">
                  <small>CATEGORY</small>
                  <strong>{result.category}</strong>
                </div>
              </div>

              <div className="result-item">
                <div className="result-symbol urgency-symbol">⚡</div>
                <div className="result-description">
                  <small>URGENCY</small>
                  <strong>{result.urgency}</strong>
                </div>
                <span className="result-chip low-chip">Low priority</span>
              </div>

              <div className="summary-box">
                <span>✦ AI GENERATED SUMMARY</span>
                <p>{result.summary}</p>
              </div>

              <p className="demo-note">
                Demo analysis · Actual AI analysis will be connected through n8n.
              </p>
            </div>
          )}
        </section>
      </div>

      <div className="bottom-note">
        <span>✦</span> Making feedback more meaningful with AI.
      </div>
    </div>
  )
}

export default Home
