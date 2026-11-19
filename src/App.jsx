import CommitteePortal from "./components/CommitteePortal";
import Leaderboard from "./components/Leaderboard";
import { useEffect, useState } from "react";
import "./App.css";
import { events, categories } from "./data/events";
import { initCarnivalMotion } from "./carnival-motion";
function Countdown() {
  const target = new Date("2026-12-11T09:00:00+05:30").getTime();

  const getTime = () => {
    const difference = target - Date.now();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / 86400000),
      hours: Math.floor((difference / 3600000) % 24),
      minutes: Math.floor((difference / 60000) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [time, setTime] = useState(getTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const format = (value) => String(value).padStart(2, "0");

  return (
    <div className="countdown">
      <div className="countdown-title">
        THE CARNIVAL BEGINS IN
      </div>

      <div className="countdown-grid">
        <div className="countdown-item">
          <strong>{format(time.days)}</strong>
          <span>DAYS</span>
        </div>

        <b>:</b>

        <div className="countdown-item">
          <strong>{format(time.hours)}</strong>
          <span>HOURS</span>
        </div>

        <b>:</b>

        <div className="countdown-item">
          <strong>{format(time.minutes)}</strong>
          <span>MINUTES</span>
        </div>

        <b>:</b>

        <div className="countdown-item">
          <strong>{format(time.seconds)}</strong>
          <span>SECONDS</span>
        </div>
      </div>
    </div>
  );
}

function EventCard({ event }) {
  return (
    <article className="event-card">

      <div className="event-number">
        {String(event.day).padStart(2, "0")}
      </div>

      <div className="event-card-top">
        <span className="event-icon">
          {event.icon}
        </span>

        <span className="event-category">
          {event.categoryName}
        </span>
      </div>

      <h3>{event.name}</h3>

      <p className="event-subtitle">
        {event.subtitle}
      </p>

      <div className="event-details">

        <div>
          <small>ENTRY</small>
          <strong>{event.price}</strong>
        </div>

        <div>
          <small>TYPE</small>
          <strong>{event.type}</strong>
        </div>

      </div>

      <a
    href={event.id === "bgmi" ? "https://forms.gle/5xWkyvibbjgMP97h9" : "https://forms.gle/XcaLLtaYtQVFYPNC7"}
    className="event-register"
    target="_blank"
    rel="noopener noreferrer"
  >
    REGISTER →
  </a>

    </article>
  );
}

function App() {
    if (window.location.pathname.startsWith("/committee")) {
    return <CommitteePortal />;
  }

  if (window.location.pathname.startsWith("/leaderboard")) {
    return <Leaderboard />;
  }

  useEffect(() => {
    return initCarnivalMotion();
  }, []);

  const [selectedDay, setSelectedDay] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredEvents = events.filter((event) => {

    const dayMatch =
      selectedDay === "all" ||
      event.day === Number(selectedDay);

    const categoryMatch =
      selectedCategory === "all" ||
      event.category === selectedCategory;

    return dayMatch && categoryMatch;
  });

  if (window.location.pathname.replace(/\/+$/, "") === "/leaderboard") {
    return <Leaderboard />;
  }

  return (
    <div className="app">

      {/* CINEMATIC INTRO */}

      <div className="carnival-intro" aria-hidden="true">
        <div className="intro-curtain intro-curtain-left"></div>
        <div className="intro-curtain intro-curtain-right"></div>

        <div className="intro-center">
          <span className="intro-kicker">
            PATKAR VARDE COLLEGE PRESENTS
          </span>

          <strong className="intro-title">
            UBUNTU
          </strong>

          <em className="intro-year">
            2026
          </em>

          <span className="intro-enter">
            ENTER THE CARNIVAL
          </span>
        </div>
      </div>

      {/* TOP BAR */}

      <div className="top-strip">
        <span>🎪 UBUNTU 2026</span>
        <span>THE CARNIVAL IS COMING</span>
        <span>🎟 REGISTRATIONS OPEN SOON</span>
      </div>

      {/* NAVBAR */}

      <nav className="navbar">

        <a href="#home" className="navbar-brand">

          <img
            src="/images/ubuntu-logo.webp"
            alt="Ubuntu"
          />

          <div>
            <strong>UBUNTU</strong>
            <small>CAMPUS CARNIVAL 2026</small>
          </div>

        </a>

        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#events">EVENTS</a>
          <a href="#team">TEAM</a>
          <a href="#contact">CONTACT</a>
        </div>

        <a href="#events" className="nav-button">
          EXPLORE EVENTS
        </a>

      </nav>

      {/* HERO */}

      <section className="hero" id="home">

  {/* CINEMATIC CIRCUS BACKGROUND */}
  <div className="circus-sky"></div>

  {/* STARS */}
  <div className="circus-stars">
    <i></i><i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i><i></i>
  </div>

  {/* GOLDEN LIGHT STRINGS */}
  <div className="circus-lights lights-left"></div>
  <div className="circus-lights lights-right"></div>

  {/* MOVING SPOTLIGHTS */}
  <div className="hero-beam beam-one"></div>
  <div className="hero-beam beam-two"></div>
  <div className="hero-beam beam-three"></div>

  {/* BACKGROUND CARNIVAL */}
  <div className="carnival-horizon">

    <div className="carnival-tent">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>

    <div className="carnival-wheel">
      <div className="wheel-center"></div>
      <i></i><i></i><i></i><i></i>
      <i></i><i></i><i></i><i></i>
    </div>

  </div>

  {/* VELVET CURTAINS */}
  <div className="velvet-curtain curtain-left">
    <div className="curtain-fold fold-1"></div>
    <div className="curtain-fold fold-2"></div>
    <div className="curtain-fold fold-3"></div>
    <div className="curtain-gold"></div>
  </div>

  <div className="velvet-curtain curtain-right">
    <div className="curtain-fold fold-1"></div>
    <div className="curtain-fold fold-2"></div>
    <div className="curtain-fold fold-3"></div>
    <div className="curtain-gold"></div>
  </div>

  {/* MAIN HERO CONTENT */}
  <div className="hero-content cinematic-hero-content">

    <div className="hero-eyebrow">
      <span></span>
      PATKAR VARDE COLLEGE PRESENTS
      <span></span>
    </div>

    <div className="ubuntu-logo-wrap">
      <div className="logo-halo"></div>

      <img
        src="/images/ubuntu-logo.webp"
        alt="Ubuntu Carnival"
        className="cinematic-ubuntu-logo"
      />
    </div>

    <p className="hero-welcome">
      WELCOME TO
    </p>

    <h1 className="cinematic-title campus-sign-heading">
  <img
    className="campus-carnival-sign"
    src="/images/CAMPUS-transparent.webp"
    alt="Campus Carnival"
  />
</h1>

    <p className="cinematic-tagline">
      WHERE EVERY MOMENT BECOMES A SPECTACLE.
    </p>

    <div className="cinematic-date">
      <span></span>
      11 — 12 DECEMBER 2026
      <span></span>
    </div>

    <Countdown />

    <div className="hero-actions cinematic-actions">

      <a href="#events" className="hero-gold-button">
        ENTER THE CARNIVAL
        <span>→</span>
      </a>

      <a href="#about" className="hero-outline-button">
        DISCOVER UBUNTU
      </a>

    </div>

  </div>

  {/* SCROLL INDICATOR */}
  <div className="hero-scroll-indicator">
    <span>SCROLL TO ENTER</span>
    <b>↓</b>
  </div>

</section>

      {/* STATS */}

      <section className="stats scene-section" >

        <div>
          <strong>{events.length}</strong>
          <span>EVENTS</span>
        </div>

        <div>
          <strong>500+</strong>
          <span>PARTICIPANTS</span>
        </div>

        <div>
          <strong>2</strong>
          <span>CARNIVAL DAYS</span>
        </div>

        <div>
          <strong>∞</strong>
          <span>MEMORIES</span>
        </div>

      </section>

      {/* CINEMATIC MIDWAY SCENE */}

      

      {/* ABOUT */}

      <section className="section about about-carnival-scene" id="about">

        <div className="section-label">
          01 — ABOUT UBUNTU
        </div>

        <div className="about-grid">

          <h2>
            Step right up.
            <br />
            <em>Ubuntu awaits.</em>
          </h2>

          <div className="about-text">

            <p className="large-text">
              Ubuntu is more than just a college fest.
              It is a vibrant celebration where students
              showcase their talents, creativity and abilities.
            </p>

            <p>
              The fest encourages teamwork, creativity,
              communication and management while giving
              students a break from their regular academic
              routine.
            </p>

            <a href="#events">
              ENTER THE CARNIVAL →
            </a>

          </div>

        </div>

      </section>

      {/* EVENTS */}

      <section className="events-section" id="events">

        <div className="events-header">

          <div className="section-label">
            02 — THE ATTRACTIONS
          </div>

          <h2>
            Explore the <em>events.</em>
          </h2>

          <p>
            Choose your category, pick your event
            and step into the carnival.
          </p>

        </div>

        {/* CATEGORY FILTER */}

        <div className="category-filter">

          {categories.map((category) => (

            <button
              key={category.id}
              className={
                selectedCategory === category.id
                  ? "active"
                  : ""
              }
              onClick={() =>
                setSelectedCategory(category.id)
              }
            >
              <span>{category.icon}</span>
              {category.name}
            </button>

          ))}

        </div>

        {/* DAY FILTER */}

        <div className="day-filter">

          <button
            className={
              selectedDay === "all"
                ? "active"
                : ""
            }
            onClick={() => setSelectedDay("all")}
          >
            ALL DAYS
          </button>

          <button
            className={
              selectedDay === "1"
                ? "active"
                : ""
            }
            onClick={() => setSelectedDay("1")}
          >
            DAY 1
            <small>11 DECEMBER</small>
          </button>

          <button
            className={
              selectedDay === "2"
                ? "active"
                : ""
            }
            onClick={() => setSelectedDay("2")}
          >
            DAY 2
            <small>12 DECEMBER</small>
          </button>

        </div>

        {/* EVENT COUNT */}

        <div className="event-results">

          <span>
            SHOWING {filteredEvents.length} EVENTS
          </span>

          <span>
            ✦ ✦ ✦
          </span>

        </div>

        {/* EVENT CARDS */}

        <div className="event-grid">

          {[...filteredEvents].sort((a, b) => Number(a.day) - Number(b.day)).map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}

        </div>

      </section>

      {/* MANIFESTO */}

      <section className="manifesto scene-section" >

        <div className="quote-mark">“</div>

        <h2>
          Life is a circus.
          <br />
          <em>Make it spectacular.</em>
        </h2>

        <p>
          UBUNTU 2026 — THE CAMPUS CARNIVAL
        </p>

      </section>

      {/* TEAM — GRAND CARNIVAL RINGMASTERS */}

      <section className="section team carnival-team" id="team">

        <div className="carnival-team-heading">
          <div className="section-label">
            03 — THE PEOPLE BEHIND THE SPECTACLE
          </div>

          <h2>
            THE RINGMASTERS
          </h2>

          <p className="ringmasters-subtitle">
            Every spectacle has its masterminds.
          </p>

          <div className="carnival-heading-rule">
            <span>✦</span>
          </div>
        </div>

        <div className="carnival-member-grid">

          {[
            {
              name: "Kaushik Desai",
              role: "President",
              image: "/Core/SHOOT/President.jpeg",
            },
            {
              name: "Yash Shinde",
              role: "Vice President",
              image: "/Core/SHOOT/VP.webp",
            },
            {
              name: "Shankar Lohatkar",
              role: "CL",
              image: "/Core/SHOOT/Cl.webp",
            },
            {
              name: "Priya Shukla",
              role: "ACL",
              image: "/Core/SHOOT/ACL.webp",
            },
            {
              name: "Creative Team",
              role: "Team Creative",
              image: "/Core/SHOOT/Creatives.webp",
            },
            {
              name: "Registration Team",
              role: "Team Registration",
              image: "/Core/SHOOT/REGI%20head.webp",
            },
            {
              name: "Events Team",
              role: "Team Events",
              image: "/Core/SHOOT/Events.webp",
            },
            {
              name: "Marketing Team",
              role: "Team Marketing",
              image: "/Core/SHOOT/Marketing.webp",
            },
            {
              name: "Social Media Team",
              role: "Team Social Media",
              image: "/Core/SHOOT/SM%20head.webp",
            },
            {
              name: "Photography Team",
              role: "Team Photography",
              image: "/Core/SHOOT/Photography.webp",
            },
            {
              name: "Cultural Team",
              role: "Team Culture",
              image: "/Core/SHOOT/Cultural.webp",
            },
            {
              name: "Logistics Team",
              role: "Team Logistics",
              image: "/Core/SHOOT/Logi%20.webp",
            },
            {
              name: "Accounts Team",
              role: "Team Accounts",
              image: "/Core/SHOOT/Accounts.webp",
            },
            {
              name: "Hospitality Team",
              role: "Team Hospitality",
              image: "/Core/SHOOT/HM.webp",
            },
            {
              name: "PR Team",
              role: "Team PR",
              image: "/Core/SHOOT/PR.webp",
            },
          ].map((member, index) => (

            <article className="carnival-member-card" key={`${member.role}-${index}`}>

              <div className="carnival-member-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="carnival-member-frame">

                <div className="carnival-member-photo">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                    />
                  ) : (
                    <div className="carnival-member-placeholder">
                      <span>U</span>
                      <small>YOUR PHOTO</small>
                    </div>
                  )}
                </div>

                <div className="carnival-member-nameplate">
                  <span className="carnival-member-star">✦</span>
                  <h3>{member.name}</h3>
                  <div className="carnival-member-divider" />
                  <p>{member.role}</p>
                </div>

              </div>

            </article>

          ))}

        </div>


        {/* SPECIAL CONTRIBUTORS */}
        <section className="special-contributors">
          <div className="special-contributors-photo">
            <img
              src="/images/special-contributors.png"
              alt="Special Contributors of UBUNTU"
              loading="lazy"
            />
          </div>
          <div className="special-contributors-content">
            <span>✦ BEHIND THE SPECTACLE ✦</span>
            <h2>SPECIAL CONTRIBUTORS</h2>
            <p>
              Behind every unforgettable moment at UBUNTU is a team
              of passionate contributors. Through their dedication,
              creativity and teamwork, they bring the campus carnival
              to life.
            </p>
          </div>
        </section>

        <div className="carnival-team-footer">
          <span>✦</span>
          UBUNTU 2026 — THE CAMPUS CARNIVAL
          <span>✦</span>
        </div>

      </section>

            {/* REGISTER */}

      <section className="register scene-section"  id="register">

        <div className="section-label">
          04 — YOUR TURN
        </div>

        <h2>
          Ready to enter
          <br />
          <em>the big top?</em>
        </h2>

        <p>
          Pick your event, bring your talent and
          get ready to make some noise.
        </p>

        <a href="#events" className="primary-button">
          🎟 REGISTER FOR AN EVENT
        </a>

      </section>

      {/* FOOTER */}

      <footer id="contact">

        <div className="footer-content">

          <div className="footer-brand">

            <img
              src="/images/ubuntu-logo.webp"
              alt="Ubuntu"
            />

            <h3>UBUNTU 2026</h3>

            <p>
              The Campus Carnival
              <br />
              Patkar Varde College
              <br />
              Goregaon, Mumbai
            </p>

          </div>

          <div className="footer-column">

            <strong>QUICK LINKS</strong>

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#events">Events</a>
            <a href="#team">Team</a>

          </div>

          <div className="footer-column contact-column">

            <strong>CONTACT US</strong>

            <div className="contact-person">
              <b>Kaushik Desai</b>
              <span>President</span>
              <a href="tel:8381035036">
              📞 +91 83810 35036
            </a>
               <b>Shankar</b>
              <span>CL</span>
             <a href="tel:9324603477">
              📞 +91 93246 03477
            </a>
            </div>

            <a href="mailto:ubuntu.pvc@gmail.com">
              ✉ ubuntu.pvc@gmail.com
            </a>

            <span className="footer-location">
              📍 Patkar Varde College
              <br />
              Goregaon, Mumbai, Maharashtra
            </span>

          </div>

        </div>

        <div className="footer-bottom">
          © 2026 UBUNTU — PATKAR VARDE COLLEGE
        </div>

      </footer>

    </div>
  );
}

export default App;
