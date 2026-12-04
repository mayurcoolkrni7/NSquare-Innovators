import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { BlurWords, Lines, Reveal, RollLabel } from "./motion.jsx";

const spring = { type: "spring", bounce: 0, duration: 0.9 };

/** true once the top of `ref` has scrolled above `fraction` of the viewport height. */
function usePassed(ref, fraction) {
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    const check = () => {
      if (!ref.current) return;
      setPassed(ref.current.getBoundingClientRect().top < window.innerHeight * fraction);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [ref, fraction]);
  return passed;
}

/* ---------------- How it works ---------------- */
const STEPS = [
  { title: "Tell us your goal", text: "Book a free consultation and share what you want to improve." },
  { title: "Get the right fit", text: "We recommend the product (or combination) that matches your needs." },
  { title: "Go live quickly", text: "Our team handles setup, onboarding and training." },
  { title: "See the impact", text: "Track results and keep improving with ongoing support." },
];

export function HowItWorks() {
  return (
    <section className="section how" id="how-it-works">
      <Lines />
      <div className="container">
        <p className="bullet">How It Works</p>
        <BlurWords className="h2 section-title" lines={[[["From First Call"]], [["to Real Results"]]]} />
        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} className="step" y={60} delay={i * 0.1}>
              <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Results ---------------- */
// Figures already used on this site (old "Why Choose Us" section and About).
const RESULTS = [
  { value: "83%", text: "demand forecast accuracy with PredictaX" },
  { value: "1,000+", text: "CVs ranked in one afternoon with GenieHire" },
  { value: "800+", text: "mock interviews completed on Pass98" },
  { value: "14+", text: "years building technology for businesses" },
];

export function Results() {
  return (
    <section className="section results">
      <Lines />
      <div className="container">
        <p className="bullet">Results</p>
        <BlurWords className="h2 section-title" lines={[[["Numbers That Speak"]]]} />
        <div className="stats">
          {RESULTS.map((r, i) => (
            <Reveal key={r.text} className="stat" y={60} delay={i * 0.1}>
              <div className="bar" aria-hidden="true">
                <img src="/dot.svg" alt="" />
              </div>
              <div>
                <strong>{r.value}</strong>
                <p>{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
export function CTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6 });
  const scale = useTransform(progress, [0, 1], [1.8, 1]);
  const y = useTransform(progress, [0, 1], [-100, 0]);
  const cardY = useTransform(progress, [0, 1], [426, 0]);

  return (
    <section className="section cta-section">
      <Lines />
      <div className="container">
        <div className="cta-box" ref={ref}>
          <motion.div className="cta-media" style={{ scale, y, transformPerspective: 1200 }}>
            <video src="/media/cta.mp4" autoPlay muted loop playsInline preload="metadata" />
            <motion.div className="cta-card" style={{ y: cardY, transformPerspective: 1200 }}>
              <h2 className="h2">{"Your Next\nBig Decision\nStarts With AI"}</h2>
              <p>Book A Demo And Discover How Our AI Helps You Decide Faster And Smarter.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
const TESTIMONIALS = [
  {
    name: "Lucas Dubois",
    role: "Automotive Enthusiast",
    avatar: "/media/avatar-lucas.png",
    quote: "“I Purchased My Dream Car Here And The Entire Process Was Seamless. From Consultation To Delivery, Every Step Felt Premium.”",
    from: { opacity: 0, rotateX: 35, rotateY: -45, rotateZ: -12, scale: 0.9, x: 121, y: 77 },
  },
  {
    name: "Matteo Rossi",
    role: "Business Owner",
    avatar: "/media/avatar-matteo.jpg",
    quote: "\"From Browsing The Inventory To Final Delivery, The Process Was Seamless. Their Team Truly Understands Luxury Vehicles And Customer Service.\"",
    from: { opacity: 0, rotateX: 50, rotateY: -20, rotateZ: -15, scale: 0.5, x: 71, y: 106 },
    right: true,
  },
];

function TestimonialCard({ t, triggerRef }) {
  const active = usePassed(triggerRef, 0.9);
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 809px)").matches;
  const show = { opacity: 1, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, x: 0, y: 0 };
  return (
    <motion.div
      className={`testimonial ${t.right ? "right" : ""}`}
      initial={t.from}
      animate={isMobile || active ? show : t.from}
      transition={{ type: "spring", bounce: 0.1, duration: 1 }}
    >
      <div>
        <img className="avatar" src={t.avatar} alt={t.name} loading="lazy" />
        <p className="name">{t.name}</p>
        <p className="role">{t.role}</p>
      </div>
      <p className="quote">{t.quote}</p>
    </motion.div>
  );
}

export function Testimonials() {
  const t1 = useRef(null);
  const t2 = useRef(null);
  return (
    <section className="section testimonials">
      <Lines />
      <div className="container">
        <div className="track">
          <div className="grid-3 cards-wrap">
            <TestimonialCard t={TESTIMONIALS[0]} triggerRef={t1} />
            <TestimonialCard t={TESTIMONIALS[1]} triggerRef={t2} />
          </div>
          <div className="triggers" aria-hidden="true">
            <div ref={t1} />
            <div ref={t2} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const EMAIL = "contact@nsquareinnovators.com";

export function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!ENDPOINT) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Free Consultation Request")}&body=${encodeURIComponent(body)}`;
      setStatus("done");
      return;
    }
    try {
      setStatus("sending");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      e.target.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const label =
    status === "sending" ? "Sending…" : status === "done" ? "Thank You!" : "Request A Free Consultation";

  return (
    <section className="section contact" id="contact">
      <Lines />
      <div className="container">
        <div className="grid-3">
          <BlurWords className="h2" lines={[[["Ready"]], [["for Your"]], [["Next Drive?"]]]} />
          <form onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input id="name" name="name" type="text" placeholder="Enter your full name" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" placeholder="Enter your email address" required />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone Number</label>
              <input id="phone" name="phone" type="tel" placeholder="Enter your phone number" />
            </div>
            <button className="roll-btn solid" type="submit" disabled={status === "sending"}>
              <RollLabel>{label}</RollLabel>
            </button>
            {status === "error" && (
              <p className="form-status">Something went wrong. Please email us at {EMAIL}.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
// Careers, Privacy Policy and Terms of Use pages don't exist yet: point these at the real pages when ready.
const FOOTER_LINKS = {
  products: [
    { label: "PredictaX", href: "/predictaX" },
    { label: "GenieHire", href: "https://geniehire.ai/" },
    { label: "Pass98", href: "https://www.pass98.com/" },
  ],
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Careers", href: `mailto:${EMAIL}?subject=${encodeURIComponent("Careers")}` },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
  ],
};

function FooterLink({ l }) {
  const external = l.href.startsWith("http");
  return (
    <a href={l.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {l.label}
    </a>
  );
}

export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <BlurWords as="h2" className="wordmark" lines={[[["INNOVATORS"]]]} />
          <div className="divider" />
          <Reveal className="info" y={80}>
            <div className="col brand">
              <h5>NSquare Innovators</h5>
              <p>Smarter decisions, powered by AI.</p>
            </div>
            <div className="col">
              <h5>Products</h5>
              {FOOTER_LINKS.products.map((l) => (
                <FooterLink key={l.label} l={l} />
              ))}
            </div>
            <div className="col">
              <h5>Company</h5>
              {FOOTER_LINKS.company.map((l) => (
                <FooterLink key={l.label} l={l} />
              ))}
            </div>
            <div className="col">
              <h5>Location</h5>
              <a
                href="https://www.google.com/maps/search/?api=1&query=World+Trade+Center+Kharadi+Pune"
                target="_blank"
                rel="noopener noreferrer"
              >
                511, World Trade Center,
                <br />
                Kharadi, Pune, India
              </a>
            </div>
            <div className="col">
              <h5>Sales</h5>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </Reveal>
          <Reveal className="copyright" y={40}>
            <span>© {new Date().getFullYear()} NSquare Innovators | All Rights Reserved</span>
            <span className="legal">
              {FOOTER_LINKS.legal.map((l) => (
                <FooterLink key={l.label} l={l} />
              ))}
            </span>
          </Reveal>
        </div>
      </footer>
    </>
  );
}
