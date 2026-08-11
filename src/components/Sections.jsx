"use client";

import React, { useState, useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";

// ─── CHAPTER DEFINITIONS ────────────────────────────────────────────────
const CHAPTERS = [
  { id: "origin",      label: "Home",        scene: 0  },
  { id: "proof",       label: "Proof",       scene: 1  },
  { id: "case-study",  label: "Case Study",  scene: 2  },
  { id: "services",    label: "Services",    scene: 3  },
  { id: "how-we-work", label: "How We Work", scene: 7  },
  { id: "sectors",     label: "Sectors",     scene: 8  },
  { id: "philosophy",  label: "Philosophy",  scene: 9  },
  { id: "contact",     label: "Contact",     scene: 10 },
];

// ─── SCENE SECTION ───────────────────────────────────────────────────────
function SceneSection({ children, align = "center", id, style = {} }) {
  return (
    <section
      id={id}
      data-chapter={id}
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent:
          align === "left"  ? "flex-start"
          : align === "right" ? "flex-end"
          : "center",
        padding:
          align === "left"  ? "0 0 0 8%"
          : align === "right" ? "0 8% 0 0"
          : "0 5%",
        position: "relative",
        zIndex: 10,
        pointerEvents: "none",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

// ─── FADE IN ─────────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      viewport={{ once: false, margin: "-12% 0px -18% 0px" }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay }}
      style={{ pointerEvents: "auto" }}
    >
      {children}
    </motion.div>
  );
}

// ─── CHAPTER NAVIGATOR ───────────────────────────────────────────────────
function ChapterNav({ activeChapter, onNavigate }) {
  return (
    <nav className="chapter-nav" aria-label="Chapter navigation">
      <div className="chapter-nav-line" />
      {CHAPTERS.map((ch) => (
        <button
          key={ch.id}
          className={`chapter-nav-item ${activeChapter === ch.id ? "active" : ""}`}
          onClick={() => onNavigate(ch.scene)}
          aria-label={`Jump to ${ch.label}`}
          title={ch.label}
        >
          <span className="chapter-nav-dot" />
          <span className="chapter-nav-label">{ch.label}</span>
        </button>
      ))}
    </nav>
  );
}

// ─── CONSULTATION MODAL ──────────────────────────────────────────────────
function Modal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused]     = useState(null);
  const fp = (id) => ({ onFocus: () => setFocused(id), onBlur: () => setFocused(null) });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = {
      name:      e.target["m-name"].value,
      org:       e.target["m-org"].value,
      email:     e.target["m-email"].value,
      role:      e.target["m-role"].value,
      industry:  e.target["m-industry"].value,
      challenge: e.target["m-challenge"].value,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => { setSubmitted(false); onClose(); }, 4000);
      } else {
        alert("There was an issue sending your request. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`modal-backdrop ${isOpen ? "open" : ""}`}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>

        {submitted ? (
          <div className="success-msg">
            <div className="success-icon">&#10022;</div>
            <h3>Assessment Initiated</h3>
            <p>Our architects will contact you within one business day to begin your operational intelligence assessment.</p>
          </div>
        ) : (
          <>
            <div className="modal-eyebrow">BerryX Systems &middot; Strategic Advisory</div>
            <h2 className="modal-title">Request an AI Readiness Assessment</h2>
            <p className="modal-sub">
              Tell us about your operational environment. We will identify where intelligence creates the highest impact &mdash; at no cost, no obligation.
            </p>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row-pair">
                <div className={`form-row ${focused === "name" ? "focused" : ""}`}>
                  <label htmlFor="m-name">Full Name</label>
                  <input id="m-name" type="text" required placeholder="Your name" {...fp("name")} />
                </div>
                <div className={`form-row ${focused === "org" ? "focused" : ""}`}>
                  <label htmlFor="m-org">Organisation</label>
                  <input id="m-org" type="text" required placeholder="Company or institution" {...fp("org")} />
                </div>
              </div>
              <div className="form-row-pair">
                <div className={`form-row ${focused === "email" ? "focused" : ""}`}>
                  <label htmlFor="m-email">Work Email</label>
                  <input id="m-email" type="email" required placeholder="you@company.com" {...fp("email")} />
                </div>
                <div className={`form-row ${focused === "role" ? "focused" : ""}`}>
                  <label htmlFor="m-role">Your Title</label>
                  <input id="m-role" type="text" placeholder="e.g. VP Operations, CTO" {...fp("role")} />
                </div>
              </div>
              <div className={`form-row ${focused === "industry" ? "focused" : ""}`}>
                <label htmlFor="m-industry">Industry</label>
                <select id="m-industry" defaultValue="" {...fp("industry")}>
                  <option value="" disabled>Select your sector</option>
                  <option>Manufacturing</option>
                  <option>Energy &amp; Utilities</option>
                  <option>Logistics &amp; Supply Chain</option>
                  <option>Financial Services</option>
                  <option>Agriculture &amp; Agri-tech</option>
                  <option>Public Sector &amp; Government</option>
                  <option>Healthcare &amp; Life Sciences</option>
                  <option>Pharmaceutical</option>
                  <option>Other</option>
                </select>
              </div>
              <div className={`form-row ${focused === "challenge" ? "focused" : ""}`}>
                <label htmlFor="m-challenge">Where does intelligence matter most in your operations?</label>
                <textarea id="m-challenge" rows={4}
                  placeholder="Describe the decision, process, or environment where better intelligence would create the most impact..."
                  {...fp("challenge")} />
              </div>
              <button type="submit" className="form-submit" id="submit-btn" disabled={isSubmitting}>
                <span>{isSubmitting ? "Sending..." : "Request AI Readiness Assessment"}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <p className="form-footnote">No cost &middot; No commitment &middot; Response within one business day</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

// ─── MAIN SECTIONS ───────────────────────────────────────────────────────
export default function Sections() {
  const [modalOpen,     setModalOpen]     = useState(false);
  const [activeChapter, setActiveChapter] = useState("origin");

  const navigateTo = (sceneIndex) => {
    const vh = window.innerHeight;
    window.scrollTo({ top: sceneIndex * vh, behavior: "smooth" });
  };

  useEffect(() => {
    const SCENE_COUNT = 11;
    const onScroll = () => {
      const scrollTop  = window.scrollY;
      const maxScroll  = document.documentElement.scrollHeight - window.innerHeight;
      const progress   = maxScroll > 0 ? scrollTop / maxScroll : 0;
      const sceneIndex = Math.round(progress * (SCENE_COUNT - 1));

      if      (sceneIndex <= 0)                         setActiveChapter("origin");
      else if (sceneIndex === 1)                        setActiveChapter("proof");
      else if (sceneIndex === 2)                        setActiveChapter("case-study");
      else if (sceneIndex >= 3 && sceneIndex <= 6)      setActiveChapter("services");
      else if (sceneIndex === 7)                        setActiveChapter("how-we-work");
      else if (sceneIndex === 8)                        setActiveChapter("sectors");
      else if (sceneIndex === 9)                        setActiveChapter("philosophy");
      else                                              setActiveChapter("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ChapterNav activeChapter={activeChapter} onNavigate={navigateTo} />

      {/* Scrollable story: 11 x 100vh = 1100vh */}
      <div style={{ position: "relative", zIndex: 10 }}>

        {/* ══ SCENE 1: HERO ══════════════════════════════════════ */}
        <SceneSection id="origin">
          <FadeIn>
            <div className="narr">
              <p className="narr-tag">BerryX Systems &mdash; Industrial Intelligence</p>
              <h1 className="narr-headline">
                We build <em>AI systems</em><br />for businesses that<br />cannot afford to be wrong.
              </h1>
              <p className="narr-sub">
                Enterprise AI platforms engineered for mission-critical operations.<br />
                From autonomous workflow engines to real-time predictive analytics &mdash;<br />
                powering industrial decisions with battle-tested operational intelligence.
              </p>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 2: PROOF ═════════════════════════════════════ */}
        <SceneSection id="proof">
          <FadeIn>
            <div className="proof-card">
              <p className="narr-tag" style={{ justifyContent: "flex-start", marginBottom: "1.2rem" }}>
                Built for Enterprise Scale
              </p>
              <h2 className="proof-headline">
                Engineered for scale.<br />
                Proven in <em>production.</em>
              </h2>
              <p className="proof-tagline">
                Our intelligent platforms power core enterprise operations &mdash; unifying inventory management, automated 
                payroll, sales analytics, and field workforce coordination for over 100 active users in mission-critical environments.
              </p>
              <div className="proof-metrics">
                <div className="proof-metric">
                  <div className="proof-metric-number">100+</div>
                  <div className="proof-metric-label">Active Users</div>
                  <div className="proof-metric-sub">Enterprise workforce active daily</div>
                </div>
                <div className="proof-metric">
                  <div className="proof-metric-number">99.9%</div>
                  <div className="proof-metric-label">Operational Reliability</div>
                  <div className="proof-metric-sub">High-availability architecture</div>
                </div>
                <div className="proof-metric">
                  <div className="proof-metric-number">5+</div>
                  <div className="proof-metric-label">Integrated Modules</div>
                  <div className="proof-metric-sub">Inventory, Sales, Payroll, Analytics, Reports</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 3: CASE STUDY ════════════════════════════════ */}
        <SceneSection id="case-study" style={{ alignItems: "center", justifyContent: "center", padding: "0 5%" }}>
          <FadeIn>
            <div className="case-study-card">
              <div className="cs-header">
                <div>
                  <h2 className="cs-title">BerryX Pilot &mdash; Case Study</h2>
                  <p className="cs-context">
                    Pharmaceutical distribution enterprise &middot; Gurugram, Haryana, India
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.8rem" }}>
                  <a
                    href={process.env.NEXT_PUBLIC_PILOT_URL || "/pilot"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pilot-try-btn"
                    id="pilot-try-btn-case-study"
                  >
                    Try It Live
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                  <div className="cs-badge-group" style={{ flexDirection: "row" }}>
                    <span className="cs-badge cs-badge--live">Live Platform</span>
                    <span className="cs-badge">100+ Users</span>
                  </div>
                </div>
              </div>

              <div className="cs-phases">
                <div className="cs-phase cs-phase--problem">
                  <p className="cs-phase-label cs-phase-label--problem">The Challenge</p>
                  <ul>
                    <li>Data siloed across departments with no unified view</li>
                    <li>No real-time visibility into stock and inventory movement</li>
                    <li>Manual, error-prone payroll and attendance tracking</li>
                    <li>Delayed reporting and fragmented operational analytics</li>
                    <li>Difficulty tracking field sales performance against targets</li>
                  </ul>
                </div>
                <div className="cs-phase cs-phase--solution">
                  <p className="cs-phase-label cs-phase-label--solution">What We Built</p>
                  <ul>
                    <li>Live stock management with unified operational tracking</li>
                    <li>Real-time visual dashboards and sales performance metrics</li>
                    <li>Automated attendance recording and payroll processing</li>
                    <li>Custom business intelligence insights and predictive analytics</li>
                    <li>Automated report generation with zero manual effort</li>
                  </ul>
                </div>
              </div>

              <p className="cs-features-label">Platform Modules Deployed</p>
              <div className="cs-feature-grid">
                <span className="cs-feature">Inventory Management</span>
                <span className="cs-feature">Sales Tracking</span>
                <span className="cs-feature">Employee Management</span>
                <span className="cs-feature">Payroll &amp; Attendance</span>
                <span className="cs-feature">Real-Time Dashboards</span>
                <span className="cs-feature">Automated Reporting</span>
                <span className="cs-feature">Business Analytics</span>
                <span className="cs-feature">Field Performance Monitoring</span>
              </div>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 4a: SERVICE 01 ═══════════════════════════════ */}
        <SceneSection id="services" align="left">
          <FadeIn>
            <div className="chapter-card">
              <span className="chapter-num">01</span>
              <p className="chapter-eyebrow">Decision Intelligence</p>
              <h3 className="chapter-title">Operational Decision Systems</h3>
              <p className="chapter-desc">
                AI that sharpens every consequential decision &mdash; procurement, compliance, risk, and resource allocation &mdash; in environments where error is not an option.
              </p>
              <div className="chapter-chips">
                <span>Procurement</span>
                <span>Compliance</span>
                <span>Risk Management</span>
                <span>Resource Allocation</span>
              </div>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 4b: SERVICE 02 ═══════════════════════════════ */}
        <SceneSection align="right">
          <FadeIn>
            <div className="chapter-card chapter-card--right">
              <span className="chapter-num">02</span>
              <p className="chapter-eyebrow">Domain-Specific AI</p>
              <h3 className="chapter-title">AI Native to Your Sector</h3>
              <p className="chapter-desc">
                Not adapted &mdash; native. Systems engineered to understand the regulatory constraints, operational rhythms, and data structures unique to your environment.
              </p>
              <div className="chapter-chips">
                <span>Manufacturing</span>
                <span>Energy</span>
                <span>Logistics</span>
                <span>Financial Services</span>
              </div>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 4c: SERVICE 03 ═══════════════════════════════ */}
        <SceneSection align="left">
          <FadeIn>
            <div className="chapter-card">
              <span className="chapter-num">03</span>
              <p className="chapter-eyebrow">Custom AI Products</p>
              <h3 className="chapter-title">Intelligent Platforms &amp; Portals</h3>
              <p className="chapter-desc">
                From management dashboards to autonomous workflow engines &mdash; we design and build complete AI products owned entirely by your organisation, end-to-end.
              </p>
              <div className="chapter-chips">
                <span>Workflow Automation</span>
                <span>Analytical Dashboards</span>
                <span>Predictive Operations</span>
              </div>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 4d: SERVICE 04 ═══════════════════════════════ */}
        <SceneSection align="right">
          <FadeIn>
            <div className="chapter-card chapter-card--amber chapter-card--right">
              <span className="chapter-num">04</span>
              <p className="chapter-eyebrow">Strategic Advisory</p>
              <h3 className="chapter-title">AI Readiness Assessment</h3>
              <p className="chapter-desc">
                Before a single line of code, our architects map your operational intelligence potential &mdash; at no cost, no obligation. This is where your transformation begins.
              </p>
              <div className="chapter-chips">
                <span>No Cost</span>
                <span>No Obligation</span>
                <span>Expert-Led</span>
              </div>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 8: HOW WE WORK ═══════════════════════════════ */}
        <SceneSection id="how-we-work">
          <FadeIn>
            <div className="narr" style={{ maxWidth: "880px" }}>
              <p className="narr-tag">How We Work</p>
              <h2 className="narr-headline" style={{ fontSize: "clamp(2.4rem, 4vw, 3.6rem)" }}>
                Every system we build<br />follows one <em>discipline.</em>
              </h2>
              <div className="process-steps">
                <div className="process-step">
                  <div className="step-node">
                    <span className="step-num">I</span>
                  </div>
                  <h3 className="step-title">Understand</h3>
                  <p className="step-desc">We sit with your leadership and map every decision, friction point, and operational gap &mdash; before touching any technology.</p>
                </div>
                <div className="process-step">
                  <div className="step-node">
                    <span className="step-num">II</span>
                  </div>
                  <h3 className="step-title">Design</h3>
                  <p className="step-desc">We architect the system around your data, workflows, and regulatory environment &mdash; nothing generic, nothing off-the-shelf.</p>
                </div>
                <div className="process-step">
                  <div className="step-node">
                    <span className="step-num">III</span>
                  </div>
                  <h3 className="step-title">Build</h3>
                  <p className="step-desc">End-to-end engineering from architecture to production-grade deployment. Your team owns the IP entirely.</p>
                </div>
                <div className="process-step">
                  <div className="step-node">
                    <span className="step-num">IV</span>
                  </div>
                  <h3 className="step-title">Deploy</h3>
                  <p className="step-desc">We stay through go-live and beyond. Onboarding, iteration, and continuous improvement until the system runs like your own.</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 9: SECTORS ═══════════════════════════════════ */}
        <SceneSection id="sectors">
          <FadeIn>
            <div className="narr">
              <p className="narr-tag">Where We Operate</p>
              <h2 className="narr-headline">
                The next generation<br />of industrial infrastructure<br />runs on <em>intelligence.</em>
              </h2>
              <div className="sector-grid">
                {[
                  "Manufacturing", "Energy & Utilities",
                  "Logistics", "Financial Services",
                  "Agriculture", "Public Sector",
                  "Pharmaceutical", "Healthcare",
                ].map(s => (
                  <span key={s} className="sector-tag">{s}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 10: PHILOSOPHY ═══════════════════════════════ */}
        <SceneSection id="philosophy">
          <FadeIn>
            <div className="narr">
              <p className="narr-tag">The Philosophy</p>
              <h2 className="narr-headline">
                Intelligence does not<br />just optimize. It <em>protects.</em><br />It <em>predicts. It decides.</em>
              </h2>
              <p className="narr-sub">BerryX Systems is that intelligence.</p>
            </div>
          </FadeIn>
        </SceneSection>

        {/* ══ SCENE 11: CONTACT ══════════════════════════════════ */}
        <SceneSection id="contact">
          <FadeIn>
            <div className="narr narr--cta">
              <p className="narr-tag">Begin Here</p>
              <h2 className="narr-headline">
                Your operations deserve<br />intelligence built for<br />their <em>complexity.</em>
              </h2>
              <p className="narr-sub">AI Readiness Assessment &mdash; no cost, no commitment.</p>

              <button
                className="cta-btn"
                id="book-consultation-btn"
                onClick={() => setModalOpen(true)}
              >
                Request an Assessment
              </button>

              {/* Dedicated Company Details & Address Card */}
              <div className="company-details-card">
                <div className="company-details-grid">
                  <div className="company-detail-item">
                    <div className="detail-tag">HEADQUARTERS LOCATION</div>
                    <div className="detail-value">BerryX Systems</div>
                    <div className="detail-sub">Sector 35, Gurugram, Haryana, India</div>
                  </div>
                  <div className="company-detail-item">
                    <div className="detail-tag">OFFICIAL EMAIL</div>
                    <a href="mailto:berryxsystems@gmail.com" className="detail-value detail-link" id="contact-footer-email">
                      berryxsystems@gmail.com
                    </a>
                    <div className="detail-sub">Direct Architecture Advisory</div>
                  </div>
                  <div className="company-detail-item">
                    <div className="detail-tag">CORPORATE PRESENCE</div>
                    <a href="https://www.linkedin.com/company/berryx-systems" target="_blank" rel="noopener noreferrer" className="detail-value detail-link" id="contact-footer-linkedin">
                      LinkedIn Page &rarr;
                    </a>
                    <div className="detail-sub">Verified Enterprise Page</div>
                  </div>
                </div>
              </div>

              <div className="industry-list">
                <span>Manufacturing</span>
                <span className="dot">&middot;</span>
                <span>Energy</span>
                <span className="dot">&middot;</span>
                <span>Logistics</span>
                <span className="dot">&middot;</span>
                <span>Financial Services</span>
                <span className="dot">&middot;</span>
                <span>Agriculture</span>
                <span className="dot">&middot;</span>
                <span>Public Sector</span>
                <span className="dot">&middot;</span>
                <span>Pharmaceutical</span>
              </div>
            </div>
          </FadeIn>
        </SceneSection>

      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </MotionConfig>
  );
}
