
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  HeartPulse,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react'

type CookiePrefs = {
  essential: true
  analytics: boolean
  marketing: boolean
}

type Enquiry = {
  name: string
  email: string
  phone: string
  department: string
  date: string
  message: string
}

const defaultPrefs: CookiePrefs = {
  essential: true,
  analytics: false,
  marketing: false,
}

const PREF_KEY = 'carewell_cookie_preferences'
const NOTICE_KEY = 'carewell_privacy_notice_acknowledged'

function setCookie(name: string, value: string, days = 180) {
  const expires = new Date(Date.now() + days * 86400000).toUTCString()

  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`
}

function readPrefs(): CookiePrefs | null {
  try {
    const value = localStorage.getItem(PREF_KEY)

    return value
      ? { ...defaultPrefs, ...JSON.parse(value), essential: true }
      : null
  } catch {
    return null
  }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const [cookiePrefs, setCookiePrefs] = useState<CookiePrefs | null>(
    () => readPrefs()
  )

  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false)

  const [draftPrefs, setDraftPrefs] = useState<CookiePrefs>(
    () => readPrefs() ?? defaultPrefs
  )

  const [noticeOpen, setNoticeOpen] = useState(false)

  const [noticeAcknowledged, setNoticeAcknowledged] = useState(
    () => localStorage.getItem(NOTICE_KEY) === 'yes'
  )

  const [form, setForm] = useState<Enquiry>({
    name: '',
    email: '',
    phone: '',
    department: 'General Medicine',
    date: '',
    message: '',
  })

  const [formMessage, setFormMessage] = useState('')
  const [contactMessage, setContactMessage] = useState('')

  const [contact, setContact] = useState({
    name: '',
    email: '',
    message: '',
  })

  // Apply previously saved cookie preferences.
  useEffect(() => {
    if (cookiePrefs) {
      applyCookiePreferences(cookiePrefs, false)
    }
  }, [])

  // PrivyZen DSAR form integration.
  useEffect(() => {
    const script = document.createElement('script')

    script.src = 'https://dev.privyzen.com/embed/dsar.js'
    script.dataset.slug = 'g3-cyberspace-rwe5'
    script.dataset.domain = '01a2a780-e83e-71cd-99a7-a5fd1e49b6e5'
    script.async = true

    document.body.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  function applyCookiePreferences(prefs: CookiePrefs, save = true) {
    setCookie('cw_essential', 'active')

    if (prefs.analytics) {
      setCookie('cw_analytics', 'enabled')
    } else {
      document.cookie = 'cw_analytics=; Max-Age=0; path=/'
    }

    if (prefs.marketing) {
      setCookie('cw_marketing', 'enabled')
    } else {
      document.cookie = 'cw_marketing=; Max-Age=0; path=/'
    }

    if (save) {
      localStorage.setItem(PREF_KEY, JSON.stringify(prefs))
      setCookiePrefs(prefs)
      setCookieSettingsOpen(false)
    }
  }

  function chooseCookies(mode: 'accept' | 'reject') {
    const prefs: CookiePrefs =
      mode === 'accept'
        ? { essential: true, analytics: true, marketing: true }
        : { ...defaultPrefs }

    setDraftPrefs(prefs)
    applyCookiePreferences(prefs)
  }

  function saveCookieSettings(e: FormEvent) {
    e.preventDefault()
    applyCookiePreferences(draftPrefs)
  }

  function submitAppointment(e: FormEvent) {
    e.preventDefault()

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.date
    ) {
      setFormMessage('Please complete all required fields before submitting.')
      return
    }

    const enquiryId = `CW-${Date.now().toString().slice(-7)}`

    setFormMessage(
      `Thank you, ${form.name}. Your demo appointment enquiry has been recorded on this page. Reference: ${enquiryId}. No patient information was sent to a server.`
    )

    setForm({
      name: '',
      email: '',
      phone: '',
      department: 'General Medicine',
      date: '',
      message: '',
    })
  }

  function submitContact(e: FormEvent) {
    e.preventDefault()

    if (
      !contact.name.trim() ||
      !contact.email.trim() ||
      !contact.message.trim()
    ) {
      setContactMessage('Please complete all required fields.')
      return
    }

    setContactMessage(
      `Thank you, ${contact.name}. Your demo message was processed in this browser only; it was not sent to a server.`
    )

    setContact({
      name: '',
      email: '',
      message: '',
    })
  }

  function acknowledgeNotice(e: FormEvent) {
    e.preventDefault()

    localStorage.setItem(NOTICE_KEY, 'yes')
    setNoticeAcknowledged(true)
    setNoticeOpen(false)
  }

  const services = [
    {
      icon: HeartPulse,
      name: 'Cardiology',
      desc: 'Heart health consultations, diagnostics and ongoing care.',
    },
    {
      icon: Stethoscope,
      name: 'General Medicine',
      desc: 'Primary care, preventive health and medical consultations.',
    },
    {
      icon: Activity,
      name: 'Orthopaedics',
      desc: 'Bone, joint and mobility assessment and treatment.',
    },
    {
      icon: ShieldCheck,
      name: 'Paediatrics',
      desc: 'Compassionate healthcare for infants, children and teens.',
    },
    {
      icon: CalendarDays,
      name: 'Diagnostics',
      desc: 'Convenient diagnostic services and health screening.',
    },
    {
      icon: Clock3,
      name: 'Emergency Care',
      desc: 'Emergency support and coordinated hospital care.',
    },
  ]

  return (
    <div className="site-shell">

      {/* TOP BAR */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span><Clock3 size={14} /> 24/7 Emergency Support</span>
          <span><Phone size={14} /> +91 44 4000 1234</span>
          <span><MapPin size={14} /> Chennai, Tamil Nadu</span>
        </div>
      </div>

      {/* HEADER AND NAVIGATION */}
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#home">
            <span className="brand-mark">
              <HeartPulse size={25} />
            </span>
            <span>
              CareWell
              <small>MULTISPECIALITY HOSPITAL</small>
            </span>
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Departments</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#appointment" onClick={() => setMenuOpen(false)}>Appointments</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

            <a className="nav-cta" href="#appointment">
              Book an Appointment <ArrowRight size={15} />
            </a>

            <a
              href="#privacy-requests"
              onClick={() => setMenuOpen(false)}
            >
              Privacy Requests
            </a>
          </nav>
        </div>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span /> CARE THAT MOVES YOU FORWARD
              </div>

              <h1>
                Your health.<br />
                <em>Our priority.</em>
              </h1>

              <p>
                Thoughtful, expert healthcare for every stage of life.
                Meet a team that listens, cares and puts your wellbeing first.
              </p>

              <div className="hero-actions">
                <a className="primary-btn" href="#appointment">
                  Request an appointment <ArrowRight size={17} />
                </a>

                <a className="text-btn" href="#services">
                  Explore departments
                </a>
              </div>

              <div className="hero-proof">
                <div className="proof-icon">
                  <ShieldCheck />
                </div>

                <span>
                  <strong>Care with confidence</strong>
                  <small>A patient-first approach, every day.</small>
                </span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image">
                <div className="image-label">
                  <span className="pulse-dot" /> Here for your health
                </div>
              </div>

              <div className="floating-card">
                <div className="float-icon">
                  <HeartPulse />
                </div>

                <div>
                  <strong>Expert care</strong>
                  <small>Across key specialties</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="trust-strip">
          <div className="container trust-grid">
            <div>
              <strong>Patient-first</strong>
              <span>Care that listens</span>
            </div>

            <div>
              <strong>Experienced team</strong>
              <span>Skilled professionals</span>
            </div>

            <div>
              <strong>Modern facilities</strong>
              <span>Comfortable environment</span>
            </div>

            <div>
              <strong>Easy appointments</strong>
              <span>Simple enquiry process</span>
            </div>
          </div>
        </section>

        {/* DEPARTMENTS */}
        <section className="section" id="services">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">OUR DEPARTMENTS</div>
              <h2>
                Complete care, <em>closer to you.</em>
              </h2>
              <p>
                Explore our key specialties and find the right place to begin
                your care journey.
              </p>
            </div>

            <div className="service-grid">
              {services.map(({ icon: Icon, name, desc }) => (
                <article className="service-card" key={name}>
                  <div className="service-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{name}</h3>
                  <p>{desc}</p>

                  <a href="#appointment">
                    Make an enquiry <ArrowRight size={15} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section" id="about">
          <div className="container about-grid">
            <div className="about-photo">
              <div className="about-badge">
                <strong>Care</strong>
                <span>with compassion</span>
              </div>
            </div>

            <div className="about-copy">
              <div className="eyebrow">ABOUT CAREWELL</div>

              <h2>
                Healthcare built around <em>you.</em>
              </h2>

              <p>
                At CareWell, we believe good healthcare starts with listening.
                Our multidisciplinary approach is designed to make every
                interaction clear, respectful and supportive.
              </p>

              <ul>
                <li><CheckCircle2 /> Clear communication and guidance</li>
                <li><CheckCircle2 /> Coordinated, patient-focused services</li>
                <li><CheckCircle2 /> Respect for your privacy and choices</li>
              </ul>

              <a className="primary-btn" href="#contact">
                Get in touch <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* APPOINTMENT FORM */}
        <section className="section appointment-section" id="appointment">
          <div className="container appointment-grid">
            <div className="appointment-intro">
              <div className="eyebrow">TAKE THE NEXT STEP</div>

              <h2>
                Request an <em>appointment.</em>
              </h2>

              <p>
                Share your preferred details and our demonstration team will
                show an on-page confirmation. This sample website does not
                transmit or store patient details on a server.
              </p>

              <div className="appointment-note">
                <ShieldCheck />
                <span>
                  <strong>Your privacy matters</strong>
                  <small>
                    Please do not enter real medical details or sensitive
                    health information in this demonstration.
                  </small>
                </span>
              </div>
            </div>

            <form
              className="form-card"
              data-privyzen-notice="01a29823-e9d3-7333-8875-af15e1c88e63"
              onSubmit={submitAppointment}
              noValidate
            >
              <h3>Appointment enquiry</h3>
              <p className="form-subtitle">Fields marked * are required.</p>

              <div className="form-row">
                <label>
                  Full name *
                  <input
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>

                <label>
                  Email address *
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Phone number *
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91"
                    autoComplete="tel"
                  />
                </label>

                <label>
                  Department *
                  <select
                    value={form.department}
                    onChange={e =>
                      setForm({ ...form, department: e.target.value })
                    }
                  >
                    {services.map(s => (
                      <option key={s.name}>{s.name}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                Preferred date *
                <input
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                />
              </label>

              <label>
                Message (optional)
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="General enquiry only. Please do not include medical details."
                />
              </label>

              <button className="primary-btn submit-btn" type="submit">
                Send appointment enquiry <ArrowRight size={16} />
              </button>

              {formMessage && (
                <div className="form-feedback" role="status">
                  <CheckCircle2 size={18} />
                  <span>{formMessage}</span>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div>
              <div className="eyebrow">WE'RE HERE TO HELP</div>

              <h2>
                Let's start a <em>conversation.</em>
              </h2>

              <p>
                Have a general question? Send a message using this
                demonstration contact form.
              </p>

              <div className="contact-detail">
                <Phone />
                <span>
                  <small>Call us</small>
                  <strong>+91 44 4000 1234</strong>
                </span>
              </div>

              <div className="contact-detail">
                <MapPin />
                <span>
                  <small>Visit us</small>
                  <strong>Chennai, Tamil Nadu, India</strong>
                </span>
              </div>
            </div>

            <form
              className="contact-form"
              data-privyzen-notice="01a29823-e9d3-7333-8875-af15e1c88e63"
              onSubmit={submitContact}
              noValidate
            >
              <label>
                Your name *
                <input
                  value={contact.name}
                  onChange={e =>
                    setContact({ ...contact, name: e.target.value })
                  }
                  placeholder="Your name"
                />
              </label>

              <label>
                Email address *
                <input
                  type="email"
                  value={contact.email}
                  onChange={e =>
                    setContact({ ...contact, email: e.target.value })
                  }
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Message *
                <textarea
                  rows={4}
                  value={contact.message}
                  onChange={e =>
                    setContact({ ...contact, message: e.target.value })
                  }
                  placeholder="How can we help?"
                />
              </label>

              <button className="primary-btn" type="submit">
                Send message <ArrowRight size={16} />
              </button>

              {contactMessage && (
                <div className="form-feedback" role="status">
                  {contactMessage}
                </div>
              )}
            </form>
          </div>
        </section>

        {/* PRIVYZEN DSAR - PRIVACY REQUESTS */}
        <section className="section" id="privacy-requests">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">PRIVACY CENTRE</div>

              <h2>
                Your privacy, <em>your rights.</em>
              </h2>

              <p>
                Submit a request regarding your personal information
                through our privacy request form.
              </p>
            </div>

            {/* PrivyZen DSAR form renders in this container */}
            <div data-privyzen-dsar></div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-main">
          <div className="brand footer-brand">
            <span className="brand-mark">
              <HeartPulse size={25} />
            </span>

            <span>
              CareWell
              <small>MULTISPECIALITY HOSPITAL</small>
            </span>
          </div>

          <p>
            A demonstration hospital website created to test privacy notice
            and cookie-consent workflows.
          </p>

          <div className="footer-links">
            <a href="#appointment">Appointments</a>

            <button onClick={() => setNoticeOpen(true)}>
              Privacy notice
            </button>

            <button
              onClick={() => {
                setDraftPrefs(cookiePrefs ?? defaultPrefs)
                setCookieSettingsOpen(true)
              }}
            >
              Cookie preferences
            </button>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 CareWell Multispeciality Hospital · Demo website</span>
          <span>Not a real healthcare provider.</span>
        </div>
      </footer>

      {/* COOKIE BANNER */}
      {!cookiePrefs && (
        <div className="cookie-banner">
          <div className="cookie-symbol">
            <ShieldCheck />
          </div>

          <div className="cookie-copy">
            <strong>Your privacy choices</strong>

            <p>
              We use essential cookies to make this demo website work.
              With your permission, optional analytics and marketing cookies
              can also be enabled.{' '}
              <button
                className="inline-link"
                onClick={() => setNoticeOpen(true)}
              >
                Read our privacy notice
              </button>.
            </p>
          </div>

          <div className="cookie-actions">
            <button
              className="secondary-btn"
              onClick={() => chooseCookies('reject')}
            >
              Reject All
            </button>

            <button
              className="secondary-btn"
              onClick={() => {
                setDraftPrefs(defaultPrefs)
                setCookieSettingsOpen(true)
              }}
            >
              Manage preferences
            </button>

            <button
              className="primary-btn"
              onClick={() => chooseCookies('accept')}
            >
              Accept All
            </button>
          </div>
        </div>
      )}

      {/* COOKIE PREFERENCES MODAL */}
      {cookieSettingsOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={e => {
            if (e.target === e.currentTarget) {
              setCookieSettingsOpen(false)
            }
          }}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-title"
          >
            <button
              className="modal-close"
              onClick={() => setCookieSettingsOpen(false)}
              aria-label="Close"
            >
              <X />
            </button>

            <div className="eyebrow">PRIVACY SETTINGS</div>

            <h2 id="cookie-title">Cookie preferences</h2>

            <p>
              Choose which optional cookie categories may be enabled
              in this demonstration.
            </p>

            <div className="preference-row">
              <div>
                <strong>Strictly necessary</strong>
                <small>
                  Required for core website functions. Always active.
                </small>
              </div>

              <span className="always-on">Always on</span>
            </div>

            <div className="preference-row">
              <div>
                <strong>Analytics</strong>
                <small>
                  Demonstration preference category. No analytics provider
                  is connected.
                </small>
              </div>

              <input
                type="checkbox"
                checked={draftPrefs.analytics}
                onChange={e =>
                  setDraftPrefs({
                    ...draftPrefs,
                    analytics: e.target.checked,
                  })
                }
              />
            </div>

            <div className="preference-row">
              <div>
                <strong>Marketing</strong>
                <small>
                  Demonstration preference category. No advertising pixel
                  is connected.
                </small>
              </div>

              <input
                type="checkbox"
                checked={draftPrefs.marketing}
                onChange={e =>
                  setDraftPrefs({
                    ...draftPrefs,
                    marketing: e.target.checked,
                  })
                }
              />
            </div>

            <button
              className="primary-btn full-btn"
              onClick={() => applyCookiePreferences(draftPrefs)}
            >
              Save my choices
            </button>

            <button
              className="text-btn modal-reject"
              onClick={() => chooseCookies('reject')}
            >
              Reject all optional cookies
            </button>
          </section>
        </div>
      )}

      {/* PRIVACY NOTICE MODAL */}
      {noticeOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={e => {
            if (e.target === e.currentTarget) {
              setNoticeOpen(false)
            }
          }}
        >
          <section
            className="modal notice-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-title"
          >
            <button
              className="modal-close"
              onClick={() => setNoticeOpen(false)}
              aria-label="Close"
            >
              <X />
            </button>

            <div className="eyebrow">CAREWELL · DEMONSTRATION</div>

            <h2 id="notice-title">Privacy notice</h2>

            <p className="notice-updated">
              Demo notice · Version 1.0 · 22 December 2026
            </p>

            <div className="notice-content">
              <h3>1. Who we are</h3>
              <p>
                CareWell Multispeciality Hospital is a fictional organisation
                used for a website and privacy-workflow demonstration.
                This is not a real hospital or a legally approved privacy notice.
              </p>

              <h3>2. Information in this demonstration</h3>
              <p>
                The appointment and contact forms collect values only in the
                browser to demonstrate form interaction. They do not send
                information to a server or create a real appointment.
                Please do not enter real patient, medical, or sensitive
                personal information.
              </p>

              <h3>3. Purposes</h3>
              <p>
                In a real service, information may be used to respond to
                enquiries, coordinate appointments, provide requested services,
                maintain security and meet applicable legal obligations.
                The live purposes and lawful basis must be configured and
                approved by the organisation.
              </p>

              <h3>4. Cookies and similar technologies</h3>
              <p>
                This demo uses a strictly necessary first-party cookie and
                stores optional category choices in browser storage.
                No third-party analytics or advertising tracker is connected
                by default. You can change optional cookie choices using
                Cookie preferences in the footer.
              </p>

              <h3>5. Your choices and rights</h3>
              <p>
                For a real deployment, the organisation should explain
                applicable rights, contact channels, retention periods,
                grievance process and any sharing with service providers.
                These details must be replaced with verified organisational
                information.
              </p>

              <h3>6. Contact</h3>
              <p>
                Use this demonstration site's contact section for interface
                testing only. Do not submit real personal or health information.
              </p>
            </div>

            <form onSubmit={acknowledgeNotice}>
              <label className="ack-check">
                <input type="checkbox" required />
                I have read this demonstration privacy notice.
              </label>

              <button className="primary-btn full-btn" type="submit">
                {noticeAcknowledged ? 'Close notice' : 'Acknowledge notice'}
              </button>
            </form>

            <p className="notice-footnote">
              This acknowledgement is stored locally in this browser only.
              It is not a production consent record.
            </p>
          </section>
        </div>
      )}

    </div>
  )
}
