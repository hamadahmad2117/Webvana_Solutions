import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, ArrowUp, Mail, Menu, Phone, X } from "lucide-react";
import "./styles.css";

type Route = "home" | "services" | "projects" | "contracts" | "contact";

const projects = [
  {
    name: "Aalia Restaurant Sydney",
    kind: "Restaurant Website",
    text: "A polished restaurant website designed for menu discovery, local visibility and customer bookings.",
    href: "https://aalia-returant-sydney.lovable.app",
  },
  {
    name: "Epicure Feast Hub",
    kind: "Food & Dining",
    text: "A modern dining experience showcasing dishes, restaurant services and an engaging online menu.",
    href: "https://epicure-feast-hub.lovable.app",
  },
  {
    name: "Webvana Solutions Showcase",
    kind: "Business Showcase",
    text: "A showcase website presenting Webvana Solutions, its brand story and the range of digital services.",
    href: "https://webvanasolutions-showcase.lovable.app",
  },
  {
    name: "Pharmacy Website",
    kind: "Frontend",
    text: "A responsive pharmacy website built with HTML, CSS and JavaScript.",
    href: "https://hamadahmad2117.github.io/Pharmacy_Website",
  },
  {
    name: "AI Agents & Automation",
    kind: "AI",
    text: "Automations and AI agent projects that handle routine tasks and save teams time.",
    href: "https://drive.google.com/drive/u/0/folders/1RQmX_0tEIA3Q5jANiyIfWYSlVGbHiXyr",
  },
  {
    name: "WEB SOL",
    kind: "Logo Design",
    text: "Premium monogram logo and brand identity for a web, app and AI automation business.",
    image: "./img/logos/d245854e-c561-4512-aca1-70446407f258.webp",
  },
  {
    name: "EZOC Logistics",
    kind: "Logo Design",
    text: "Bold transport and logistics logo design built around delivery, speed and a memorable identity.",
    image: "./img/logos/IMG-20241104-WA0018_1.jpg",
  },
  {
    name: "Sport News",
    kind: "Logo Design",
    text: "Dynamic sports media logo with energetic shapes and a strong football-focused identity.",
    image: "./img/logos/IMG-20241104-WA0032_1.jpg",
  },
  {
    name: "Endra Publishing",
    kind: "Brand Identity",
    text: "Elegant publishing brand mark combining refined typography with a luxury monogram.",
    image: "./img/logos/IMG-20241104-WA0034_1.jpg",
  },
  {
    name: "Last Born",
    kind: "Logo Design",
    text: "Custom premium logo design using layered typography and warm metallic colors.",
    image: "./img/logos/IMG-20241106-WA0001_1.jpg",
  },
  {
    name: "Parkerlee Creactions",
    kind: "Brand Identity",
    text: "Modern geometric brand identity for Parkerlee, designed for use across professional media.",
    image: "./img/logos/IMG-20241106-WA0036_1.jpg",
  },
  {
    name: "Shaine Awan Hotel",
    kind: "Logo & Hospitality",
    text: "Luxury hotel logo combining mountain scenery, premium colors and hospitality imagery.",
    image: "./img/logos/IMG-20241111-WA0015_1.jpg",
  },
  {
    name: "Petrol Pump",
    kind: "Logo Design",
    text: "Striking automotive brand logo built around a bold icon and clear 3D lettering.",
    image: "./img/logos/IMG-20241111-WA0019_1.jpg",
  },
  {
    name: "CR Grey",
    kind: "Personal Brand",
    text: "Minimal dimensional personal brand logo with strong initials and a clean grey finish.",
    image: "./img/logos/IMG-20241113-WA0003_1.jpg",
  },
];

const skills = [
  ["Full Stack Web Developer", "Responsive websites and complete web applications, from interface to server and deployment."],
  ["AI Agents & Automation", "Agents and workflows that take repetitive work off a team's plate."],
  ["Graphic Designing", "Clean visuals, posters and brand graphics that match the product."],
  ["NFTs", "Digital collectible design and launch-ready artwork."],
  ["MS Office", "Reports, sheets and presentations that are easy to read."],
];

