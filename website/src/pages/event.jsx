import React, { useEffect } from "react";
import "../styles/event.css";
import "../styles/homePage.css";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const navigate = useNavigate();

    useEffect(() => {
    window.scrollTo(0, 0);
     }, []);

  // Hamburger toggle for mobile
  useEffect(() => {
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    const toggleNav = () => {
      navLinks.classList.toggle("active");
    };

    hamburger.addEventListener("click", toggleNav);

    return () => {
      hamburger.removeEventListener("click", toggleNav);
    };
  }, []);

  const quimica = [
    {
      title: "QUIMICA'25",
      date: "March 10, 2026",
      description: "Test your chemical engineering knowledge in a timed quiz.",
      image: "/assets/Quimica25.jpg",
    },
  ]

  const events = [
    {
      title: "INNOVERSE",
      date: "March 11, 2026",
      description: "Solve real-world chemical engineering problems in teams.",
      image: "/assets/Innoverse.jpg",
    },
    {
      title: "SMARTSCAPE",
      date: "March 12, 2026",
      description: "Algorithmic problem-solving competition for enthusiasts.",
      image: "/assets/Smart_scape.jpg",
    },
    {
      title: "BITS BLOG",
      date: "March 12, 2026",
      description: "Algorithmic problem-solving competition for enthusiasts.",
      image: "/assets/Bits_blog.jpg",
    },
     {
      title: "ELEMENTAX",
      date: "March 11, 2026",
      description: "Solve real-world chemical engineering problems in teams.",
      image: "/assets/ElementaX.jpg",
    },
    {
      title: "JEOPARDY",
      date: "March 12, 2026",
      description: "Algorithmic problem-solving competition for enthusiasts.",
      image: "/assets/Jeopardy.jpg",
    },
     {
      title: "SCINTILLA",
      date: "March 11, 2026",
      description: "Solve real-world chemical engineering problems in teams.",
      image: "/assets/Scintilla.jpg",
    },
         {
      title: "TECH KRITI",
      date: "March 11, 2026",
      description: "Solve real-world chemical engineering problems in teams.",
      image: "/assets/Tech_kriti.jpg",
    },
    {
      title: "SHAASTRA",
      date: "March 12, 2026",
      description: "Algorithmic problem-solving competition for enthusiasts.",
      image: "/assets/Shaastra.jpg",
    },
    {
      title: "IMPULSE",
      date: "March 12, 2026",
      description: "Algorithmic problem-solving competition for enthusiasts.",
      image: "/assets/Impulse.jpg",
    },
  ];


  return (
    <div className="events-page">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo" onClick={() => navigate("/")}>
          <img src="/quimicaLogo.png" alt="QUIMICA Logo" className="navbar-logo" />
          <span>QUIMICA</span>
        </div>

        {/* Hamburger for mobile */}
        <div className="hamburger">☰</div>

        <ul className="nav-links">
          <li><a onClick={() => navigate("/")}>Home</a></li>
          <li><a onClick={() => navigate("/events")}>Events</a></li>
          <li><a onClick={() => navigate("/ourTeam")}>Our Team</a></li>
          <li><a onClick={() => navigate("/contact")}>Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="events-header">
          <h1>Our Exciting Events</h1>
          <a href="#allevents" className="all-events-btn">
          ALL EVENTS
        </a>
        </div>
        <p>Join us for a series of competitions, workshops, and quizzes designed for chemical engineering enthusiasts!</p>
      </section>

      {/* EVENT LIST */}
      <section className="featured-event">
        <div className="featured-image">
          <img src="/assets/Quimica25.jpg" alt="QUIMICA'25" />
        </div>

        <div className="featured-info">
          <h2>QUIMICA'25</h2>
        <p>
          Test your chemical engineering knowledge in a timed quiz designed to push our concepts and analytical thinking.
        </p>
        <p className="date">March 10, 2026</p>
      <button onClick={() => navigate("/quimica25")} >Explore</button>
      </div>
      </section>

      <section className="featured-event">
        <div className="featured-image">
          <img src="/assets/Quimica23.jpg" alt="QUIMICA'23" />
        </div>

        <div className="featured-info">
          <h2>QUIMICA'23</h2>
        <p>
          Test your chemical engineering knowledge in a timed quiz designed to push our concepts and analytical thinking.
        </p>
        <p className="date">March 10, 2026</p>
      <button onClick={() => navigate("/quimica23")} >Explore</button>
      </div>
      </section>

      <section id="allevents">
        <h1>ALL EVENTS</h1>
      </section>

    <section className="event-grid">
      {events.map((event, idx) => (
        <div className="event-card" key={idx}>
          <img src={event.image} alt={event.title} />
          <h4>{event.title}</h4>
          <p>{event.description}</p>
      </div>
      ))}
    </section>

      {/* FOOTER */}
      <footer className="custom-footer">
        <div className="footer-top-bar"></div>
        <div className="footer-content">
          <div className="footer-left">
            <img src="/quimicaLogo.png" alt="QUIMICA Logo" className="footer-logo" />
            <h2>Chemical Engineering Society</h2>
            <p>Department of Chemical Engineering</p>
            <p>BIT Sindri, Dhanbad</p>
          </div>
          <div className="footer-center">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          <div className="footer-right">
            <h2>Contact Us</h2>
            <p>BIT Sindri</p>
            <p>Dhanbad, India - 721302</p>
            <p>Phone: +91-3222-255221</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Events;