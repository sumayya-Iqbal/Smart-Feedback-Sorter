
import { useState } from 'react'

// n8n Smart Feedback Sorter webhook
const WEBHOOK_URL =
  'http://localhost:5679/webhook/smart-feedback'

function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Update form fields
  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setError('')
  }

  // Submit feedback to n8n
  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setResult(null)

    // Validate required fields
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError('Please complete all fields before submitting.')
      return
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    // Validate feedback length
    if (formData.message.trim().length < 10) {
      setError('Feedback must contain at least 10 characters.')
      return
    }

    try {
      setIsLoading(true)

      // Send feedback to the n8n webhook
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      })

      // Handle unsuccessful HTTP responses
      if (!response.ok) {
        let errorMessage = 'Unable to process your feedback.'

        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorMessage
        } catch {
          // Keep the default error message
        }

        throw new Error(errorMessage)
      }

      // Read actual AI response from n8n
      const data = await response.json()

      // Verify the expected response fields
      const requiredFields = [
        'sentiment',
        'category',
        'urgency',
        'summary',
      ]

      const hasAllFields = requiredFields.every(
        (field) =>
          typeof data[field] === 'string' &&
          data[field].trim() !== ''
      )

      if (!hasAllFields) {
        throw new Error(
          'The AI response is incomplete. Please check your n8n workflow.'
        )
      }

      // Display actual AI classification
      setResult({
        sentiment: data.sentiment,
        category: data.category,
        urgency: data.urgency,
        summary: data.summary,
      })

      // Clear form after successful submission
      setFormData({
        name: '',
        email: '',
        message: '',
      })
    } catch (err) {
      console.error('Webhook error:', err)

      setError(
        err.message ||
          'Could not connect to n8n. Please check your workflow and try again.'
      )
    } finally {
      setIsLoading(false)
    }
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
              disabled={isLoading}
            />

            <label htmlFor="email">Email address</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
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
              disabled={isLoading}
            />

            {error && (
              <div className="error-message" role="alert">
                <span>!</span> {error}
              </div>
            )}

            <button
              type="submit"
              className="submit-button"
              disabled={isLoading}
            >
              <span>
                {isLoading ? 'Analyzing feedback...' : 'Submit feedback'}
              </span>

              <span className="button-arrow">
                {isLoading ? '...' : '→'}
              </span>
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
                Feedback analyzed successfully
              </div>

              <div className="result-item">
                <div className="result-symbol sentiment-symbol">😊</div>

                <div className="result-description">
                  <small>SENTIMENT</small>
                  <strong>{result.sentiment}</strong>
                </div>

                <span className="result-chip positive-chip">
                  {result.sentiment}
                </span>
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

                <span className="result-chip low-chip">
                  {result.urgency}
                </span>
              </div>

              <div className="summary-box">
                <span>✦ FEEDBACK SUMMARY</span>
                <p>{result.summary}</p>
              </div>

              <p className="demo-note">
                Powered by Groq AI and n8n automation.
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
