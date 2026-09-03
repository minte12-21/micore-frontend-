import React, { useState, useEffect } from "react";
import {
  Monitor,
  PenTool,
  Share2,
  Cpu,
  Send,
  Phone,
  Instagram,
  Facebook,
  Menu,
  X,
  Rocket,
  Globe,
  Palette,
  Megaphone,
  CheckCircle,
  ExternalLink,
} from "lucide-react";
import ContactForm from "../components/ContactForm";
import founderImage from "../assets/founder.jpg";
import ima from "../assets/ima.png";

export default function HomePage() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setNavScrolled(true);
      } else {
        setNavScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const services = [
    {
      icon: <Monitor size={28} />,
      title: "Modern Websites",
      desc: "Fast, responsive & user-friendly websites that represent your business perfectly.",
      badges: ["React", "Node.js", "Database"],
    },
    {
      icon: <PenTool size={28} />,
      title: "Branding",
      desc: "Unique brand identity that helps you stand out, connect with your audience, and build trust.",
      badges: ["Logos", "Brand Books", "Visual Design", "Identity"],
    },
    {
      icon: <Share2 size={28} />,
      title: "Social Media",
      desc: "We manage your social media to grow your audience, boost reach, and increase engagement.",
      badges: ["Instagram Ads", "Facebook Ads", "Content Creation", "Growth"],
    },
    {
      icon: <Cpu size={28} />,
      title: "Innovative Tech",
      desc: "Smart digital solutions and modern technology to take your business operations to the next level.",
      badges: ["Cloud", "Automation", "API Integrations", "AI Tools"],
    },
  ];

  const portfolio = [
    {
      tag: 'Web Development',
      title: 'coffee land hotel website with digital menu',
      desc: 'A blazing-fast shopping experience featuring headless architecture and smooth glass-like interactions.',
      icon: <Globe size={24} />
    },
    // {
    //   tag: 'Branding & Identity',
    //   title: 'Aero Dynamic Solutions',
    //   desc: 'Complete rebranding package with style guidelines, custom patterns, and clean modern logos.',
    //   icon: <Palette size={24} />
    // },
    // {
    //   tag: 'Social Media Marketing',
    //   title: 'Apex Fit Campaign',
    //   desc: 'Designed target-specific ad campaigns for Facebook & Instagram, boosting conversion rates by 180%.',
    //   icon: <Megaphone size={24} />
    // }
  ];

  return (
    <div>
      {/* Navigation */}
      <nav className={`navbar ${navScrolled ? "scrolled" : ""}`}>
        <div className="container">
          <a href="#home" className="logo" onClick={closeMobileMenu}>
            <a href="#home" className="logo" onClick={closeMobileMenu}>
              <img
                src={ima}
                alt="Micore Solutions logo"
                className="logo-icon"
              />
              <div className="logo-text">
                Micore
                <span>SOLUTIONS</span>
              </div>
            </a>
          </a>

          <ul className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
            <li className="nav-item">
              <a href="#home" onClick={closeMobileMenu}>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a href="#about" onClick={closeMobileMenu}>
                About
              </a>
            </li>
            <li className="nav-item">
              <a href="#services" onClick={closeMobileMenu}>
                Services
              </a>
            </li>
            {/* <li className="nav-item"><a href="#portfolio" onClick={closeMobileMenu}>Portfolio</a></li> */}
            <li className="nav-item">
              <a href="#contact" onClick={closeMobileMenu}>
                Contact
              </a>
            </li>
          </ul>

          <button
            className="nav-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="hero-section"
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-tagline">
              <Rocket size={16} /> INNOVATE • CREATE • GROW
            </div>
            <h1 className="hero-title">
              We Build <br />
              <span className="text-gradient text-glow">Digital Success</span>
            </h1>
            <p className="hero-desc">
              Smart solutions designed to accelerate your growth. We craft
              premium websites, build unique brands, and run high-converting ad
              campaigns.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">
                Get Started
              </a>
              <a href="#services" className="btn btn-secondary">
                Our Services
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow-orb"></div>
            <div className="device-mockup">
              <div className="device-frame">
                <div className="device-screen">
                  <div className="screen-header">
                    {/* <span>micore_solutions.web</span> */}
                    <span>100% SECURE</span>
                  </div>
                  <div className="screen-body">
                    <h3>Smart digital tools tailored for growth</h3>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      We enable companies to stand out in the crowded digital
                      market through our premium tech integrations and tailored
                      modern designs.
                    </p>
                    <div className="screen-grid">
                      <div className="screen-item">
                        <Monitor
                          size={16}
                          style={{
                            margin: "0 auto 0.25rem auto",
                            display: "block",
                          }}
                        />
                        Web dev
                      </div>
                      <div className="screen-item">
                        <PenTool
                          size={16}
                          style={{
                            margin: "0 auto 0.25rem auto",
                            display: "block",
                          }}
                        />
                        Branding
                      </div>
                      <div className="screen-item">
                        <Share2
                          size={16}
                          style={{
                            margin: "0 auto 0.25rem auto",
                            display: "block",
                          }}
                        />
                        Social
                      </div>
                      <div className="screen-item">
                        <Cpu
                          size={16}
                          style={{
                            margin: "0 auto 0.25rem auto",
                            display: "block",
                          }}
                        />
                        Tech
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="section"
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="container">
          <div className="section-header">
            <span className="section-tagline">Core Competencies</span>
            <h2 className="section-title">What We Do Best</h2>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="card-glow">
                <div className="card-icon-container">{service.icon}</div>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.desc}</p>
                <div className="card-badge-container">
                  {service.badges.map((badge, idx) => (
                    <span key={idx} className="card-badge">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Founder Section */}
      <section
        id="about"
        className="section"
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="container about-grid">
          <div className="about-visual">
            <div className="image-frame">
              <div className="frame-glow"></div>
              <img
                src={founderImage}
                alt="Founder of Micore Solutions"
                className="founder-image"
              />
            </div>
          </div>

          <div className="about-content">
            <span className="section-tagline">Leadership & Vision</span>
            <h2 className="section-title" style={{ marginBottom: "2rem" }}>
              Meet the Founder
            </h2>
            <p className="about-text">
              Welcome to Micore Solutions. My name is Mintesinot Mesfin — a
              Computer Science student at Jimma University and a full-stack web
              developer. As founder, I personally handle every step of the process—from web development and video editing to strategy and client communications. I
              started this company with one goal — to bridge the gap between
              creative vision and technical execution, so businesses of every
              size can have a premium digital presence that actually commands
              attention.
            </p>
            <p className="about-text">
              Our small, dedicated team works directly with founders and
              marketing teams to implement high-speed websites, unique branding
              guidelines, and high-impact social media management. We are not
              just a service provider—we are your partners in growth.
            </p>

            <div className="founder-card">
              <img
                src={founderImage}
                alt="Founder avatar"
                className="founder-mini-avatar"
              />
              <div className="founder-title">
                <h4>Founder & Principal Architect</h4>
                <p>MICORE SOLUTIONS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promotion / CTA Banner */}
      <section className="promo-section">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-content">
              <Rocket size={40} className="promo-icon" />
              <h2 className="promo-title">
                Let's Grow Your Business Together!
              </h2>
              <p className="promo-text">
                We're here to turn your ideas into powerful digital solutions.
                From custom branding styles to performance-optimized Facebook &
                Instagram ad funnels, we've got you covered.
              </p>
            </div>
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ flexShrink: 0 }}
            >
              Work With Us <Send size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section
        id="portfolio"
        className="section"
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="container">
          {/* <div className="section-header">
            <span className="section-tagline">Selected Work</span>
            <h2 className="section-title">Case Studies</h2>
          </div> */}

          <div className="portfolio-grid">
            {portfolio.map((item, index) => (
              <div key={index} className="portfolio-item">
                <div className="portfolio-visual-container">
                  <div className="portfolio-visual-content">{item.icon}</div>
                </div>
                <div className="portfolio-info">
                  <span className="portfolio-tag">{item.tag}</span>
                  <h3 className="portfolio-title">{item.title}</h3>
                  <p className="portfolio-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="section"
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="section-tagline">Get In Touch</span>
            <h2 className="contact-info-title">Let's Build Something Great</h2>
            <p className="contact-info-desc">
              Have a project in mind or want to know more about our services?
              Send us a message and our team will get back to you within 24
              hours.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="detail-icon">
                  <Phone size={20} />
                </div>
                <div className="detail-content">
                  <h4>Phone Numbers</h4>
                  <p>
                    <a href="tel:+251976278922">+251 976 278 922</a>
                  </p>
                  <p>
                    <a href="tel:+251988494571">+251 988 494 571</a>
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon">
                  <Send size={20} />
                </div>
                <div className="detail-content">
                  <h4>Telegram</h4>
                  <p>
                    <a
                      href="https://t.me/micore_solutions"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @micore_solutions
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon">
                  <Instagram size={20} />
                </div>
                <div className="detail-content">
                  <h4>Instagram</h4>
                  <p>
                    <a
                      href="https://instagram.com/micore_solutions"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @micore_solutions
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#home" className="logo" onClick={closeMobileMenu}>
              <img
                src={ima}
                alt="Micore Solutions logo"
                className="logo-icon"
              />
              <div className="logo-text">
                Micore
                <span>SOLUTIONS</span>
              </div>
            </a>
            <p>
              Dedicated digital solutions company focused on turning high-level
              concepts into robust business products.
            </p>
          </div>

          <div>
            <h4 className="footer-nav-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              {/* <li><a href="#portfolio">Portfolio</a></li> */}
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-socials">
            <h4 className="footer-nav-title">Connect With Us</h4>
            <div className="social-grid-links">
              <a
                href="https://t.me/micore_solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-item"
              >
                <Send size={16} /> Telegram
              </a>
              <a
                href="https://instagram.com/micore_solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-item"
              >
                <Instagram size={16} /> Instagram
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100088805411105"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-item"
              >
                <Facebook size={16} /> Facebook
              </a>
              <a
                href="https://tiktok.com/@micore_solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-item"
              >
                <svg
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  style={{ verticalAlign: "middle" }}
                >
                  <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z" />
                </svg>{" "}
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Micore Solutions. All rights
            reserved.
          </p>
          <div className="footer-legal">
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
