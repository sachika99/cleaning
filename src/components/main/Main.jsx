import React, { useEffect, useState } from "react";
import heroVideo from "../../assets/wipeglass.mp4";
import "./Main.css";
import cleaningAnimation from "../../assets/Octopus.json";
import home from "../../assets/Home.json";
import { Player } from "@lottiefiles/react-lottie-player";
import CleaningModal from "../modals/CleaningModal";
import { Mail, Phone, User, X, Send } from "lucide-react";
import stars from "../../assets/shining stars.json";
import WorkWithUs from "../workWithUs/WorkWithUs";

function Main() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [stats, setStats] = useState({ clients: 0, experience: 0 });
  const [contactFormData, setContactFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", contactFormData);
    alert("Thank you for contacting us! We will get back to you soon.");
    setIsContactModalOpen(false);
    setContactFormData({ name: "", email: "", phone: "" });
  };

  const handleContactChange = (e) => {
    setContactFormData({
      ...contactFormData,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const header = document.getElementById("header");
      if (header) header.classList.toggle("scrolled", window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target.classList.contains("about")) animateStats();
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const animateStats = () => {
    let step = 0;
    const total = 60;
    const timer = setInterval(() => {
      step++;
      setStats({
        clients: Math.floor(500 * (step / total)),
        experience: Math.floor(15 * (step / total)),
      });
      if (step === total) clearInterval(timer);
    }, 30);
  };
  const scrollServicesToStart = () => {
    const slider = document.querySelector(".featured-services-grid");
    if (!slider) return;

    slider.scrollTo({
      left: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const titleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active");
          }
        });
      },
      { threshold: 0.6 }
    );

    document
      .querySelectorAll(".section-title")
      .forEach((title) => titleObserver.observe(title));

    return () => titleObserver.disconnect();
  }, []);
  useEffect(() => {
    const section = document.querySelector(".services-section");
    const slider = document.querySelector(".featured-services-grid");

    if (!section || !slider) return;

    let hasScrolled = false;
    let animationFrame = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasScrolled) {
          hasScrolled = true;

          const targetScroll = slider.scrollWidth - slider.clientWidth;
          const duration = 2500; // 2.5 seconds - faster than 4s
          const startTime = performance.now();
          const startScroll = slider.scrollLeft;

          // Smoother easing function
          const easeInOutQuad = (t) => {
            return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
          };

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = easeInOutQuad(progress);

            const newScroll =
              startScroll + (targetScroll - startScroll) * easeProgress;

            slider.style.scrollBehavior = "auto";
            slider.scrollLeft = newScroll;

            if (progress < 1) {
              animationFrame = requestAnimationFrame(animate);
            } else {
              slider.style.scrollBehavior = "";
            }
          };

          animationFrame = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      {/* <Header /> */}
      <div className="hero">
        <video autoPlay loop muted playsInline className="hero-video">
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hero-overlay" />

        <div className="hero-content">
          <h1>
            Crystal <span className="highlight">Clear</span> <br />{" "}
            <span className="highlight">Window</span> Cleaning{" "}
          </h1>
          <p className="hero-sub">
            Residential & Commercial Window Cleaning Experts
          </p>

          <p className="hero-sub hero-sub-small">
            Calculate your estimate instantly ✨
          </p>
          <div className="hero-buttons">
            <button className="btn" onClick={() => setIsModalOpen(true)}>
              Make a Booking
            </button>
          </div>
        </div>
      </div>

      <CleaningModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* ABOUT */}
      <section className="fade-in section about">
        <div className="section-inner about-grid">
          <div>
            <h2 className="section-title">About Our Company</h2>
            <p className="section-sub">
              ClearView Window Cleaning delivers professional, streak-free
              results for homes and businesses using modern equipment and expert
              care.
            </p>
            <p className="section-sub">
              ClearView Window Cleaning delivers professional, streak-free
              results for homes and businesses using modern equipment and expert
              care.
            </p>

            <div className="stats-container">
              <div className="stat-item">
                <div className="stat-number">{stats.clients}+</div>
                <div className="stat-label">Active Clients</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{stats.experience}+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div>
          </div>

          <Player autoplay loop src={cleaningAnimation} />
        </div>
      </section>

      <section className="fade-in section services-section">
        <div className="section-inner">
          <div className="services-header-center">
            <h2 className="services-main-title">
              <span className="highlight">Experience</span> Superior
              <br />
              Commercial Exterior <span className="highlight">Cleaning</span>
            </h2>
          </div>

          <div className="featured-services-grid">
            {[
              {
                title: "Pressure Washing",
                desc: "Restore your property's exterior with powerful, eco-friendly cleaning.",
                icon: "🏠",
              },
              {
                title: "Window Washing",
                desc: "Crystal-clear window cleaning for a brighter, more professional look.",
                icon: "🏢",
              },
              {
                title: "Fleet Washing",
                desc: "Professional fleet cleaning to keep your vehicles spotless and road-ready.",
                icon: "🚛",
              },
              {
                title: "Building Exterior Cleaning",
                desc: "Complete exterior cleaning to maintain a clean and professional appearance.",
                icon: "🏬",
              },
              {
                title: "Roof Cleaning",
                desc: "Safe and effective roof cleaning to remove dirt, moss, and stains.",
                icon: "🏠",
              },
              {
                title: "Driveway & Sidewalk Cleaning",
                desc: "Deep cleaning for driveways and walkways to remove stains and buildup.",
                icon: "🛣️",
              },
              {
                title: "Gutter Cleaning",
                desc: "Clear gutters to prevent water damage and improve drainage.",
                icon: "🧹",
              },
              {
                title: "Graffiti Removal",
                desc: "Fast and safe removal of graffiti without damaging surfaces.",
                icon: "🎨",
              },
            ].map((service, index) => (
              <div className="featured-service-card" key={index}>
                <div className="service-icon-large">{service.icon}</div>
                <h3 className="featured-service-title">
                  {service.title} <span className="arrow-icon">↗</span>
                </h3>
                <p className="featured-service-desc">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="services-cta-center">
            <button
              className="btn-check-services"
              onClick={scrollServicesToStart}
            >
              SLIDE LEFT
            </button>
          </div>
        </div>
      </section>

      <section id="contact" className="fade-in section contact-section">
        <div className="contact-bg">
          <Player autoplay loop src={stars} />
        </div>
        <div className="section-inner contact-layout">
          <div className="contact-content">
            <h2 className="section-title">
              Let's Make Your place <span className="highlight">Sparkle</span>
            </h2>

            <div className="home-player-container">
              <Player autoplay loop src={home} />
              <p className="booking-main-title">
                <span className="highlight">Click</span> to book instantly, get
                your <span className="highlight">real-time estimate</span>,
                enter your details, and relax while our professional team takes
                care of <span className="highlight">your everyday space</span>.
                ❤️
              </p>
            </div>
          </div>

          <div className="contact-image">
            <h2 className="section-title">Get your own Estimation</h2>
            <p className="section-sub">
              click see estimation you will be able to get the estimatin from
              your owna and ouer team
            </p>

            <div className="contact">
              <button className="btn" onClick={() => setIsModalOpen(true)}>
                make a booking
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* <section id="contact" className="fade-in section contact-section">
  <div className="contact-bg">
    <Player autoplay loop src={stars} />
  </div>
  <div className="section-inner contact-layout">
    <div className="contact-content">
      <h2 className="section-title">
        Let's Make Your place <span className="highlight">Sparkle</span>
      </h2>

      <div className="home-player-container">
        <Player autoplay loop src={home} />
       
      </div>
       <p className="player-description">
                <span className="highlight">✔ Click</span> Make a Booking<br />✔ Get your  <span className="highlight">estimate</span><br />✔ Enter your details<br />✔ We clean   <span className="highlight">your space</span>

</p>
    </div>

    <div className="contact-image">
      <h2 className="section-title">Get your own Estimation</h2>
      <p className="section-sub">
        click see estimation you will be able to get the estimatin from
        your owna and ouer team
      </p>

      <div className="contact">
        <button className="btn" onClick={() => setIsModalOpen(true)}>
          make a booking
        </button>
      </div>
    </div>
  </div>
</section> */}
      {/* CONTACT METHODS SECTION */}
      <section className="fade-in section contact-methods-section">
        <div className="section-inner">
          <h2 className="section-title">Contatc Us</h2>
          <div className="contact-methods-grid">
            <div className="contact-method-card">
              <div className="contact-icon">
                <Mail size={40} />
              </div>
              <h3>Send us a mail</h3>
              <p>
                Get in touch with our team via email for inquiries and bookings
              </p>
              <a href="mailto:contact@clearview.com" className="contact-link">
                contact@clearview.com
              </a>
            </div>

            <div className="contact-method-card">
              <div className="contact-icon">
                <Phone size={40} />
              </div>
              <h3>Talk with us</h3>
              <p>
                Call us directly for immediate assistance and quick responses
              </p>
              <a href="tel:+14145672109" className="contact-link">
                (414) 567 - 2109
              </a>
            </div>

            <div className="contact-method-card">
              <div className="contact-icon">
                <User size={40} />
              </div>
              <h3>Contact Form</h3>
              <p>
                Fill out our contact form and we'll get back to you within 24
                hours
              </p>
              <button
                className="contact-link-btn"
                onClick={() => setIsContactModalOpen(true)}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="fade-in section about">
        {/* <div className="section-inner about-grid"> */}

        {/* <h2 className="section-title">About Our Company</h2> */}

        <WorkWithUs />
        {/* </div> */}
      </section>
      {/* Contact Modal */}
      {isContactModalOpen && (
        <div
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsContactModalOpen(false);
          }}
        >
          <div className="modal-content">
            {/* Modal Header */}
            <div className="modal-header">
              <div>
                <h3 className="modal-title">Get in Touch</h3>
                <p className="modal-subtitle">We'll respond within 24 hours</p>
              </div>
              <button
                onClick={() => setIsContactModalOpen(false)}
                className="modal-close-button"
              >
                <X className="icon" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-wrapper">
                  <User className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    value={contactFormData.name}
                    onChange={handleContactChange}
                    className="form-input"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrapper">
                  <Mail className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={contactFormData.email}
                    onChange={handleContactChange}
                    className="form-input"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <div className="input-wrapper">
                  <Phone className="input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    value={contactFormData.phone}
                    onChange={handleContactChange}
                    className="form-input"
                    placeholder="+45 12 34 56 78"
                  />
                </div>
              </div>

              <button onClick={handleContactSubmit} className="submit-button">
                <Send className="icon" />
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Main;
