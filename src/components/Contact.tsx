import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Reveal } from "./Reveal";

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7h5.2a2.6 2.6 0 0 1 0 5.2H3V7Z" />
      <path d="M3 12.2h5.6a2.7 2.7 0 0 1 0 5.4H3v-5.4Z" />
      <path d="M15 8h4.5" />
      <path d="M14 14.5a3.5 3.5 0 1 1 6.6 1.5H14v-1.5Zm0 0a3.5 3.5 0 0 1 7 0" />
    </svg>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section contact-section section-border">
      <div className="container">
        <div className="contact-layout">
          <Reveal>
            <p className="section-label">07 — Contact</p>
            <h2 className="contact-heading">
              Have a product, idea or experience worth improving?
            </h2>
            <p className="contact-sub">Let&apos;s connect.</p>
          </Reveal>

          <Reveal delay={0.08} className="contact-right">
            <div className="contact-direct-list">
              <div className="contact-direct-item">
                <span className="contact-field-label">Email</span>
                <a className="contact-direct-link" href={`mailto:${PROFILE.email}`}>
                  <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>

              <div className="contact-direct-item">
                <span className="contact-field-label">Phone</span>
                <a className="contact-direct-link" href="tel:+91748395076">
                  <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            <div className="contact-socials-wrap">
              <span className="contact-field-label">Profiles</span>
              <ul className="contact-social-list">
                <li>
                  <a
                    className="contact-social-link"
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="social-left">
                      <LinkedInIcon />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight size={15} strokeWidth={1.6} className="social-arrow" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    className="contact-social-link"
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="social-left">
                      <GitHubIcon />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight size={15} strokeWidth={1.6} className="social-arrow" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    className="contact-social-link"
                    href={PROFILE.socials.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="social-left">
                      <BehanceIcon />
                      <span>Behance</span>
                    </span>
                    <ArrowUpRight size={15} strokeWidth={1.6} className="social-arrow" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
