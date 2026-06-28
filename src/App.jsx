import React, { useState, useEffect } from 'react';
import {
  Coffee,
  ArrowRight,
  Menu,
  X,
  Leaf,
  Heart,
  Users,
  MapPin,
  Send,
  ArrowUp,
  Facebook,
  Instagram,
  MessageCircle,
  User,
  Mail,
  Phone,
  Edit,
  MessageSquare,
  Clock,
  Gift,
  Briefcase,
  Calendar,
  Lock,
  Utensils
} from 'lucide-react';
import './App.css';

// Reusable custom capsule logo icon exactly matching the original design
const LogoIcon = () => (
  <div className="logo-badge-custom">
    <svg width="36" height="64" viewBox="0 0 36 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="capsule-clip">
          <rect x="1" y="1" width="34" height="62" rx="17" />
        </clipPath>
      </defs>

      {/* Capsule with clip path */}
      <g clipPath="url(#capsule-clip)">
        {/* Top green background */}
        <rect x="0" y="0" width="36" height="64" fill="#2b3e34" />

        {/* Bottom cream diagonal section */}
        <polygon points="0,38 36,24 36,64 0,64" fill="#f4f1ea" />
      </g>

      {/* Capsule border (cream/white as in logo image) */}
      <rect x="1" y="1" width="34" height="62" rx="17" stroke="#f4f1ea" strokeWidth="1.5" />

      {/* Divider line (diagonal, cream/white) */}
      <line x1="1" y1="38" x2="35" y2="24" stroke="#f4f1ea" strokeWidth="1.5" />

      {/* Top half: Milkshake glass with straw (cream outline, scaled up) */}
      <line x1="17.5" y1="13" x2="21" y2="6" stroke="#f4f1ea" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M11 16 C11 10, 25 10, 25 16" stroke="#f4f1ea" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <line x1="10.5" y1="16" x2="25.5" y2="16" stroke="#f4f1ea" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 16 L14 25 C14.2 26.2, 21.8 26.2, 22 25 L24 16" stroke="#f4f1ea" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Bottom half: Coffee cup with saucer (dark green outline, scaled up) */}
      <path d="M12.5 40 H23.5 L22.5 46 C22 49, 14 49, 13.5 46 Z" stroke="#2b3e34" strokeWidth="1.5" fill="none" />
      <path d="M23.5 41.5 C26.5 41.5, 26.5 45.5, 23.5 45.5" stroke="#2b3e34" strokeWidth="1.2" fill="none" />
      <line x1="9" y1="49" x2="27" y2="49" stroke="#2b3e34" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 36 C16.5 34.5, 15.5 33.5, 16 32" stroke="#2b3e34" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path d="M20 36 C20.5 34.5, 19.5 33.5, 20 32" stroke="#2b3e34" strokeWidth="1" strokeLinecap="round" fill="none" />
    </svg>
  </div>
);

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeCategory, setActiveCategory] = useState('drinks');

  // Contact page form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setContactSubject('');
    setContactMessage('');
    setTimeout(() => setContactSubmitted(false), 5000);
  };

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      // Sticky header logic
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }

      // Show scroll-to-top button
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Highlight active section on scroll (only if on home page)
      if (currentPage === 'home') {
        const sections = ['home', 'menu', 'about-us', 'gallery', 'contact'];
        const scrollPosition = window.scrollY + 200;

        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveLink(section);
              break;
            }
          }
        }
      } else if (currentPage === 'about-us') {
        setActiveLink('about-us');
      } else {
        setActiveLink('contact');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleNavClick = (sectionId) => {
    setIsMenuOpen(false);

    if (sectionId === 'contact') {
      setCurrentPage('contact');
      setActiveLink('contact');
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    if (sectionId === 'about-us') {
      setCurrentPage('about-us');
      setActiveLink('about-us');
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    if (currentPage !== 'home') {
      setCurrentPage('home');
      setActiveLink(sectionId);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const headerOffset = 90; // Height offset for fixed navbar
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      setActiveLink(sectionId);
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 90; // Height offset for fixed navbar
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Navigation Header */}
      <header className={`navbar-container ${isSticky ? 'sticky' : ''}`}>
        <nav className="navbar">
          <a href="#home" className="logo-link" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
            <LogoIcon />
            <div className="logo-text-wrapper">
              <span className="logo-title">Hangout Cafe</span>
              <span className="logo-tag">Enjoy The Vibe...</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="nav-links">
            <a
              href="#home"
              className={`nav-link ${activeLink === 'home' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
            >
              Home
            </a>
            <a
              href="#menu"
              className={`nav-link ${activeLink === 'menu' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('menu'); }}
            >
              Menu
            </a>
            <a
              href="#about-us"
              className={`nav-link ${activeLink === 'about-us' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('about-us'); }}
            >
              About Us
            </a>
            <a
              href="#gallery"
              className={`nav-link ${activeLink === 'gallery' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('gallery'); }}
            >
              Gallery
            </a>
            <a
              href="#contact"
              className={`nav-link ${activeLink === 'contact' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}
            >
              Contact
            </a>
          </div>



          {/* Hamburger Menu Icon */}
          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`mobile-sidebar-overlay ${isMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      <div className={`mobile-sidebar ${isMenuOpen ? 'open' : ''}`}>
        <button
          className="mobile-sidebar-close-btn"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Close menu"
        >
          <X size={24} />
        </button>
        <a
          href="#home"
          className="mobile-nav-link"
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
        >
          Home
        </a>
        <a
          href="#menu"
          className="mobile-nav-link"
          onClick={(e) => { e.preventDefault(); handleNavClick('menu'); }}
        >
          Menu
        </a>
        <a
          href="#about-us"
          className="mobile-nav-link"
          onClick={(e) => { e.preventDefault(); handleNavClick('about-us'); }}
        >
          About Us
        </a>
        <a
          href="#gallery"
          className="mobile-nav-link"
          onClick={(e) => { e.preventDefault(); handleNavClick('gallery'); }}
        >
          Gallery
        </a>
        <a
          href="#contact"
          className="mobile-nav-link"
          onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}
        >
          Contact
        </a>

      </div>

      {currentPage === 'home' ? (
        <>
          {/* Hero Section */}
          <section id="home" className="hero-section">
            <div className="hero-container">
              <div className="hero-content">
                <span className="hero-subtitle">Welcome to</span>
                <h1 className="hero-title">Hangout Cafe</h1>
                <div className="hero-title-divider"></div>
                <p className="hero-tagline">Enjoy The Vibe...</p>
                <p className="hero-description">
                  Good vibes, great taste, unforgettable moments. <br />
                  Sip, snack & relax with us.
                </p>
                <div className="hero-buttons">
                  <button className="btn-primary" onClick={() => handleNavClick('menu')}>
                    Explore Menu <Coffee size={18} />
                  </button>
                  <button className="btn-secondary" onClick={() => handleNavClick('about-us')}>
                    About Us <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
            {/* Floating Category Bar */}
            <div className="hero-category-bar">
              <button
                className={`category-tab ${activeCategory === 'drinks' ? 'active' : ''}`}
                onClick={() => { setActiveCategory('drinks'); handleNavClick('card-drinks'); }}
              >
                <svg className="tab-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><line x1="6" y1="2" x2="6" y2="4" /><line x1="10" y1="2" x2="10" y2="4" /><line x1="14" y1="2" x2="14" y2="4" /></svg>
                <span>Drinks</span>
              </button>
              <button
                className={`category-tab ${activeCategory === 'juices' ? 'active' : ''}`}
                onClick={() => { setActiveCategory('juices'); handleNavClick('card-juices'); }}
              >
                <svg className="tab-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22H9a1 1 0 0 1-1-1L6 3h12l-2 18a1 1 0 0 1-1 1Z" /><line x1="15" y1="3" x2="17" y2="1" /><line x1="8" y1="14" x2="16" y2="14" /></svg>
                <span>Juices</span>
              </button>
              <button
                className={`category-tab ${activeCategory === 'milkshakes' ? 'active' : ''}`}
                onClick={() => { setActiveCategory('milkshakes'); handleNavClick('card-milkshakes'); }}
              >
                <svg className="tab-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 22H7a1 1 0 0 1-1-1L5 7h14l-1 14a1 1 0 0 1-1 1Z" /><path d="M5 7c0-2.5 3-4 7-4s7 1.5 7 4" /><line x1="12" y1="3" x2="14" y2="0" /></svg>
                <span>Milkshakes</span>
              </button>
              <button
                className={`category-tab ${activeCategory === 'snacks' ? 'active' : ''}`}
                onClick={() => { setActiveCategory('snacks'); handleNavClick('card-snacks'); }}
              >
                <svg className="tab-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="8" width="14" height="14" rx="2" /><path d="M5 8c0-3 3-5 7-5s7 2 7 5" /><circle cx="12" cy="14" r="2" /></svg>
                <span>Snacks</span>
              </button>
            </div>
          </section>

          {/* Specialties Section */}
          <section id="menu" className="specialties-section">
            <div className="section-header">
              <span className="section-subtitle">What we serve</span>
              <h2 className="section-title">Our Specialties</h2>
              <div className="header-divider">
                <Coffee size={20} />
              </div>
            </div>

            <div className="specialties-grid">
              {/* Card 1: Drinks */}
              <div id="card-drinks" className={`specialty-card ${activeCategory === 'drinks' ? 'active-highlight' : ''}`}>
                <div className="card-img-wrapper">
                  <img src="/card_drinks.png" alt="Drinks Specialties" />
                </div>
                <div className="card-body">
                  <h3 className="card-title">Drinks</h3>
                  <p className="card-text">Refreshing drinks for every mood.</p>
                  <button className="card-action-btn" onClick={() => handleNavClick('contact')}>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Card 2: Juices */}
              <div id="card-juices" className={`specialty-card ${activeCategory === 'juices' ? 'active-highlight' : ''}`}>
                <div className="card-img-wrapper">
                  <img src="/card_juices.png" alt="Juices Specialties" />
                </div>
                <div className="card-body">
                  <h3 className="card-title">Juices</h3>
                  <p className="card-text">Pure, fresh & full of natural energy.</p>
                  <button className="card-action-btn" onClick={() => handleNavClick('contact')}>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Card 3: Milkshakes */}
              <div id="card-milkshakes" className={`specialty-card ${activeCategory === 'milkshakes' ? 'active-highlight' : ''}`}>
                <div className="card-img-wrapper">
                  <img src="/card_milkshakes.png" alt="Milkshakes Specialties" />
                </div>
                <div className="card-body">
                  <h3 className="card-title">Milkshakes</h3>
                  <p className="card-text">Rich, creamy & irresistibly delicious.</p>
                  <button className="card-action-btn" onClick={() => handleNavClick('contact')}>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Card 4: Snacks */}
              <div id="card-snacks" className={`specialty-card ${activeCategory === 'snacks' ? 'active-highlight' : ''}`}>
                <div className="card-img-wrapper">
                  <img src="/card_snacks.png" alt="Snacks Specialties" />
                </div>
                <div className="card-body">
                  <h3 className="card-title">Snacks</h3>
                  <p className="card-text">Tasty bites to fuel your cravings.</p>
                  <button className="card-action-btn" onClick={() => handleNavClick('contact')}>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Cafe Interior Banner */}
          <section id="gallery" className="banner-section">
            <div className="banner-container">
              <picture>
                <source media="(max-width: 768px)" srcSet="/fotterabovehomemobile.png" />
                <img 
                  src="/home page fotter above section banner.png" 
                  className="banner-bg-img" 
                  alt="Cozy Cafe Interior Ambient" 
                />
              </picture>
              <div className="banner-content">
                <h2 className="banner-title">
                  Good Food<br />
                  Good Mood<br />
                  Great Vibes
                </h2>
                <div className="banner-title-divider"></div>
                <p className="banner-description">
                  A perfect place to hangout,<br />
                  chill & create beautiful<br />
                  memories.
                </p>
                <button className="banner-btn" onClick={() => handleNavClick('contact')}>
                  Visit Us <MapPin size={18} />
                </button>
              </div>
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section id="about-us" className="why-choose-us-section">
            <div className="section-header">
              <h2 className="section-title">Why Choose Us</h2>
              <div className="header-divider">
                <Coffee size={20} />
              </div>
            </div>

            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon-circle">
                  <Leaf size={28} />
                </div>
                <h3 className="feature-title">Fresh & Natural</h3>
                <p className="feature-desc">We use fresh ingredients for a healthy you.</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon-circle">
                  <Coffee size={28} />
                </div>
                <h3 className="feature-title">Great Ambience</h3>
                <p className="feature-desc">A cozy vibe that makes you feel at home.</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon-circle">
                  <Heart size={28} />
                </div>
                <h3 className="feature-title">Made With Love</h3>
                <p className="feature-desc">Every item is crafted with passion & care.</p>
              </div>

              <div className="feature-item">
                <div className="feature-icon-circle">
                  <Users size={28} />
                </div>
                <h3 className="feature-title">Friendly Service</h3>
                <p className="feature-desc">We treat you like family, and serve with a smile.</p>
              </div>
            </div>
          </section>
        </>
      ) : currentPage === 'about-us' ? (
        <div className="about-page-container">
          {/* About Hero Section */}
          <section className="about-hero-section">
            <div className="about-hero-container">
              <div className="about-hero-content">
                <span className="about-hero-subtitle">ABOUT US</span>
                <h1 className="about-hero-title">More Than Just a Cafe – It’s a Vibe.</h1>
                <div className="about-hero-title-divider"></div>
                <p className="about-hero-description">
                  At Hangout Cafe, we believe in more than just serving great food and drinks. We create experiences, build connections, and offer a space where good vibes and great flavors come together.
                </p>
                <button className="about-hero-btn" onClick={() => {
                  const element = document.getElementById('our-story');
                  if (element) {
                    const headerOffset = 90;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                  }
                }}>
                  Our Story <ArrowRight size={18} />
                </button>
              </div>
              <div className="about-hero-image-wrapper">
                <div className="about-hero-wave-vertical">
                  <svg viewBox="0 0 120 1200" preserveAspectRatio="none" fill="#f5f2eb">
                    <path d="M56.44,321.39c-10.79,58-30.13,114.16-41.86,172-16.72,82.39-17.73,168.19-.39,250.45C31,823.78,72,906.67,92.83,985.66c18.48,70.05,26.09,146.53,3,214.34H0V0H120C111.25,26.9,101.7,57.05,93.15,88.43,75.3,154.06,56,226.75,56.44,321.39Z" />
                  </svg>
                </div>
                <div className="about-hero-wave-horizontal">
                  <svg viewBox="0 0 1200 120" preserveAspectRatio="none" fill="#f5f2eb">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,88.43,26.85,154.06,44.7,226.75,64,321.39,56.44Z" />
                  </svg>
                </div>
                <img src="/about_hero.png" alt="Hangout Cafe Interior" className="about-hero-img" />
              </div>
            </div>
          </section>

          {/* Our Story Section */}
          <section id="our-story" className="about-story-section">
            <div className="about-story-container">
              <div className="about-story-image-wrapper">
                <img src="/about_story.png" alt="Brewing Happiness Since Day One" className="about-story-img" />
              </div>
              <div className="about-story-content">
                <span className="about-story-subtitle">OUR STORY</span>
                <h2 className="about-story-title">Brewing Happiness Since Day One</h2>
                <p className="about-story-text">
                  Hangout Cafe was born from a simple idea – to create a place where people can relax, unwind, and enjoy honest food and drinks made with love.
                </p>
                <p className="about-story-text">
                  From our carefully selected ingredients to our cozy ambience, everything we do is focused on making your experience unforgettable.
                </p>
                <div className="about-story-footer">
                  <span className="about-story-thankyou">Thank you for being a part of our journey.</span>
                  <Heart size={20} className="about-story-heart-icon" />
                </div>
              </div>
            </div>
          </section>

          {/* Our Values Section */}
          <section className="about-values-section">
            <div className="about-values-container">
              <div className="about-values-content">
                <span className="about-values-subtitle">WHAT WE BELIEVE IN</span>
                <h2 className="about-values-title">Our Values</h2>
                
                <div className="about-values-grid">
                  <div className="value-item">
                    <div className="value-icon-circle">
                      <Leaf size={24} />
                    </div>
                    <div className="value-info">
                      <h4 className="value-item-title">Quality First</h4>
                      <p className="value-item-desc">We use the finest ingredients to ensure every bite & sip is exceptional.</p>
                    </div>
                  </div>

                  <div className="value-item">
                    <div className="value-icon-circle">
                      <Coffee size={24} />
                    </div>
                    <div className="value-info">
                      <h4 className="value-item-title">Good Vibes</h4>
                      <p className="value-item-desc">A warm atmosphere where everyone feels at home.</p>
                    </div>
                  </div>

                  <div className="value-item">
                    <div className="value-icon-circle">
                      <Heart size={24} />
                    </div>
                    <div className="value-info">
                      <h4 className="value-item-title">Made With Love</h4>
                      <p className="value-item-desc">Every drink and dish is crafted with care and passion.</p>
                    </div>
                  </div>

                  <div className="value-item">
                    <div className="value-icon-circle">
                      <Users size={24} />
                    </div>
                    <div className="value-info">
                      <h4 className="value-item-title">Community</h4>
                      <p className="value-item-desc">More than a cafe, we're a place where memories are made.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="about-values-image-wrapper">
                <img src="/about_promise.png" alt="Our Barista and Promise" className="about-values-img" />
                <div className="about-promise-card">
                  <div className="promise-icon-circle">
                    <Heart size={20} />
                  </div>
                  <div className="promise-info">
                    <h4 className="promise-title">Our Promise</h4>
                    <p className="promise-desc">We promise to keep things real, flavors authentic, and vibes high.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Bar Section */}
          <section className="about-stats-section">
            <div className="about-stats-container">
              <div className="stats-grid">
                <div className="stat-item">
                  <Coffee size={28} className="stat-icon" />
                  <div className="stat-info">
                    <h3 className="stat-number">10K+</h3>
                    <p className="stat-label">Happy Customers</p>
                  </div>
                </div>

                <div className="stat-divider-line"></div>

                <div className="stat-item">
                  <Utensils size={28} className="stat-icon" />
                  <div className="stat-info">
                    <h3 className="stat-number">50+</h3>
                    <p className="stat-label">Delicious Items</p>
                  </div>
                </div>

                <div className="stat-divider-line"></div>

                <div className="stat-item">
                  <MapPin size={28} className="stat-icon" />
                  <div className="stat-info">
                    <h3 className="stat-number">1</h3>
                    <p className="stat-label">Cozy Location</p>
                  </div>
                </div>

                <div className="stat-divider-line"></div>

                <div className="stat-item">
                  <Heart size={28} className="stat-icon" />
                  <div className="stat-info">
                    <h3 className="stat-number">100%</h3>
                    <p className="stat-label">Passion & Love</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="contact-page-container">
          {/* Contact Hero Banner Section */}
          <section className="contact-hero-banner-section">
            <div className="contact-hero-banner-container">
              <picture>
                <source media="(max-width: 768px)" srcSet="/contact_banner_mobile.jpg" />
                <img 
                  src="/contact_banner_desktop.png" 
                  alt="We'd Love to Hear From You - Contact Hangout Cafe" 
                  className="contact-hero-banner-img" 
                />
              </picture>
            </div>
          </section>

          {/* Contact Form & Information Section */}
          <section className="contact-form-info-section">
            <div className="contact-form-info-container">
              {/* Form Column */}
              <div className="contact-form-column">
                <h3 className="contact-form-title">Send Us a Message</h3>
                <div className="contact-form-divider"></div>
                
                {contactSubmitted ? (
                  <div className="contact-success-message">
                    <h4>Message Sent Successfully!</h4>
                    <p>Thank you for reaching out. We will get back to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="contact-form">
                    <div className="form-group">
                      <input 
                        type="text" 
                        placeholder="Your Name" 
                        required 
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                      />
                      <User size={18} className="field-icon" />
                    </div>

                    <div className="form-group">
                      <input 
                        type="email" 
                        placeholder="Email Address" 
                        required 
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                      />
                      <Mail size={18} className="field-icon" />
                    </div>

                    <div className="form-group">
                      <input 
                        type="tel" 
                        placeholder="Phone Number" 
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                      />
                      <Phone size={18} className="field-icon" />
                    </div>

                    <div className="form-group">
                      <input 
                        type="text" 
                        placeholder="Subject" 
                        required 
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                      />
                      <Edit size={18} className="field-icon" />
                    </div>

                    <div className="form-group text-area-group">
                      <textarea 
                        placeholder="Your Message" 
                        rows="5" 
                        required 
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                      ></textarea>
                      <MessageSquare size={18} className="field-icon" />
                    </div>

                    <button type="submit" className="contact-submit-btn">
                      Send Message <Send size={16} />
                    </button>
                  </form>
                )}
                
                <div className="privacy-note">
                  <Lock size={14} />
                  <span>We respect your privacy. Your information is safe with us.</span>
                </div>
              </div>

              {/* Information Column */}
              <div className="contact-info-column">
                <div className="contact-info-card">
                  <h3 className="contact-info-title">Contact Information</h3>
                  <div className="contact-info-divider"></div>
                  
                  <div className="info-list">
                    <div className="info-item">
                      <div className="info-icon-wrapper">
                        <MapPin size={18} />
                      </div>
                      <div className="info-text-wrapper">
                        <h4>Visit Us</h4>
                        <p>1-117, Ubalanka Road, Market Road,<br/>Ravulapalem - 533238 India</p>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon-wrapper">
                        <Phone size={18} />
                      </div>
                      <div className="info-text-wrapper">
                        <h4>Call Us</h4>
                        <p>+91 8464966262</p>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon-wrapper">
                        <Mail size={18} />
                      </div>
                      <div className="info-text-wrapper">
                        <h4>Email Us</h4>
                        <p>hello@hangoutcafe.com</p>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon-wrapper">
                        <Clock size={18} />
                      </div>
                      <div className="info-text-wrapper">
                        <h4>Opening Hours</h4>
                        <p>
                          Mon - Fri: 9:00 AM - 10:00 PM<br/>
                          Sat - Sun: 10:00 AM - 11:00 PM
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="contact-social-icons">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                      <Instagram size={18} />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                      <Facebook size={18} />
                    </a>
                    <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                      <MessageCircle size={18} />
                    </a>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                      <MapPin size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Secondary Services Column Section */}
          <section className="contact-services-section">
            <div className="section-header">
              <h2 className="section-title">We'd Love to Hear From You!</h2>
              <div className="header-divider">
                <Coffee size={20} />
              </div>
            </div>

            <div className="services-columns-grid">
              <div className="service-column-item">
                <div className="service-column-icon-circle">
                  <MessageSquare size={24} />
                </div>
                <h3 className="service-column-title">Feedback & Suggestions</h3>
                <p className="service-column-desc">Your feedback helps us improve and serve you better.</p>
              </div>

              <div className="service-column-item">
                <div className="service-column-icon-circle">
                  <Heart size={24} />
                </div>
                <h3 className="service-column-title">Partnerships & Events</h3>
                <p className="service-column-desc">Interested in collaborating or hosting an event? Let's make it happen.</p>
              </div>

              <div className="service-column-item">
                <div className="service-column-icon-circle">
                  <Briefcase size={24} />
                </div>
                <h3 className="service-column-title">Careers</h3>
                <p className="service-column-desc">Want to be part of our amazing team? Check out opportunities.</p>
              </div>

              <div className="service-column-item">
                <div className="service-column-icon-circle">
                  <Gift size={24} />
                </div>
                <h3 className="service-column-title">Special Requests</h3>
                <p className="service-column-desc">Have a special request? Let us know, and we'll do our best to help.</p>
              </div>
            </div>
          </section>

          <section className="planning-visit-section">
            <div className="planning-visit-container">
              <picture>
                <source media="(max-width: 768px)" srcSet="/planning_visit_bg_mobile.png" />
                <img 
                  src="/planning_visit_bg_desktop.png" 
                  className="planning-visit-bg-img" 
                  alt="Reserve a table at Hangout Cafe" 
                />
              </picture>
              <div className="planning-visit-overlay"></div>
              <div className="planning-visit-content">
                <div className="planning-visit-top-divider">
                  <span className="divider-line"></span>
                  <Leaf className="divider-leaf" size={24} />
                  <span className="divider-line"></span>
                </div>
                <h2 className="planning-visit-title">Planning a Visit?</h2>
                <div className="planning-visit-sub-divider">
                  <span className="divider-line"></span>
                  <span className="divider-dot"></span>
                  <span className="divider-line"></span>
                </div>
                <p className="planning-visit-description">
                  Reserve your table and enjoy <br />
                  a seamless Hangout Cafe <br />
                  experience.
                </p>
                <button className="planning-visit-btn" onClick={() => handleNavClick('contact')}>
                  Reserve a Table <Calendar size={18} />
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Footer Section */}
      <footer id="contact" className="footer-section">
        {/* Wavy footer separator */}
        <div className="footer-wave">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,88.43,26.85,154.06,44.7,226.75,64,321.39,56.44Z" className="shape-fill"></path>
          </svg>
        </div>

        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-col-info">
            <a href="#home" className="logo-link" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
              <LogoIcon />
              <div className="logo-text-wrapper">
                <span className="logo-title">Hangout Cafe</span>
                <span className="logo-tag">Enjoy The Vibe...</span>
              </div>
            </a>
            <p className="footer-desc">
              More than just a cafe - it's a vibe. Good food, good people, good times.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Instagram size={18} />
              </a>
              <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <MessageCircle size={18} />
              </a>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <MapPin size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links-list">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>Home</a></li>
              <li><a href="#menu" onClick={(e) => { e.preventDefault(); handleNavClick('menu'); }}>Menu</a></li>
              <li><a href="#about-us" onClick={(e) => { e.preventDefault(); handleNavClick('about-us'); }}>About Us</a></li>
              <li><a href="#gallery" onClick={(e) => { e.preventDefault(); handleNavClick('gallery'); }}>Gallery</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>Contact</a></li>
            </ul>
          </div>

          {/* Col 3: Opening Hours */}
          <div>
            <h4 className="footer-col-title">Opening Hours</h4>
            <div className="hours-list">
              <div className="hours-item">
                <span className="hours-day">Monday - Friday</span>
                <span className="hours-time">9:00 AM - 10:00 PM</span>
              </div>
              <span className="hours-divider">~~~</span>
              <div className="hours-item">
                <span className="hours-day">Saturday - Sunday</span>
                <span className="hours-time">10:00 AM - 11:00 PM</span>
              </div>
            </div>
          </div>

          {/* Col 4: Stay Connected */}
          <div>
            <h4 className="footer-col-title">Stay Connected</h4>
            <p className="footer-newsletter-desc">Follow us for updates, offers & more.</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="newsletter-btn">
                <Send size={16} />
              </button>
            </form>
            {subscribed && (
              <p style={{ color: 'var(--color-gold)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <span className="copyright-text">
            © {new Date().getFullYear()} Hangout Cafe. All Rights Reserved.
          </span>
          {showScrollTop && (
            <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
              <ArrowUp size={20} />
            </button>
          )}
        </div>
      </footer>
    </>
  );
}

export default App;
