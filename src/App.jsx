import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Explore')

  const destinations = [
    {
      name: 'Ella',
      subtitle: 'Mountains & mist',
      emoji: '⛰️',
    },
    {
      name: 'Mirissa',
      subtitle: 'Beaches & sunsets',
      emoji: '🌊',
    },
    {
      name: 'Sigiriya',
      subtitle: 'Heritage & adventure',
      emoji: '🏛️',
    },
  ]

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="brand">
          <div className="brand-mark">LV</div>
          <div>
            <div className="brand-name">LankaVoya</div>
            <div className="brand-ai">AI TRAVEL COMPANION</div>
          </div>
        </div>

        <div className="nav-links">
          {['Explore', 'Plan Trip', 'Destinations', 'About'].map((item) => (
            <button
              key={item}
              className={activeTab === item ? 'nav-link active' : 'nav-link'}
              onClick={() => setActiveTab(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <button className="nav-ai-btn">
          <span>✦</span>
          Ask LankaVoya
        </button>
      </nav>

      {/* Hero */}
      <main>
        <section className="hero-section">
          <div className="hero-glow glow-one"></div>
          <div className="hero-glow glow-two"></div>

          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              AI-POWERED SRI LANKA TRAVEL
            </div>

            <h1>
              Discover Sri Lanka.
              <br />
              <span>Travel smarter.</span>
            </h1>

            <p className="hero-description">
              Your intelligent travel companion for discovering places,
              planning personalized journeys, and experiencing Sri Lanka
              your way.
            </p>

            <div className="hero-actions">
              <button className="primary-btn">
                <span>✦</span>
                Start Exploring
                <span>→</span>
              </button>

              <button className="secondary-btn">
                <span className="play-icon">▶</span>
                Talk to AI
              </button>
            </div>

            <div className="hero-trust">
              <div className="avatar-stack">
                <span>👤</span>
                <span>👤</span>
                <span>👤</span>
              </div>
              <div>
                <strong>Personalized by AI</strong>
                <small>Built for every kind of traveller</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="map-card">
              <div className="map-top">
                <span>EXPLORE SRI LANKA</span>
                <button>⌖</button>
              </div>

              <div className="island">
                <div className="map-line line-one"></div>
                <div className="map-line line-two"></div>
                <div className="map-line line-three"></div>

                <div className="map-pin pin-one">
                  <span>📍</span>
                </div>

                <div className="map-pin pin-two">
                  <span>📍</span>
                </div>

                <div className="map-pin pin-three">
                  <span>📍</span>
                </div>

                <div className="island-shape">
                  <span>🇱🇰</span>
                </div>
              </div>

              <div className="map-bottom">
                <div>
                  <small>YOUR NEXT ADVENTURE</small>
                  <strong>Anywhere in Sri Lanka</strong>
                </div>
                <button>Explore →</button>
              </div>
            </div>

            <div className="floating-card ai-card">
              <div className="ai-icon">✦</div>
              <div>
                <small>LankaVoya AI</small>
                <strong>Ready to help</strong>
              </div>
              <span className="online-dot"></span>
            </div>

            <div className="floating-card voice-card">
              <div className="voice-circle">◉</div>
              <div>
                <small>Voice Assistant</small>
                <strong>Talk naturally</strong>
              </div>
            </div>
          </div>
        </section>

        {/* AI Search */}
        <section className="search-section">
          <div className="search-header">
            <div>
              <span className="section-label">YOUR JOURNEY STARTS HERE</span>
              <h2>Where do you want to go?</h2>
            </div>
            <p>
              Tell our AI what you love.
              <br />
              We’ll build the journey.
            </p>
          </div>

          <div className="ai-search-box">
            <div className="search-icon">⌕</div>

            <div className="search-text">
              <span>Ask LankaVoya anything...</span>
              <small>
                “Plan a 5-day trip around Ella under $300”
              </small>
            </div>

            <button className="voice-button">🎙️</button>
            <button className="search-button">→</button>
          </div>

          <div className="quick-prompts">
            <button>🏝️ Beach getaway</button>
            <button>⛰️ Mountain adventure</button>
            <button>🍛 Local food experience</button>
            <button>🌿 Hidden gems</button>
          </div>
        </section>

        {/* Destinations */}
        <section className="destination-section">
          <div className="section-heading">
            <div>
              <span className="section-label">AI CURATED FOR YOU</span>
              <h2>Explore Sri Lanka</h2>
            </div>

            <button className="view-all">
              View all destinations →
            </button>
          </div>

          <div className="destination-grid">
            {destinations.map((destination, index) => (
              <article className={`destination-card card-${index}`} key={destination.name}>
                <div className="destination-overlay"></div>

                <div className="destination-content">
                  <div className="destination-icon">
                    {destination.emoji}
                  </div>

                  <div>
                    <span>{destination.subtitle}</span>
                    <h3>{destination.name}</h3>
                  </div>

                  <button className="card-arrow">↗</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* AI Features */}
        <section className="features-section">
          <div className="feature-intro">
            <span className="section-label">ONE SMART COMPANION</span>
            <h2>
              Plan less.
              <br />
              <span>Experience more.</span>
            </h2>
            <p>
              From your first question to your final destination,
              LankaVoya AI stays with you throughout the journey.
            </p>
          </div>

          <div className="feature-list">
            <div className="feature-item">
              <div className="feature-number">01</div>
              <div className="feature-icon">✦</div>
              <div>
                <h3>Personalized AI Planning</h3>
                <p>
                  Get itineraries based on your interests, budget,
                  time, and travel style.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-number">02</div>
              <div className="feature-icon">🎙️</div>
              <div>
                <h3>Voice & Text Assistant</h3>
                <p>
                  Ask questions naturally and get instant travel
                  guidance whenever you need it.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-number">03</div>
              <div className="feature-icon">🗺️</div>
              <div>
                <h3>Smart Destination Discovery</h3>
                <p>
                  Find attractions, experiences, restaurants,
                  accommodation, and hidden gems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-content">
            <span className="section-label">YOUR SRI LANKA STORY</span>
            <h2>
              Ready to explore
              <br />
              <span>your way?</span>
            </h2>
            <p>
              Let LankaVoya AI turn your travel ideas into
              unforgettable experiences.
            </p>

            <button className="primary-btn large">
              <span>✦</span>
              Create My Journey
              <span>→</span>
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-brand">
          <div className="brand-mark">LV</div>
          <div>
            <div className="brand-name">LankaVoya</div>
            <div className="brand-ai">AI TRAVEL COMPANION</div>
          </div>
        </div>

        <p>
          Intelligent journeys. Authentic Sri Lanka.
        </p>

        <span>© 2026 LankaVoya AI</span>
      </footer>
    </div>
  )
}

export default App