const values = [
  ["Integrity", "Acting with honesty and sticking to moral principles, even when it is hard."],
  ["Respect", "Valuing other people's perspectives, boundaries and dignity."],
  ["Responsibility", "Taking accountability for my actions and commitments."],
  ["Compassion", "Showing empathy and care for other people's well-being."],
  ["Growth", "Prioritizing personal development and learning."],
  ["Freedom", "Valuing autonomy and the ability to make my own choices."],
  ["Loyalty", "Being reliable and committed to relationships and causes."],
  ["Courage", "Facing fears and challenges to do what is right."],
  ["Gratitude", "Appreciating what I have and expressing thanks."],
];

const services = [
  ["Custom Website", "Modern, responsive and conversion-focused websites, with a live website delivered in 3 days."],
  ["Logo & Brand Design", "Professional logos and complete visual branding for a consistent online identity."],
  ["Google Ads", "Search campaigns managed with an included launch budget and clear performance reporting."],
  ["SEO", "Technical and on-page search improvements designed to improve Google visibility."],
  ["Social Media", "Regular branded posts and ongoing social media support."],
  ["Reports & Support", "Monthly performance reports with 24/7 support for your digital business."],
  ["Domain & Hosting", "A free domain and hosting package for the first year."],
];

const pricing = [
  ["Website Development", "£300", "$360", "Responsive business website designed and built for your brand."],
  ["AI Automation", "£500", "$600", "Workflow and AI automation systems that reduce repetitive work."],
  ["Graphics Designing", "£100", "$200", "Professional visual assets, brand graphics and marketing designs."],
  ["NFTs", "£200", "$250", "Digital collectible artwork and launch-ready visual packages."],
];

const plans = [
  { name: "Basic", price: "£149", usd: "$192", monthly: true, items: ["Essential website support", "Monthly maintenance", "Email support"], popular: false },
  { name: "Most Popular", price: "£149", usd: "$192", monthly: true, items: ["Complete digital management", "Custom website", "Google Ads, SEO and social media", "Monthly reports and 24/7 support"], popular: true },
  { name: "Premium", price: "£999", usd: "$1,290", monthly: false, items: ["Full setup package", "Branding and hosting", "Long-term growth support", "All-inclusive digital management"], popular: false },
];

function getRoute(): Route {
  const hash = window.location.hash.replace("#/", "");
  if (["services", "projects", "contracts", "contact"].includes(hash)) return hash as Route;
  return "home";
}

function Header({ route }: { route: Route }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ["Home", "#/home"],
    ["About", "#/home"],
    ["Services", "#/services"],
    ["Projects", "#/projects"],
    ["Contracts", "#/contracts"],
    ["Contact", "#/contact"],
  ];

  return (
    <header className={scrolled || menuOpen ? "header scrolled" : "header"}>
      <a className="brand" href="#/home" aria-label="Hammad Ahmad home">Hammad Ahmad</a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(([label, href]) => (
          <a
            key={label}
            className={href === `#/${route}` ? "active" : ""}
            href={href}
            onClick={() => {
              if (label === "About") {
                window.setTimeout(() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }), 50);
              }
            }}
          >{label}</a>
        ))}
        <a className="hire" href="#/contact">Hire me</a>
      </nav>
      <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {nav.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => {
                closeMenu();
                if (label === "About") {
                  window.setTimeout(() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }), 50);
                }
              }}
            >{label}</a>
          ))}
          <a href="#/contact" onClick={closeMenu}>Hire me</a>
        </nav>
      )}
    </header>
  );
}

