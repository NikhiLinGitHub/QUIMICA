import React, { useEffect } from "react";
import "../styles/quimica23.css";
import "../styles/homePage.css";
import { useNavigate } from "react-router-dom";

const Quimica23 = () => {
  const navigate = useNavigate();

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
      title: "QUIMICA'23",
      date: "March 10, 2026",
      description: "Test your chemical engineering knowledge in a timed quiz.",
      image: "/assets/Quimica23.jpg",
    },
  ]

  const events = [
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
  ];

 const webinar = [
    {
      title: "WEBINAR 1",
      date: "March 11, 2026",
      description: "Solve real-world chemical engineering problems in teams.",
      image: "/assets/webinar7.jpg",
      watch: "https://www.youtube.com/live/fZQnUwyNVJs?si=bxuGibLD8p1SrUxm",
    },
    {
      title: "WEBINAR 2",
      date: "March 12, 2026",
      description: "Algorithmic problem-solving competition for enthusiasts.",
      image: "/assets/webinar6.jpg",
      watch: "https://www.youtube.com/live/cE4Al055p9M?si=WUcP9lw-tS95Asym",
    },
    {
      title: "WEBINAR 3",
      date: "March 12, 2026",
      description: "Algorithmic problem-solving competition for enthusiasts.",
      image: "/assets/webinar5.jpg",
      watch: "https://www.youtube.com/live/mu9tLbsFHcQ?si=OQ7JdmCmoTENz_Fe",
    },
        {
      title: "WEBINAR 4",
      date: "March 12, 2026",
      description: "Algorithmic problem-solving competition for enthusiasts.",
      image: "/assets/webinar4.jpg",
      watch: "https://www.youtube.com/live/CmPI44QQa9A?si=n2qY6uKn6-Q8nK90",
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
        <h1>Our Exciting Events</h1>
        <p>Join us for a series of competitions, workshops, and quizzes designed for chemical engineering enthusiasts!</p>
      </section>

      {/* EVENT LIST */}
      <section className="featured-event">
        <div className="featured-image">
          <img src="/assets/Quimica23.jpg" alt="QUIMICA'25" />
        </div>

        <div className="featured-info">
          <h2>QUIMICA'23</h2>
        <p>
          Test your chemical engineering knowledge in a timed quiz designed to push our concepts and analytical thinking.
        </p>
        <p className="date">March 10, 2026</p>
      </div>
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

    <section className="event-grid">
      {webinar.map((webinar, idx) => (
        <div className="event-card" key={idx}>
          <img src={webinar.image} alt={webinar.title} />
          <h4>{webinar.title}</h4>
          <p>{webinar.description}</p>
          <a href={webinar.watch} target="_blank" className="watch-btn">WATCH</a>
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

export default Quimica23;