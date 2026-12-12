import SiteHeader from "./site-header";
import ServiceIllustration from "./service-illustration";
import Image from "next/image";

export default function Home() {
  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="hero" id="top">
        <div className="container hero-grid">
          <div className="hero-copy hero-enter">
            <p className="eyebrow">
              <span aria-hidden="true" />
              IT support / Accra, Ghana
            </p>
            <h1>
              Technology that works.
              <br />
              <span>Support you can rely on.</span>
            </h1>
            <p className="hero-lead">
              Responsive IT support for homes and businesses, from network
              setup and CCTV to website development, digital marketing and
              day-to-day help.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">
                Explore services
              </a>
              <a className="button button-secondary" href="#contact">
                Contact options
              </a>
            </div>
            <p className="hero-assurance">
              We listen, respond and shape our support around what you need.
            </p>
          </div>

          <div
            className="hero-visual hero-enter hero-enter-delay"
            role="img"
            aria-label="Animated illustration connecting Amigos IT Services: networking, website development, hardware, printers, CCTV, digital marketing, and general IT support."
          >
            <div className="visual-grid" aria-hidden="true" />
            <ServiceIllustration />

            <div className="console-orbit orbit-one" aria-hidden="true" />
            <div className="console-orbit orbit-two" aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className="service-ticker" aria-label="Networking, websites, hardware, printers, CCTV, digital marketing and IT support">
        <div className="service-ticker-track" aria-hidden="true">
          <span>NETWORKING</span><i />
          <span>WEBSITES</span><i />
          <span>HARDWARE</span><i />
          <span>PRINTERS</span><i />
          <span>CCTV</span><i />
          <span>DIGITAL MARKETING</span><i />
          <span>IT SUPPORT</span><i />
          <span>NETWORKING</span><i />
          <span>WEBSITES</span><i />
          <span>HARDWARE</span><i />
          <span>PRINTERS</span><i />
          <span>CCTV</span><i />
          <span>DIGITAL MARKETING</span><i />
          <span>IT SUPPORT</span><i />
        </div>
      </div>

      <section className="services" id="services">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <p className="section-kicker">
                <span aria-hidden="true" />
                What we do
              </p>
              <h2>One provider for the IT help you need.</h2>
            </div>
            <p className="section-intro">
              From network and CCTV setup to websites, digital marketing,
              printers and everyday technical help, we support homes and businesses.
            </p>
          </div>

          <div className="services-grid">
            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="5" r="2" />
                  <circle cx="19" cy="12" r="2" />
                  <circle cx="12" cy="19" r="2" />
                  <path d="m6.5 10.5 4-4m3 0 4 4m0 3-4 4m-3 0-4-4" />
                </svg>
              </div>
              <div className="service-number">01</div>
              <h3>Networking support</h3>
              <p>
                Setup, configuration, troubleshooting and maintenance of wired
                and wireless networks.
              </p>
              <a href="#contact">
                Discuss network support
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </a>
            </article>

            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M7 8h10M7 12h5M7 16h8" />
                </svg>
              </div>
              <div className="service-number">02</div>
              <h3>Website development</h3>
              <p>
                Professional, easy-to-manage websites for businesses and
                individuals.
              </p>
              <a href="#contact">
                Plan a website
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </a>
            </article>

            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 7h8M8 11h8M8 15h5M9 21v-3M15 21v-3" />
                </svg>
              </div>
              <div className="service-number">03</div>
              <h3>Hardware services</h3>
              <p>
                Diagnosis, repair, maintenance and upgrades for computers and
                related equipment.
              </p>
              <a href="#contact">
                Get hardware help
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </a>
            </article>

            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 8V3h10v5M7 17H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
                  <rect x="7" y="14" width="10" height="7" rx="1" />
                  <path d="M17 11h1" />
                </svg>
              </div>
              <div className="service-number">04</div>
              <h3>Printer services</h3>
              <p>
                Printer setup, troubleshooting, repair and maintenance.
              </p>
              <a href="#contact">
                Resolve printer issues
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </a>
            </article>

            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="8" width="18" height="11" rx="2" />
                  <path d="M7 8V5h10v3m-7 11v2h4v-2m-4-6h6" />
                </svg>
              </div>
              <div className="service-number">05</div>
              <h3>CCTV installation</h3>
              <p>
                Supply, installation and configuration of CCTV systems for
                homes and businesses.
              </p>
              <a href="#contact">
                Plan CCTV installation
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </a>
            </article>

            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 20V10M9 20V6M14 20v-7M19 20V3M3 20h18" />
                </svg>
              </div>
              <div className="service-number">06</div>
              <h3>Digital marketing</h3>
              <p>
                Digital marketing support to help your business reach and
                connect with more customers.
              </p>
              <a href="#contact">
                Discuss digital marketing
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </a>
            </article>

            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 13v-2a8 8 0 0116 0v2m-16-1H3v6h4v-6H4Zm16 0h1v6h-4v-6h3Zm-3 6a5 5 0 01-5 3h-2" />
                </svg>
              </div>
              <div className="service-number">07</div>
              <h3>General IT support</h3>
              <p>
                Day-to-day technical help for homes and businesses.
              </p>
              <a href="#contact">
                Get IT support
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="consultation-band" aria-label="Consultation call to action">
        <div className="container consultation-inner">
          <div data-reveal>
            <p>Need help with your technology?</p>
            <h2>Call us to arrange a visit.</h2>
          </div>
          <a className="button button-primary" href="#contact">
            Call Amigos IT Services
          </a>
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="container">
          <div className="approach-heading" data-reveal>
            <p className="section-kicker">
              <span aria-hidden="true" />
              How we work
            </p>
            <h2>Clear steps, from first call to follow-up.</h2>
          </div>

          <div className="process-grid">
            <article className="process-step" data-reveal>
              <span className="process-number">01</span>
              <div className="process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 5h16v11H9l-5 4v-4H4z" />
                  <path d="M8 9h8M8 12h5" />
                </svg>
              </div>
              <h3>Listen</h3>
              <p>We learn what you need or what has gone wrong.</p>
            </article>

            <article className="process-step" data-reveal>
              <span className="process-number">02</span>
              <div className="process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="6" />
                  <path d="M16 16l4 4M8 11h6M11 8v6" />
                </svg>
              </div>
              <h3>Assess</h3>
              <p>We check the site and equipment, then agree the work with you.</p>
            </article>

            <article className="process-step" data-reveal>
              <span className="process-number">03</span>
              <div className="process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 20V8l8-5 8 5v12M8 20v-7h8v7M9 9h6" />
                  <path d="M2 20h20" />
                </svg>
              </div>
              <h3>Deliver</h3>
              <p>We install, configure or repair, then test that it works.</p>
            </article>

            <article className="process-step" data-reveal>
              <span className="process-number">04</span>
              <div className="process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 11a8 8 0 11-4.9-7.4M20 4v7h-7" />
                  <path d="M9 12l2 2 4-5" />
                </svg>
              </div>
              <h3>Support</h3>
              <p>We follow up and remain available for maintenance.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="engagement" id="why-us">
        <div className="container">
          <div className="engagement-heading" data-reveal>
            <p className="section-kicker">
              <span aria-hidden="true" />
              Why choose us
            </p>
            <h2>A dependable IT partner that stays close.</h2>
            <p>
              We bring a wide range of IT services together, respond to our
              customers and shape arrangements around what they need.
            </p>
          </div>
          <div className="engagement-grid">
            <article data-reveal>
              <span className="engagement-index">01 / One provider</span>
              <h3>A wide range of IT services</h3>
              <p>Networking, websites, hardware, printers, CCTV, digital marketing and general IT support under one roof.</p>
              <a href="#services">Explore our services <span aria-hidden="true">→</span></a>
            </article>
            <article data-reveal>
              <span className="engagement-index">02 / Responsive service</span>
              <h3>Customer-focused support</h3>
              <p>We listen, explain things clearly and respond when something stops working.</p>
              <a href="#contact">Talk to our team <span aria-hidden="true">→</span></a>
            </article>
            <article data-reveal>
              <span className="engagement-index">03 / Flexible arrangements</span>
              <h3>Support that fits your needs</h3>
              <p>We agree arrangements with you to suit your home or business.</p>
              <a href="#contact">Discuss what you need <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="container about-grid">
          <div className="about-copy" data-reveal>
            <p className="section-kicker">
              <span aria-hidden="true" />
              About us
            </p>
            <h2>Technology support for homes and businesses.</h2>
            <p>
              Amigos IT Services is a startup IT support company helping homes
              and businesses keep their technology running reliably. From
              network setup to website development, we bring a range of IT
              services under one roof. As a young company, we stay close to our
              customers: we listen, we respond, and we shape our arrangements
              around what each client needs.
            </p>
            <div className="about-statements">
              <article>
                <h3>Our mission</h3>
                <p>To keep homes and businesses connected and productive through dependable, responsive IT support.</p>
              </article>
              <article>
                <h3>Our vision</h3>
                <p>To be a trusted technology partner that customers and businesses turn to first.</p>
              </article>
            </div>
          </div>

          <div className="values-column">
            <div className="values-heading" data-reveal>
              <p className="section-kicker">
                <span aria-hidden="true" />
                What we value
              </p>
              <h3>What matters in every interaction.</h3>
            </div>
            <div className="values-list" data-reveal aria-label="Company values">
              <article>
                <span aria-hidden="true">01</span>
                <div>
                  <h3>Responsiveness</h3>
                  <p>We act quickly when something stops working.</p>
                </div>
              </article>
              <article>
                <span aria-hidden="true">02</span>
                <div>
                  <h3>Reliability</h3>
                  <p>We aim to do the job properly and stand behind it.</p>
                </div>
              </article>
              <article>
                <span aria-hidden="true">03</span>
                <div>
                  <h3>Customer focus</h3>
                  <p>We explain things clearly and fit our service to the customer.</p>
                </div>
              </article>
              <article>
                <span aria-hidden="true">04</span>
                <div>
                  <h3>Flexibility</h3>
                  <p>We agree arrangements that suit both sides.</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="container faq-grid">
          <div className="faq-heading" data-reveal>
            <p className="section-kicker">
              <span aria-hidden="true" />
              Good to know
            </p>
            <h2>The details matter.</h2>
            <p>We’ll help you understand the options and agree the next step.</p>
            <a className="button button-secondary" href="#contact">Call us to arrange a visit</a>
          </div>
          <div className="faq-list" data-reveal>
            <details>
              <summary>What kinds of IT work do you take on?<span aria-hidden="true" /></summary>
              <p>
                We provide networking support, website development, hardware
                services, printer services, CCTV installation, digital
                marketing and general IT support.
              </p>
            </details>
            <details>
              <summary>Do you support homes as well as businesses?<span aria-hidden="true" /></summary>
              <p>
                Yes. We help both homes and businesses with day-to-day IT needs,
                equipment and installation projects.
              </p>
            </details>
            <details>
              <summary>How do I arrange a visit?<span aria-hidden="true" /></summary>
              <p>
                Call us to discuss your needs and arrange a visit. We’ll check
                the site and equipment, then agree the work with you.
              </p>
            </details>
            <details>
              <summary>What happens after the work is done?<span aria-hidden="true" /></summary>
              <p>
                We test the installation, configuration or repair, follow up
                with you and remain available for maintenance.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy" data-reveal>
            <p className="section-kicker section-kicker-light">
              <span aria-hidden="true" />
              Start a conversation
            </p>
            <h2>Let&apos;s keep your technology running reliably.</h2>
            <p>
              We&apos;d welcome a short meeting to understand your IT needs and
              show how we can help your home or business. Call us to arrange a
              visit.
            </p>

            <div className="contact-details">
              <div>
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 21s7-5.2 7-12A7 7 0 005 9c0 6.8 7 12 7 12z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </span>
                <div>
                  <small>Location</small>
                  <strong>Accra, Ghana</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="consultation-form contact-call-card">
            <div className="form-heading">
              <h3>Call to arrange a visit</h3>
            </div>
            <p className="form-connection-note">
              Reach our team on any of these numbers:
            </p>
            <div className="contact-phone-list" aria-label="Amigos IT Services phone numbers">
              <a href="tel:+233552609936">055 260 9936</a>
              <a href="tel:+233531519797">053 151 9797</a>
              <a href="tel:+233547262904">054 726 2904</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand" href="#top" aria-label="Amigos IT Services home">
                <Image
                  className="brand-logo"
                  src="/amigos-logo-symbol.png"
                  alt=""
                  width={237}
                  height={209}
                  unoptimized
                />
                <span className="brand-name">
                  <strong>AMIGOS</strong>
                  <span>IT SERVICES</span>
                </span>
              </a>
              <p>Responsive IT support for homes and businesses in Accra.</p>
            </div>

            <nav className="footer-links" aria-label="Footer navigation">
              <div>
                <h3>Services</h3>
                <a href="#services">Networking support</a>
                <a href="#services">Website development</a>
                <a href="#services">Hardware services</a>
                <a href="#services">Printer services</a>
                <a href="#services">CCTV installation</a>
                <a href="#services">Digital marketing</a>
                <a href="#services">General IT support</a>
              </div>
              <div>
                <h3>Company</h3>
                <a href="#about">About us</a>
                <a href="#approach">How we help</a>
                <a href="#why-us">Why choose us</a>
                <a href="#faq">FAQs</a>
                <a href="#contact">Contact</a>
              </div>
            </nav>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Amigos IT Services. All rights reserved.</p>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
