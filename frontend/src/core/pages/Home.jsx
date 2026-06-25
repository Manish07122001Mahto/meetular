import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FiArrowRight, FiArrowUp, FiMenu, FiX, FiMail } from 'react-icons/fi'
import { useScrollAnimation, useStaggerAnimation } from '../../common/hooks/useScrollAnimation'
import logo from '../../assets/logo.png'
import heroGif from '../../assets/0927.gif'
import flagUK from '../../assets/enland_flag.jpg'
import flagUS from '../../assets/america_flag.png'
import flagIN from '../../assets/india_flag.webp'
import flagJP from '../../assets/japan_flag.png'
import '../styles/App.css'

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    cadence: 'per month',
    highlights: [
      '1,000 translated minutes',
      'Core languages & voices',
      'Live caption widget',
    ],
    cta: 'Start Translating',
  },
  {
    name: 'Pro',
    price: '$79',
    cadence: 'per month',
    highlights: [
      'Unlimited sessions',
      'Custom voice cloning',
      'Team collaboration seats',
    ],
    cta: 'Upgrade to Pro',
    recommended: true,
  },
  {
    name: 'Enterprise',
    price: "Let's talk",
    cadence: 'custom',
    highlights: [
      'Dedicated latency SLAs',
      'Private model deployment',
      'Premium support & SOC2',
    ],
    cta: 'Book a Demo',
  },
]

const faqs = [
  {
    question: 'What latency can we expect in live calls?',
    answer:
      'Latency averages 180ms end-to-end on Pro and Enterprise tiers thanks to our adaptive streaming pipeline. Edge deployments can compress that to under 120ms.',
  },
  {
    question: 'How is voice data kept private?',
    answer:
      'Audio is encrypted in transit and at rest. Enterprise customers can opt into zero-retention processing with dedicated regional clusters.',
  },
  {
    question: 'Which languages and accents are supported?',
    answer:
      'We support 140+ languages and accent-specific models for major markets. The dashboard guides you through accent tuning and pronunciation preferences.',
  },
  {
    question: 'Does the SDK integrate with existing apps?',
    answer:
      'Yes. Our SDK offers REST, WebSocket, and WebRTC endpoints plus React and Swift helpers for rapid integration into your current workflow.',
  },
  {
    question: 'Can we run the translator offline?',
    answer:
      'Offline Edge Mode packages run entirely on-device with hardware acceleration, perfect for field operations or secure facilities without connectivity.',
  },
]

