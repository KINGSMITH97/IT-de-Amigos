"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navigationItems = [
  { href: "#services", label: "Services", section: "services" },
  { href: "#approach", label: "How we help", section: "approach" },
  { href: "#why-us", label: "Why choose us", section: "why-us" },
  { href: "#about", label: "About us", section: "about" },
  { href: "#faq", label: "FAQs", section: "faq" },
  { href: "#contact", label: "Contact", section: "contact" },
];

export default function SiteHeader() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px" }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "#services, #about, #approach, #why-us, #faq, #contact"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 0.75] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function renderNavigation() {
    return navigationItems.map(({ href, label, section }) => (
      <a
        key={section}
        href={href}
        aria-current={activeSection === section ? "location" : undefined}
      >
        {label}
      </a>
    ));
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Amigos IT Services home">
          <Image
            className="brand-logo"
            src="/amigos-logo-symbol.png"
            alt=""
            width={237}
            height={209}
            loading="eager"
            unoptimized
          />
          <span className="brand-name">
            <strong>AMIGOS</strong>
            <span>IT SERVICES</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {renderNavigation()}
        </nav>

        <a className="button button-primary header-cta" href="#contact">
          Contact options
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M14 7l5 5-5 5" />
          </svg>
        </a>

        <details
          className="mobile-menu"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              event.currentTarget.open = false;
            }
          }}
        >
          <summary aria-label="Toggle navigation">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            {renderNavigation()}
            <a className="button button-primary" href="#contact">
              Contact options
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
