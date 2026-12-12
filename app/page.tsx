import SiteHeader from "./site-header";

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
              Less tech friction.
              <br />
              <span>More room to move.</span>
            </h1>
            <p className="hero-lead">
              Networks, security, software and support—joined up around the way
              your team actually works.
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
              Clear advice. Practical solutions. Follow-through you can count on.
            </p>
          </div>

          <div
            className="hero-visual hero-enter hero-enter-delay"
            role="img"
            aria-label="Illustration of connected IT services, including networks, devices and support."
          >
            <div className="visual-grid" aria-hidden="true" />
            <div className="console-window">
              <div className="console-topbar">
                <div className="console-brand">
                  <span className="console-mark" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                  <strong>AMIGOS <span>Service map</span></strong>
                </div>
                <div className="console-actions" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className="console-body">
                <aside className="console-sidebar" aria-hidden="true">
                  <span className="sidebar-active">
                    <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                  </span>
                  <span><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" /><path d="M12 8v8M8 12h8" /></svg></span>
                  <span><svg viewBox="0 0 24 24" fill="none"><path d="M4 17l5-5 4 3 7-8" /><path d="M15 7h5v5" /></svg></span>
                  <span><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3" /><path d="M5 20c1-4 3-6 7-6s6 2 7 6" /></svg></span>
                </aside>

                <div className="console-content">
                  <div className="console-heading">
                    <div>
                      <small>IT support / built around your team</small>
                      <strong>Connected services</strong>
                    </div>
                    <span className="live-status">Illustration</span>
                  </div>

                  <div className="console-metrics">
                    <article>
                      <small>NETWORKS + CCTV</small>
                      <strong>Plan. Install. Support.</strong>
                      <div className="metric-dots"><i /><i /><i /><i /><i /></div>
                    </article>
                    <article>
                      <small>SOFTWARE + DEVICES</small>
                      <strong>Built for daily work.</strong>
                      <div className="mini-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
                    </article>
                  </div>

                  <div className="network-panel">
                    <div className="network-panel-heading">
                      <span>Support that works together</span>
                      <small>Concept</small>
                    </div>
                    <div className="network-chart" aria-hidden="true">
                      <div className="chart-grid" />
                      <svg viewBox="0 0 300 92" fill="none" preserveAspectRatio="none">
                        <path className="chart-area" d="M0 70C25 65 38 72 55 55C72 38 88 48 104 42C124 35 136 58 156 48C176 38 184 28 205 36C226 44 236 24 255 31C274 38 284 18 300 22V92H0Z" />
                        <path className="chart-line" d="M0 70C25 65 38 72 55 55C72 38 88 48 104 42C124 35 136 58 156 48C176 38 184 28 205 36C226 44 236 24 255 31C274 38 284 18 300 22" />
                        <circle cx="205" cy="36" r="4" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="console-ticket">
              <span className="ticket-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 11a8 8 0 11-4.9-7.4M20 4v7h-7" />
                  <path d="M9 12l2 2 4-5" />
                </svg>
              </span>
              <span>
                <small>One accountable partner</small>
                <strong>Setup through follow-through</strong>
              </span>
            </div>

            <div className="console-orbit orbit-one" aria-hidden="true" />
            <div className="console-orbit orbit-two" aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className="service-ticker" aria-label="Networking, CCTV, software, hardware, printers and IT support">
        <div className="service-ticker-track" aria-hidden="true">
          <span>NETWORKS</span><i />
          <span>SECURITY</span><i />
          <span>SOFTWARE</span><i />
          <span>DEVICES</span><i />
          <span>SUPPORT</span><i />
          <span>NETWORKS</span><i />
          <span>SECURITY</span><i />
          <span>SOFTWARE</span><i />
          <span>DEVICES</span><i />
          <span>SUPPORT</span><i />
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
              <h2>One team. Every part of your IT.</h2>
            </div>
            <p className="section-intro">
              Networks, devices, software and support—joined up around your
              business, not the other way around.
            </p>
          </div>

          <div className="services-grid">
            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8M12 16v4M7 8h2M11 8h6" />
                </svg>
              </div>
              <div className="service-number">01</div>
              <h3>Networking &amp; CCTV</h3>
              <p>
                Reliable wired and wireless networks, structured cabling and
                CCTV systems planned around your premises.
              </p>
              <a href="#contact">
                Discuss your setup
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
              <h3>Software &amp; web development</h3>
              <p>
                Practical websites and software built to support your workflow,
                customers and day-to-day operations.
              </p>
              <a href="#contact">
                Build with us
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
                Device setup, diagnostics, repairs and upgrades for computers
                and essential office equipment.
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
                Installation, maintenance and troubleshooting for business
                printers, scanners and print networks.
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
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2M8 17h8" />
                </svg>
              </div>
              <div className="service-number">05</div>
              <h3>General IT support</h3>
              <p>
                Responsive help for users, systems and recurring technology
                issues, with clear reporting and follow-through.
              </p>
              <a href="#contact">
                Plan ongoing support
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </a>
            </article>

            <article className="service-card" data-reveal>
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 20V10M9 20V6M14 20v-7M19 20V3" />
                  <path d="M3 20h18" />
                </svg>
              </div>
              <div className="service-number">06</div>
              <h3>Digital marketing</h3>
              <p>
                Clear website, search and campaign support that helps your
                business reach and convert the right customers.
              </p>
              <a href="#contact">
                Grow your visibility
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
            <p>Not sure where to start?</p>
            <h2>Tell us what is slowing your team down.</h2>
          </div>
          <a className="button button-primary" href="#contact">
            Contact options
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
            <h2>From first signal to fully sorted.</h2>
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
              <h3>We listen</h3>
              <p>We learn how your team works and where technology is causing friction.</p>
            </article>

            <article className="process-step" data-reveal>
              <span className="process-number">02</span>
              <div className="process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="6" />
                  <path d="M16 16l4 4M8 11h6M11 8v6" />
                </svg>
              </div>
              <h3>We assess</h3>
              <p>We identify the immediate issue, wider risks and practical options.</p>
            </article>

            <article className="process-step" data-reveal>
              <span className="process-number">03</span>
              <div className="process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 20V8l8-5 8 5v12M8 20v-7h8v7M9 9h6" />
                  <path d="M2 20h20" />
                </svg>
              </div>
              <h3>We implement</h3>
              <p>We complete the agreed work carefully and keep your priorities in view.</p>
            </article>

            <article className="process-step" data-reveal>
              <span className="process-number">04</span>
              <div className="process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 11a8 8 0 11-4.9-7.4M20 4v7h-7" />
                  <path d="M9 12l2 2 4-5" />
                </svg>
              </div>
              <h3>We follow through</h3>
              <p>We confirm the outcome, explain next steps and remain available to help.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="engagement" id="engagement">
        <div className="container">
          <div className="engagement-heading" data-reveal>
            <p className="section-kicker">
              <span aria-hidden="true" />
              Ways to work together
            </p>
            <h2>Start with the support your team needs right now.</h2>
            <p>
              We can discuss a defined task, a planned improvement or ongoing
              support. Scope and arrangements are agreed together before work begins.
            </p>
          </div>
          <div className="engagement-grid">
            <article data-reveal>
              <span className="engagement-index">01 / Immediate need</span>
              <h3>One-off support</h3>
              <p>Get help assessing a specific issue with a device, printer or network.</p>
              <a href="#contact">Discuss a support request <span aria-hidden="true">→</span></a>
            </article>
            <article data-reveal>
              <span className="engagement-index">02 / Planned improvement</span>
              <h3>Project delivery</h3>
              <p>Plan a website, CCTV installation, network setup or other defined project.</p>
              <a href="#contact">Talk through a project <span aria-hidden="true">→</span></a>
            </article>
            <article data-reveal>
              <span className="engagement-index">03 / Ongoing needs</span>
              <h3>Regular IT support</h3>
              <p>Explore a continuing support arrangement shaped around your organisation.</p>
              <a href="#contact">Explore ongoing support <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>
      </section>

      <section className="industries" id="industries">
        <div className="container industries-grid">
          <div className="industries-copy" data-reveal>
            <p className="section-kicker">
              <span aria-hidden="true" />
              Who we support
            </p>
            <h2>Different teams. Different tech headaches.</h2>
            <p>
              We work with teams that need practical help, clear communication
              and technology that supports the business without unnecessary complexity.
            </p>
            <a className="button button-secondary" href="#contact">
              Talk about your organisation
            </a>
          </div>

          <div className="industry-list" data-reveal aria-label="Industries we support">
            <article>
              <span aria-hidden="true">01</span>
              <div>
                <h3>SMEs &amp; offices</h3>
                <p>Networks, devices and support that keep teams working.</p>
              </div>
            </article>
            <article>
              <span aria-hidden="true">02</span>
              <div>
                <h3>Schools</h3>
                <p>Dependable systems for administration, learning and security.</p>
              </div>
            </article>
            <article>
              <span aria-hidden="true">03</span>
              <div>
                <h3>Clinics</h3>
                <p>Practical, organised technology support for busy care teams.</p>
              </div>
            </article>
            <article>
              <span aria-hidden="true">04</span>
              <div>
                <h3>Retail &amp; hospitality</h3>
                <p>Connected operations for customer-facing, fast-moving businesses.</p>
              </div>
            </article>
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
            <a className="button button-secondary" href="#contact">View contact options</a>
          </div>
          <div className="faq-list" data-reveal>
            <details>
              <summary>What kinds of IT work do you take on?<span aria-hidden="true" /></summary>
              <p>
                Our services include networking and CCTV installation, software
                and web development, hardware and printer services, general IT
                support, and digital marketing.
              </p>
            </details>
            <details>
              <summary>Can you help with a single issue or project?<span aria-hidden="true" /></summary>
              <p>
                Yes. We can discuss a specific issue or a defined project, as
                well as whether regular support makes sense for your team.
              </p>
            </details>
            <details>
              <summary>Do you provide on-site or remote assistance?<span aria-hidden="true" /></summary>
              <p>
                The right approach depends on the work involved. We’ll discuss
                what can be handled remotely and when an on-site visit is needed.
              </p>
            </details>
            <details>
              <summary>How quickly can you respond?<span aria-hidden="true" /></summary>
              <p>
                Response arrangements depend on the scope and urgency. We’ll
                confirm the expected timing before agreeing on the work.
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
            <h2>Let&apos;s find the right IT solution for your organisation.</h2>
            <p>
              We&apos;re preparing our contact channels so we can respond clearly
              and reliably. Explore our services while the details are finalized.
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
              <div>
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M7 3H4a1 1 0 00-1 1c0 9.4 7.6 17 17 17a1 1 0 001-1v-3l-4-1-2 2c-4.2-1.7-6.3-3.8-8-8l2-2z" />
                  </svg>
                </span>
                <div>
                  <small>Phone / WhatsApp</small>
                  <strong>+233 · full number coming soon</strong>
                </div>
              </div>
              <div>
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <div>
                  <small>Email</small>
                  <strong>Address coming soon</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="consultation-form contact-pending">
            <div className="form-heading">
              <h3>Online enquiries are coming soon</h3>
            </div>
            <p className="form-connection-note">
              We&apos;re finalizing the phone number, email address and enquiry
              delivery. No information is collected or sent from this page yet.
            </p>
            <a className="button button-primary form-submit" href="#services">
              Browse services
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M14 7l5 5-5 5" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand" href="#top" aria-label="IT de AMIGOS home">
                <span className="brand-mark" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="brand-name">
                  IT de <strong>AMIGOS</strong>
                </span>
              </a>
              <p>Reliable IT support for growing organisations in Accra.</p>
            </div>

            <nav className="footer-links" aria-label="Footer navigation">
              <div>
                <h3>Services</h3>
                <a href="#services">Networking &amp; CCTV</a>
                <a href="#services">Software &amp; web</a>
                <a href="#services">Hardware &amp; printers</a>
                <a href="#services">IT support</a>
                <a href="#services">Digital marketing</a>
              </div>
              <div>
                <h3>Company</h3>
                <a href="#approach">How we work</a>
                <a href="#engagement">Ways to work together</a>
                <a href="#industries">Industries</a>
                <a href="#faq">FAQs</a>
                <a href="#contact">Contact</a>
              </div>
            </nav>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} IT de AMIGOS. All rights reserved.</p>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