function Home() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="kicker">PORTFOLIO · 2026</p>
            <h1>Hi, I'm Hammad.<br /><span>I build fast<br />websites and smart<br />automations.</span></h1>
            <p className="hero-text">Full stack web developer working with HTML, CSS, JavaScript and React.js, and building AI agents that save teams hours.</p>
            <div className="hero-actions">
              <a className="button primary" href="#/projects">View my work <ArrowRight size={17} /></a>
              <a className="button secondary" href="#/contact">Get in touch</a>
            </div>
          </div>
          <div className="portrait-wrap"><img src="./img/hammad.jpg" alt="Hammad Ahmad" /></div>
        </div>
      </section>

      <div className="ticker" aria-label="Skills">
        <div className="ticker-track">
          {[...Array(2)].flatMap((_, group) =>
            skills.map(([name]) => (
              <span key={`${group}-${name}`}>{name}<b>✦</b></span>
            ))
          )}
        </div>
      </div>

      <section className="section about" id="about">
        <img className="about-image" src="./img/hammad.jpg" alt="Portrait of Hammad Ahmad" />
        <div className="about-copy">
          <p className="kicker">01 / ABOUT</p>
          <h2>Career objective</h2>
          <p>I am dedicated to forging a long-term career by embracing challenging roles within a dynamic organization. I seek opportunities to apply my discretion, foster self-development and use my skills in HTML, CSS, JavaScript and React.js.</p>
          <h3>Hobbies</h3>
          <ul><li>Doing something new and challenging</li><li>Reading books and traveling</li></ul>
        </div>
      </section>

      <section className="home-education" id="education">
        <div className="education-page">
          <p className="kicker">03 / EDUCATION</p>
          <h2>Academic background</h2>
          <div className="education-grid">
            <article>
              <p className="period">Present · 3.5 years</p>
              <h3>Bachelor in Information Technology</h3>
              <p>Mirr Chakkar Khan Rind University of Technology</p>
            </article>
            <article>
              <p className="period">2017</p>
              <h3>Secondary School Certificate · Computer (ICS)</h3>
              <p>Quaid-e-Azam College · Dera Ghazi Khan Board · 3.43 / 5.00</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section projects" id="projects">
        <p className="kicker">04 / PROJECTS</p>
        <h2>Selected work</h2>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => (
            <article key={project.name}>
              <p className="kind">{project.kind}</p><h3>{project.name}</h3><p>{project.text}</p>
              <a href={project.href} target="_blank" rel="noreferrer">View website <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
        <a className="button secondary all-projects" href="#/projects">See all projects <ArrowRight size={16} /></a>
      </section>

      <section className="section values-section">
        <div className="section-inner">
          <p className="kicker">06 / VALUES</p>
          <h2>What guides my work</h2>
          <div className="values-grid">
            {values.map(([name, text]) => <article key={name}><h3>{name}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <p className="kicker">DIGITAL SERVICES</p>
        <h1>Websites and growth<br /><span>built for your business.</span></h1>
        <p>Custom websites, branding, search, advertising and ongoing support in one simple package.</p>
      </section>
      <section className="merged-skills">
        <div className="page-section-heading">
          <p className="kicker">02 / SKILLS</p>
          <h2>Skills</h2>
          <p>Tools and experience used to design, build and automate digital products.</p>
        </div>
        <div className="services-grid skill-page-grid">
          {skills.map(([name, text]) => <article key={name}><h2>{name}</h2><p>{text}</p></article>)}
        </div>
      </section>
      <section className="services-offers">
        <div className="page-section-heading">
          <p className="kicker">DIGITAL SERVICES</p>
          <h2>Services</h2>
        </div>
      <section className="services-grid">
        {services.map(([name, text]) => <article key={name}><h2>{name}</h2><p>{text}</p></article>)}
      </section>
      </section>
      <section className="individual-pricing">
        <div className="page-section-heading">
          <p className="kicker">SERVICE PRICES</p>
          <h2>Choose a standalone service</h2>
        </div>
        <div className="pricing-grid">
          {pricing.map(([name, gbp, usd, text]) => (
            <article key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
              <div className="service-price"><strong>{gbp}</strong><span>{usd}</span></div>
              <a className="button secondary" href="#/contact">Request service <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
      </section>
      <section className="tier-section">
        <div className="page-section-heading">
          <p className="kicker">PACKAGES</p>
          <h2>Digital management plans</h2>
        </div>
        <div className="tier-grid">
          {plans.map((plan) => (
            <article className={plan.popular ? "popular-plan" : ""} key={plan.name}>
              {plan.popular && <span className="popular-label">Most Popular</span>}
              <h3>{plan.name}</h3>
              <div className="plan-price"><strong>{plan.price}</strong><strong>{plan.usd}</strong><span>{plan.monthly ? "/ month" : "setup package"}</span></div>
              <ul>{plan.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <a className="button primary" href="#/contact">Choose plan <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
      </section>
      <section className="package-section">
        <div className="package-feature">
          <p className="kicker">ALL-INCLUSIVE PACKAGE</p>
          <h2>I'll Run Your Entire Digital Business!</h2>
          <p className="package-lead">Complete digital transformation and everything you need to grow online.</p>
          <ul>
            <li>Custom website — live in 3 days</li>
            <li>Professional logo design and complete branding</li>
            <li>Google Ads with £100 budget included</li>
            <li>SEO support for stronger Google visibility</li>
            <li>Social media posts every month</li>
            <li>Monthly reports and 24/7 support</li>
            <li>Free domain and hosting for 1 year</li>
            <li>Target: 2,000+ extra customers per month</li>
          </ul>
        </div>
        <aside className="package-price">
          <p>Monthly management</p>
          <strong>£149</strong><span>/ month</span>
          <strong>$192</strong><span>/ month</span>
          <div className="offer"><span>One-time setup</span><b>£999 / $1,290</b><small>Save £850</small></div>
          <a className="button primary" href="#/contact">Get a proposal <ArrowRight size={17} /></a>
        </aside>
      </section>
    </main>
  );
}

function ProjectsPage() {
  const websiteAndAiProjects = projects.filter((project) => !project.image);
  const graphicsProjects = projects.filter((project) => project.image);

  return (
    <main className="page-main">
      <section className="page-hero">
        <p className="kicker">PORTFOLIO</p>
        <h1>Projects built for<br /><span>real businesses.</span></h1>
        <p>Explore selected websites and automation work across restaurants, digital services and local businesses.</p>
      </section>
      <section className="project-category">
        <div className="page-section-heading">
          <p className="kicker">01 / DEVELOPMENT</p>
          <h2>Websites &amp; AI Projects</h2>
        </div>
        <div className="full-project-grid">
          {websiteAndAiProjects.map((project) => (
            <article key={project.name}>
              <p className="kind">{project.kind}</p>
              <h2>{project.name}</h2>
              <p>{project.text}</p>
              {project.href && <a href={project.href} target="_blank" rel="noreferrer">Visit project <ArrowRight size={16} /></a>}
            </article>
          ))}
        </div>
      </section>
      <section className="project-category graphics-folder">
        <div className="page-section-heading">
          <p className="kicker">02 / GRAPHIC DESIGN</p>
          <h2>Graphics Designing</h2>
          <p className="folder-description">Logo, branding and identity designs created for clients.</p>
        </div>
        <div className="graphics-project-grid">
          {graphicsProjects.map((project) => (
          <article key={project.name}>
            <p className="kind">{project.kind}</p>
            <img className="project-image" src={project.image} alt={`${project.name} logo project`} />
            <h2>{project.name}</h2>
            <p>{project.text}</p>
          </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function ContractsPage() {
  return (
    <main className="page-main contract-page">
      <section className="page-hero">
        <p className="kicker">CONTRACTS & PAYMENT</p>
        <h1>Clear terms for<br /><span>every project.</span></h1>
        <p>Review the service scope, pricing, guarantee and long-term agreement options before starting.</p>
      </section>
      <section className="contract-layout">
        <article className="contract-document">
          <div className="contract-title">
            <div><p className="kicker">Hammad Ahmad</p><h2>Digital Business Services Agreement</h2></div>
            <button className="button secondary" type="button" onClick={() => window.print()}>Print / Save PDF</button>
          </div>
          <div className="contract-section">
            <h3>1. Service scope</h3>
            <p>The service includes the agreed website, branding, automation, advertising, SEO or social media work described in the selected proposal.</p>
          </div>
          <div className="contract-section">
            <h3>2. B2B package</h3>
            <p>All-inclusive digital management is £149 / $192 per month and may include a custom website, logo and branding, Google Ads, SEO, social media management, monthly reports and 24/7 support.</p>
          </div>
          <div className="contract-section">
            <h3>3. Pricing and payment</h3>
            <p>Website development starts at £300 / $360, AI automation at £500 / $600, graphics design at £100 / $200 and NFTs at £200 / $250. Final scope and payment milestones are confirmed before work begins.</p>
          </div>
          <div className="contract-section">
            <h3>4. Guarantee</h3>
            <p>Eligible B2B packages include a money-back guarantee under the terms agreed in the signed proposal. Results and delivery timelines depend on approved scope and timely client information.</p>
          </div>
          <div className="contract-section">
            <h3>5. Contract options</h3>
            <p>Monthly or long-term agreements are available. Renewal, cancellation and deliverable details are set out in the signed contract.</p>
          </div>
        </article>
        <aside className="contract-summary">
          <h3>Contract summary</h3>
          <p><span>Package</span><strong>£149 / $192 monthly</strong></p>
          <p><span>Setup</span><strong>£999 / $1,290</strong></p>
          <p><span>Terms</span><strong>Monthly or long-term</strong></p>
          <p><span>Guarantee</span><strong>Money-back options</strong></p>
          <a className="button primary" href="#/contact">Request a contract <ArrowRight size={16} /></a>
        </aside>
      </section>
    </main>
  );
}

function Contact() {
  const openGmail = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const service = String(form.get("service") || "");
    const message = String(form.get("message") || "");
    const subject = `Website enquiry from ${name} — ${service}`;
    const body = `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=hamadahmad2117@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="page-main contact-page">
      <section className="page-hero">
        <p className="kicker">CONTACT</p>
        <h1>Let's build something<br /><span>great together.</span></h1>
        <p>Share your idea, choose a service and tell me what you need.</p>
      </section>
      <section className="contact-layout">
        <form className="contact-form" onSubmit={openGmail}>
          <label>Name<input name="name" required placeholder="Your name" /></label>
          <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
          <label>Service
            <select name="service" defaultValue="Custom Website">
              {services.map(([name]) => <option key={name}>{name}</option>)}
              <option>All-Inclusive Digital Business Package</option>
            </select>
          </label>
          <label>Project details<textarea name="message" required rows={6} placeholder="Tell me about your project..." /></label>
          <button className="button primary" type="submit">Send enquiry <ArrowRight size={17} /></button>
        </form>
        <aside className="contact-details">
          <a href="mailto:hamadahmad2117@gmail.com"><Mail size={20} /><span>Email</span><strong>hamadahmad2117@gmail.com</strong></a>
          <a href="tel:+923191461612"><Phone size={20} /><span>Phone</span><strong>+92 319 1461612</strong></a>
        </aside>
      </section>
    </main>
  );
}

function App() {
  const [route, setRoute] = useState<Route>(getRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    if (!window.location.hash) window.history.replaceState(null, "", "#/home");
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <div className="app">
      <Header route={route} />
      {route === "home" && <Home />}
      {route === "services" && <ServicesPage />}
      {route === "projects" && <ProjectsPage />}
      {route === "contracts" && <ContractsPage />}
      {route === "contact" && <Contact />}
      <footer>
        <div className="footer-main">
          <div><h2>Hammad Ahmad</h2><p>Full stack web developer and AI automation builder.</p></div>
          <div className="footer-links">
            <a href="#/services">Services</a>
            <a href="#/projects">Projects</a>
            <a href="#/contracts">Contracts</a>
            <a href="mailto:hamadahmad2117@gmail.com">Email me</a>
          </div>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={15} /> Back to top</button>
        </div>
        <p className="copyright">© 2026 Hammad Ahmad. All rights reserved.</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);
