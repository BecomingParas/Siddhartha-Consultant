const services = [
  { n: '01', title: 'Architectural Design & House Plans', text: 'Custom residential floor plans, municipal drawings and practical home designs shaped around your family and plot.' },
  { n: '02', title: 'Civil Construction', text: 'Complete building construction with dependable materials, skilled workmanship and dedicated site supervision.' },
  { n: '03', title: 'Structural Engineering', text: 'Safe, durable structural design and foundation engineering built for long-term strength and peace of mind.' },
  { n: '04', title: 'Renovation & Maintenance', text: 'Thoughtful repairs, structural strengthening and upgrades to refresh and extend existing buildings.' },
  { n: '05', title: '3D Visualization', text: 'Clear 3D views of your home before construction begins so you know exactly how your space will look.' },
  { n: '06', title: 'Site Survey & Supervision', text: 'Field engineers on site to check measurements, steel reinforcement, concrete work and finishing quality.' },
];

const fieldHighlights = [
  {
    title: 'Engineers Working on Site',
    caption: 'Our civil engineers inspecting construction progress and coordinating directly with site teams.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'House Plans & Drafting',
    caption: 'Careful preparation of residential house maps, room layouts and technical drawings.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Active Site & Structural Work',
    caption: 'Hands-on supervision across foundation layout, column framing, slabs and finishing.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Steel & Quality Inspection',
    caption: 'Checking reinforcement, alignment and safety standards at every stage of the build.',
    image: 'https://images.unsplash.com/photo-1587582423116-ec07293f0395?auto=format&fit=crop&w=1200&q=85',
  },
];

const steps = [
  { n: '01', title: 'Call Us Directly', text: 'Reach us at +977 984-7475983 to share your plot location, size and what you are planning to build.' },
  { n: '02', title: 'Site Visit & House Plan', text: 'We inspect your site and prepare clear architectural drawings and floor plans tailored to your needs.' },
  { n: '03', title: 'Engineering & Construction', text: 'Our engineers manage structural design and supervise construction work cleanly in the field.' },
  { n: '04', title: 'Completion & Handover', text: 'We check every finishing detail and hand over a home built with care and dependability.' },
];

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="phone-icon">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#home">
            <img src="/logo.png" alt="Siddhartha Consultant logo" />
            <span className="brand-copy">
              <b>SIDDHARTHA</b>
              <small>ARCHITECT &amp; CONSULTANT</small>
            </span>
          </a>
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#services">What We Do</a>
            <a href="#field">In the Field</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav-cta" href="tel:+9779847475983">
            <PhoneIcon /> +977 984-7475983
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <video
          className="hero-video"
          src="/siddhartha.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-content">
            <p className="hero-kicker">Architecture · Engineering · Construction</p>
            <h1>House Design, Engineering<br />&amp; Construction.</h1>
            <p className="hero-lead">Custom house plans, dependable structural design, and on-site construction supervision in Butwal, Nepal.</p>
            <div className="hero-actions">
              <a className="btn btn-white btn-lg" href="tel:+9779847475983">
                <PhoneIcon /> Call +977 984-7475983
              </a>
              <a className="hero-link" href="#services">Explore what we do ↓</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container two-col">
          <div>
            <p className="section-label">Who We Are</p>
            <h2>Architecture, engineering &amp; construction under one roof.</h2>
          </div>
          <div className="about-copy">
            <p className="lead">Siddhartha Architect &amp; Consultant brings experienced architects and civil engineers together to design and build reliable homes and commercial spaces.</p>
            <p>Whether you are planning a new house, need municipal drawings, or want trusted engineers supervising your construction site, give us a call and speak directly with our team.</p>
            <a className="text-cta" href="tel:+9779847475983">Call +977 984-7475983 to talk with us →</a>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="services">
        <div className="container">
          <div className="section-intro">
            <p className="section-label">What We Do</p>
            <h2>Complete design and building services.</h2>
            <p>Clear guidance from your first phone call through house planning, structural engineering and site construction.</p>
          </div>
          <div className="services-list">
            {services.map((s) => (
              <article className="service-box" key={s.n}>
                <span className="service-num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href="tel:+9779847475983">Call to enquire →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="field">
        <div className="container">
          <div className="section-intro">
            <p className="section-label">Our Team in Action</p>
            <h2>House planning and engineers in the field.</h2>
            <p>Our architects and civil engineers work hands-on—from preparing house maps and structural drawings to supervising work on the construction site.</p>
          </div>
          <div className="field-showcase">
            {fieldHighlights.map((item) => (
              <article className="field-item" key={item.title}>
                <img src={item.image} alt={item.title} />
                <div className="field-item-copy">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-intro">
            <p className="section-label">How We Work</p>
            <h2>A simple, honest process.</h2>
          </div>
          <div className="steps-list">
            {steps.map((step) => (
              <div className="step-row" key={step.n}>
                <span className="step-num">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="container contact-wrap">
          <div className="contact-main">
            <p className="section-label light">Get in Touch</p>
            <h2>Call us directly to discuss your plan.</h2>
            <p>Have a plot or building idea? Speak directly with our team by phone or WhatsApp—we will be glad to answer your questions and guide you.</p>
            <div className="contact-buttons">
              <a className="btn btn-white" href="tel:+9779847475983">
                <PhoneIcon /> Call +977 984-7475983
              </a>
              <a className="btn btn-outline-light" href="https://wa.me/9779847475983" target="_blank" rel="noreferrer">
                Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-info">
            <div className="contact-row">
              <span>Phone</span>
              <a href="tel:+9779847475983">+977 984-7475983</a>
            </div>
            <div className="contact-row">
              <span>Email</span>
              <a href="mailto:siddharthaconsultant@gmail.com">siddharthaconsultant@gmail.com</a>
            </div>
            <div className="contact-row">
              <span>Office</span>
              <p>Butwal, Nepal</p>
            </div>
            <div className="contact-row">
              <span>Social Links</span>
              <div className="social-links">
                <a href="https://www.tiktok.com/@siddhartha_consultant" target="_blank" rel="noreferrer">
                  TikTok ↗
                </a>
                <a href="https://www.facebook.com/p/Siddhartha-Architect-Consultant-100064191874741/" target="_blank" rel="noreferrer">
                  Facebook ↗
                </a>
                <a href="https://www.instagram.com/siddhartha_consultant" target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#home">
            <img src="/logo.png" alt="Siddhartha Consultant logo" />
            <span className="brand-copy">
              <b>SIDDHARTHA</b>
              <small>ARCHITECT &amp; CONSULTANT</small>
            </span>
          </a>
          <p>© {new Date().getFullYear()} Siddhartha Architect &amp; Consultant · Butwal, Nepal</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </footer>

      <div className="floating-actions">
        <a
          className="call-float"
          href="tel:+9779847475983"
          aria-label="Call +977 984-7475983 directly"
          title="Call +977 984-7475983"
        >
          <PhoneIcon />
          <span>Call Now</span>
        </a>
        <a
          className="whatsapp-float"
          href="https://wa.me/9779847475983"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.76 12.76 0 0 0 6.33 1.67h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.63-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2Zm0 23.38h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.58 10.58 0 0 1-1.62-5.64c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.49 1.1 7.49 3.11a10.55 10.55 0 0 1 3.1 7.5c0 5.85-4.76 10.61-10.67 10.53Zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </a>
      </div>
    </main>
  );
}