export default function Home() {
  const [openIndex, setOpenIndex] = useState(0)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [live, setLive] = useState(false)
  const [cloneActive, setCloneActive] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [translating, setTranslating] = useState(false)
  const [sourceLanguage, setSourceLanguage] = useState('Auto')
  const [targetLanguage, setTargetLanguage] = useState('hi‑IN')
  const [translationResult, setTranslationResult] = useState('')
  const cloneRef = useRef(null)
  const morphRef = useRef(null)
  const words = ['person', 'real-time', 'conversation']
  const navigate = useNavigate()
  
  const languageOptions = [
    { code: 'Auto', name: 'Auto-detect' },
    { code: 'en-US', name: 'English (US)' },
    { code: 'en-UK', name: 'English (UK)' },
    { code: 'hi-IN', name: 'Hindi' },
    { code: 'ja-JP', name: 'Japanese' },
    { code: 'es-ES', name: 'Spanish' },
    { code: 'fr-FR', name: 'French' },
    { code: 'de-DE', name: 'German' }
  ]
  
  const simulateTranslation = () => {
    setTranslating(true)
    setTranslationResult('')
    
    // Simulate API call with realistic delay
    setTimeout(() => {
      const sampleTexts = [
        'नमस्ते! आपका स्वागत है।', // Hindi
        'Hola! Bienvenido aquí.', // Spanish
        'Bonjour! Bienvenue ici.', // French
        'こんにちは！ようこそ。', // Japanese
        'Guten Tag! Willkommen hier.', // German
        'Hello! Welcome here.' // English
      ]
      
      const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)]
      setTranslationResult(randomText)
      setTranslating(false)
    }, 1200)
  }

  // Scroll animations
  const heroTextAnimation = useScrollAnimation('fadeInUp')
  const heroVisualAnimation = useScrollAnimation('fadeInRight')
  const featuresHeaderAnimation = useScrollAnimation('fadeInUp')
  const pricingHeaderAnimation = useScrollAnimation('fadeInUp')
  const faqHeaderAnimation = useScrollAnimation('fadeInUp')
  const footerAnimation = useScrollAnimation('fadeInUp')
  const ctaAnimation = useScrollAnimation('fadeInUp')
  
  // Stagger animations for cards and items
  // Alternate left/right entrance for feature cards as they scroll into view
  const featuresStagger = useStaggerAnimation([], 0.15, { effect: 'alternateX', distance: 80 })
  const pricingStagger = useStaggerAnimation(pricingTiers, 0.2)
  const faqStagger = useStaggerAnimation(faqs, 0.1)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 320)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock background scroll when mobile menu is open and close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-glow hero-glow-1" aria-hidden="true" />
        <div className="hero-glow hero-glow-2" aria-hidden="true" />
        <nav className="navbar">
          <div className="brand">
            <img src={logo} alt="Meetular logo" className="brand-logo" />
            <span>MEETULAR</span>
          </div>
          <div className="nav-controls">
            <div className="nav-pill">
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQs</a>
            </div>
            <button className="nav-login" onClick={() => navigate('/login')}>Log In</button>
            {/* Mobile menu button (shown on small screens) */}
            <button
              className="mobile-menu-button"
              aria-label="Open menu"
              aria-controls="mobile-drawer"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <FiMenu />
            </button>
          </div>
        </nav>
        <div className="hero-body">
          <motion.div 
            className="hero-text"
            ref={heroTextAnimation.ref}
            initial={heroTextAnimation.initial}
            animate={heroTextAnimation.animate}
            transition={heroTextAnimation.transition}
          >
            <motion.div 
              className="hero-pill"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              BREAKING LANGUAGE BARRIERS
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Speak any language as if you were there in{' '}
              <span className="animated-word" key={currentWordIndex}>
                {words[currentWordIndex]}
              </span>
            </motion.h1>
            <motion.p 
              className="subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Meetular routes every call through our neural voice translator, keeping
              multilingual meetings instant, expressive, and confidential.
            </motion.p>
            <motion.div 
              className="hero-actions"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <button className="primary-cta" onClick={() => navigate('/signup')}>
                <span>Get Started Now</span>
                <FiArrowRight />
              </button>
              <button className="secondary-cta">Experience the demo</button>
            </motion.div>
            <motion.div 
              className="hero-meter"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <span className="meter-dot" />
              <span>Stream-ready in 180ms · 140+ voices</span>
            </motion.div>
          </motion.div>
          <motion.div 
            className="hero-visual"
            ref={heroVisualAnimation.ref}
            initial={heroVisualAnimation.initial}
            animate={heroVisualAnimation.animate}
            transition={heroVisualAnimation.transition}
          >
            <div className="hero-surface" />
            <div className="device-shell">
              <div className="device-glow" aria-hidden="true" />
              <div className="device-frame">
                <img src={heroGif} alt="Meetular translation in action" />
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Mobile Side Drawer */}
      <div
        className={`backdrop ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <aside
        id="mobile-drawer"
        className={`side-drawer ${menuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="drawer-header">
          <div className="drawer-brand">
            <img src={logo} alt="Meetular logo" className="brand-logo" />
            <span>MEETULAR</span>
          </div>
          <button
            className="close-drawer"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <FiX />
          </button>
        </div>
        <nav className="drawer-nav">
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
          <hr />
          <button className="nav-login" onClick={() => { setMenuOpen(false); navigate('/login') }}>Log In</button>
        </nav>
      </aside>

      <main>
        <section id="features" className="section features-lab">
          <div className="features-glow features-glow-1" aria-hidden="true" />
          <div className="features-glow features-glow-2" aria-hidden="true" />
          <div className="features-glow features-glow-3" aria-hidden="true" />
          <motion.div 
            className="section-header"
            ref={featuresHeaderAnimation.ref}
            initial={featuresHeaderAnimation.initial}
            animate={featuresHeaderAnimation.animate}
            transition={featuresHeaderAnimation.transition}
          >
            <p className="eyebrow">Capabilities</p>
            <h2>Everything you need to translate voices in real-time</h2>
            <p>Live, multilingual, and on-device ready—built for modern teams.</p>
          </motion.div>

          <div className="lab-grid" ref={featuresStagger.ref}>
            {/* Real-time AI Translation */}
            <motion.article 
              className="fx-card fx-translation"
              {...featuresStagger.getItemAnimation(0)}
            >
              <header className="fx-head">
                <span className="fx-icon">🔊</span>
                <h3>Real-time AI Translation</h3>
              </header>
              <div className="fx-body">
                <div className={`wave ${live ? 'on' : ''}`}>
                  {Array.from({ length: 28 }).map((_, i) => (
                    <span key={i} style={{ ['--i']: i }} />
                  ))}
                </div>
                <div className="toggle">
                  <span>Live Speech‑to‑Speech</span>
                  <button
                    className={`switch ${live ? 'on' : ''}`}
                    aria-label="toggle live"
                    onClick={() => setLive((v) => !v)}
                  >
                    <i />
                  </button>
                </div>
                <p className="fx-note">Neural stream with ultra‑low latency.</p>
              </div>
            </motion.article>

            {/* Multi‑language Mesh */}
            <motion.article 
              className="fx-card fx-mesh"
              {...featuresStagger.getItemAnimation(1)}
            >
              <header className="fx-head">
                <span className="fx-icon">🌐</span>
                <h3>Multi‑language Mesh</h3>
              </header>
              <div className="fx-body mesh-body">
                <div className="mesh">
                  <div className="node n1 flag"><img src={flagUK} alt="English (UK)" /></div>
                  <div className="node n2 flag"><img src={flagUS} alt="English (US)" /></div>
                  <div className="node n3 flag"><img src={flagJP} alt="Japanese" /></div>
                  <div className="node n4 flag"><img src={flagIN} alt="Hindi (India)" /></div>
                  <svg className="links" viewBox="0 0 220 140" preserveAspectRatio="none">
                    <defs>
                      <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
                      </marker>
                    </defs>
                    <path d="M20 70 Q 110 10 200 70" markerEnd="url(#arrow)" />
                    <path d="M200 70 Q 110 130 20 70" markerEnd="url(#arrow)" />
                    <path d="M110 20 Q 110 70 110 120" markerEnd="url(#arrow)" />
                  </svg>
                </div>
                <p className="fx-note">Auto‑detect accents, route across 140+ locales.</p>
              </div>
            </motion.article>

            {/* Neural Voice Cloning */}
            <motion.article
              className={`fx-card fx-clone ${cloneActive ? 'clone-active' : ''}`}
              ref={cloneRef}
              {...featuresStagger.getItemAnimation(2)}
              onMouseEnter={() => setCloneActive(true)}
              onMouseLeave={() => {
                setCloneActive(false)
                if (morphRef.current) {
                  morphRef.current.style.setProperty('--tx', '0px')
                  morphRef.current.style.setProperty('--ty', '0px')
                  morphRef.current.style.setProperty('--scale', '1')
                }
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const x = e.clientX - rect.left
                const y = e.clientY - rect.top
                const cx = x / rect.width
                const cy = y / rect.height
                const tx = (cx - 0.5) * 60
                const ty = (cy - 0.5) * 60
                if (morphRef.current) {
                  morphRef.current.style.setProperty('--tx', `${tx}px`)
                  morphRef.current.style.setProperty('--ty', `${ty}px`)
                  morphRef.current.style.setProperty('--px', `${cx * 100}%`)
                  morphRef.current.style.setProperty('--py', `${cy * 100}%`)
                  morphRef.current.style.setProperty('--scale', '1.04')
                }
              }}
            >
              <header className="fx-head">
                <span className="fx-icon">🧬</span>
                <h3>Neural Voice Cloning</h3>
              </header>
              <div className="fx-body clone-body">
                <div className="morph" ref={morphRef} />
                <div className="mini-eq">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <i key={i} style={{ ['--i']: i }} />
                  ))}
                </div>
                <p className="fx-note">Control tone, pitch, and timbre in real time.</p>
              </div>
            </motion.article>

            {/* On-Device Voice Translator */}
            <motion.article 
              className="fx-card fx-offline"
              {...featuresStagger.getItemAnimation(3)}
            >
              <header className="fx-head">
                <span className="fx-icon">📱</span>
                <h3>On‑Device Voice Translator</h3>
              </header>
              <div className="fx-body phone">
                <div className="side-fill left" aria-hidden="true">
                  <span className="pill lg">Auto‑Detect</span>
                  <span className="pill">Noise Cancel</span>
                  <span className="pill sm">Privacy‑First</span>
                </div>
                <div className="side-fill right" aria-hidden="true">
                  <span className="pill lg">Low Latency</span>
                  <span className="pill">140+ Languages</span>
                  <span className="pill sm">Real‑Time Captions</span>
                </div>
                <div className="phone-shell">
                  <div className="cloud"><span /></div>
                  <div className="cloud small"><span /></div>
                  <div className="arrow-sync" />
                </div>
                <p className="fx-note">Neural speech‑to‑speech translation on your device.</p>
              </div>
            </motion.article>

            {/* Voice API & SDK */}
            <motion.article 
              className="fx-card fx-api"
              {...featuresStagger.getItemAnimation(4)}
            >
              <header className="fx-head">
                <span className="fx-icon">{`{}`}</span>
                <h3>Voice API & SDK</h3>
              </header>
              <div className="fx-body code">
                <pre>
{`translate.stream({
  from: 'auto',
  to: 'hi-IN',
  voice: 'Serene',
  onChunk: (t) => ui.caption(t)
})`}
                  <span className="caret" />
                </pre>
                <p className="fx-note">REST · WS · WebRTC · React/Swift helpers.</p>
              </div>
            </motion.article>

            {/* Integration Playground */}
            <motion.article 
              className="fx-card fx-play"
              {...featuresStagger.getItemAnimation(5)}
            >
              <header className="fx-head">
                <span className="fx-icon">🧪</span>
                <h3>Integration Playground</h3>
              </header>
              <div className="fx-body play">
                <div className="field-row">
                  <label>Source</label>
                  <select 
                    className="select like-input"
                    value={sourceLanguage}
                    onChange={(e) => setSourceLanguage(e.target.value)}
                  >
                    {languageOptions.map(lang => (
                      <option key={lang.code} value={lang.code}>{lang.code}</option>
                    ))}
                  </select>
                </div>
                <div className="field-row">
                  <label>Target</label>
                  <select 
                    className="select like-input"
                    value={targetLanguage}
                    onChange={(e) => setTargetLanguage(e.target.value)}
                  >
                    {languageOptions.filter(lang => lang.code !== 'Auto').map(lang => (
                      <option key={lang.code} value={lang.code}>{lang.code}</option>
                    ))}
                  </select>
                </div>
                <button 
                  className={`play-btn ${translating ? 'translating' : ''}`}
                  onClick={simulateTranslation}
                  disabled={translating}
                >
                  {translating ? 'Translating...' : 'Translate'}
                </button>
                {translationResult && (
                  <div className="translation-result">
                    <div className="result-label">Translation:</div>
                    <div className="result-text">{translationResult}</div>
                  </div>
                )}
              </div>
            </motion.article>
          </div>
        </section>

        <section id="pricing" className="section pricing">
          <motion.div 
            className="section-header"
            ref={pricingHeaderAnimation.ref}
            initial={pricingHeaderAnimation.initial}
            animate={pricingHeaderAnimation.animate}
            transition={pricingHeaderAnimation.transition}
          >
            <p className="eyebrow">Pricing</p>
            <h2>Flexible tiers tuned to your translation volume</h2>
            <p>
              Start with Free, scale with Pro, or partner with us for enterprise
              controls and latency SLAs.
            </p>
          </motion.div>
          <div className="pricing-grid" ref={pricingStagger.ref}>
            {pricingTiers.map((tier, index) => (
              <motion.article
                key={tier.name}
                className={`pricing-card ${tier.recommended ? 'recommended' : ''}`}
                {...pricingStagger.getItemAnimation(index)}
              >
                <div className="pricing-label">
                  <span>{tier.name}</span>
                  {tier.recommended ? <span className="badge">Most Popular</span> : null}
                </div>
                <div className="pricing-price">
                  <span className="amount">{tier.price}</span>
                  <span className="cadence">{tier.cadence}</span>
                </div>
                <ul>
                  {tier.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button className="pricing-cta">{tier.cta}</button>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="faq" className="section faq">
          <motion.div 
            className="section-header"
            ref={faqHeaderAnimation.ref}
            initial={faqHeaderAnimation.initial}
            animate={faqHeaderAnimation.animate}
            transition={faqHeaderAnimation.transition}
          >
            <p className="eyebrow">FAQ</p>
            <h2>Answers for your voice translation rollout</h2>
            <p>From latency to SDK integration, here's what teams ask first.</p>
          </motion.div>
          <div className="accordion" ref={faqStagger.ref}>
            {faqs.map((item, index) => {
              const isOpen = openIndex === index
              return (
                <motion.div
                  key={item.question}
                  className={`accordion-item ${isOpen ? 'open' : ''}`}
                  {...faqStagger.getItemAnimation(index)}
                >
                  <button
                    className="accordion-trigger"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  <div className="accordion-panel">
                    <p>{item.answer}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>
      </main>

      {/* Call to Action Banner */}
      <motion.section
        className="cta-banner"
        ref={ctaAnimation.ref}
        initial={ctaAnimation.initial}
        animate={ctaAnimation.animate}
        transition={ctaAnimation.transition}
      >
        <div className="cta-inner">
          <h2 className="cta-title">Real‑time voice translation for meetings, calls, and global teams.</h2>
          <p className="cta-sub">Privacy‑first, low‑latency and built for scale</p>
          <button className="cta-primary" onClick={() => navigate('/signup')}>
            <span>Get Started Now</span>
            <FiArrowRight />
          </button>
        </div>
      </motion.section>

      <motion.footer 
        className="footer"
        ref={footerAnimation.ref}
        initial={footerAnimation.initial}
        animate={footerAnimation.animate}
        transition={footerAnimation.transition}
      >
        <div className="footer-inner">
          <div className="footer-brand">
            <img src={logo} alt="Meetular" className="footer-logo" />
            <span>MEETULAR</span>
          </div>
          <div className="footer-contact">
            <FiMail />
            <a href="mailto:support@meetular.ai">support@meetular.com</a>
          </div>
          <hr className="footer-divider" />
          <div className="footer-bottom">
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
            <div className="copyright">© {new Date().getFullYear()} Meetular. All rights reserved.</div>
          </div>
        </div>
      </motion.footer>
      
      {/* Floating scroll-to-top button */}
      <motion.button
        className={`scroll-top ${showScrollTop ? 'show' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: showScrollTop ? 1 : 0, 
          scale: showScrollTop ? 1 : 0 
        }}
        transition={{ duration: 0.3 }}
      >
        <FiArrowUp />
      </motion.button>
    </div>
  )
}