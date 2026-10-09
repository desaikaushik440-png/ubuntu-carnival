import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initCarnivalMotion() {
  const hero = document.querySelector(".hero");

  if (!hero) return () => {};

  /* =========================================================
     REMOVE OLD INTRO — NEVER BLOCK THE PAGE
     ========================================================= */

  const intro = document.querySelector(".carnival-intro");

  if (intro) {
    gsap.set(intro, {
      display: "none",
      opacity: 0,
      visibility: "hidden",
      pointerEvents: "none"
    });
  }

  /* =========================================================
     CREATE CINEMATIC CIRCUS WORLD
     ========================================================= */

  if (!hero.querySelector(".cinematic-circus-world")) {
    const world = document.createElement("div");

    world.className = "cinematic-circus-world";

    world.innerHTML = `
      <div class="cc-background"></div>

      <!-- STARS -->
      <div class="cc-stars"></div>

      <!-- TOP BUNTING -->
      <div class="cc-bunting">
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
      </div>

      <!-- LIGHT STRINGS -->
      <div class="cc-string cc-string-left"></div>
      <div class="cc-string cc-string-right"></div>

      <!-- MOVING LIGHT BEAMS -->
      <div class="cc-light-beams">
        <i></i><i></i><i></i><i></i><i></i><i></i>
      </div>

      <!-- CENTRAL GOLD LIGHT -->
      <div class="cc-center-light"></div>

      <!-- LEFT BALLOONS -->
      <div class="cc-balloons cc-balloons-left">
        <b class="red"></b>
        <b class="gold"></b>
        <b class="pink"></b>
        <b class="red small"></b>
      </div>

      <!-- RIGHT BALLOONS -->
      <div class="cc-balloons cc-balloons-right">
        <b class="gold"></b>
        <b class="red"></b>
        <b class="pink"></b>
        <b class="gold small"></b>
      </div>

      <!-- LEFT TENT -->
      <div class="cc-tent cc-tent-left">
        <div class="tent-roof">
          <i></i><i></i><i></i><i></i><i></i>
        </div>
        <div class="tent-bottom"></div>
        <div class="tent-flag"></div>
      </div>

      <!-- RIGHT TENT -->
      <div class="cc-tent cc-tent-right">
        <div class="tent-roof">
          <i></i><i></i><i></i><i></i><i></i>
        </div>
        <div class="tent-bottom"></div>
        <div class="tent-flag"></div>
      </div>

      <!-- FERRIS WHEEL -->
      <div class="cc-wheel">
        <div class="cc-wheel-glow"></div>
        <div class="cc-wheel-ring"></div>
        <div class="cc-wheel-inner"></div>
        <div class="cc-wheel-spokes">
          <i></i><i></i><i></i><i></i>
          <i></i><i></i><i></i><i></i>
          <i></i><i></i><i></i><i></i>
        </div>
        <div class="cc-wheel-center"></div>
      </div>

      <!-- CAROUSEL -->
      <div class="cc-carousel">
        <div class="carousel-canopy"></div>
        <div class="carousel-pole"></div>
        <div class="carousel-horses">
          <i></i><i></i><i></i><i></i>
        </div>
        <div class="carousel-base"></div>
      </div>

      <!-- TRUMPET -->
      <div class="cc-trumpet">
        <div class="trumpet-mouth"></div>
        <div class="trumpet-body"></div>
        <div class="trumpet-bell"></div>
      </div>

      <!-- CIRCUS TICKETS -->
      <div class="cc-ticket ticket-one">ADMIT ONE</div>
      <div class="cc-ticket ticket-two">UBUNTU</div>

      <!-- TOP HAT -->
      <div class="cc-hat">
        <div class="hat-top"></div>
        <div class="hat-body"></div>
        <div class="hat-band"></div>
      </div>

      <!-- TARGET -->
      <div class="cc-target"></div>

      <!-- PARTICLES -->
      <div class="cc-particles"></div>

      <!-- ORBITING LIGHTS -->
      <div class="cc-orbit orbit-one"></div>
      <div class="cc-orbit orbit-two"></div>
      <div class="cc-orbit orbit-three"></div>

      <!-- DUST -->
      <div class="cc-dust"></div>

      <!-- BOTTOM LIGHT -->
      <div class="cc-floor-light"></div>
    `;

    hero.insertBefore(world, hero.firstChild);

    /* =======================================================
       PARTICLES
       ======================================================= */

    const particleField = world.querySelector(".cc-particles");

    for (let i = 0; i < 140; i++) {
      const p = document.createElement("i");

      const angle = Math.random() * Math.PI * 2;
      const radius = 180 + Math.random() * 500;

      p.style.left = "50%";
      p.style.top = "43%";

      p.style.setProperty(
        "--x",
        `${Math.cos(angle) * radius}px`
      );

      p.style.setProperty(
        "--y",
        `${Math.sin(angle) * radius * 0.52}px`
      );

      p.style.setProperty(
        "--size",
        `${1 + Math.random() * 3}px`
      );

      p.style.setProperty(
        "--delay",
        `${Math.random() * 5}s`
      );

      particleField.appendChild(p);
    }

    /* =======================================================
       STARS
       ======================================================= */

    const stars = world.querySelector(".cc-stars");

    for (let i = 0; i < 60; i++) {
      const star = document.createElement("i");

      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${8 + Math.random() * 75}%`;
      star.style.setProperty(
        "--size",
        `${1 + Math.random() * 3}px`
      );
      star.style.setProperty(
        "--delay",
        `${Math.random() * 4}s`
      );

      stars.appendChild(star);
    }

    /* =======================================================
       LIGHT BULBS
       ======================================================= */

    world.querySelectorAll(".cc-string").forEach((string) => {
      for (let i = 0; i < 14; i++) {
        const bulb = document.createElement("i");
        bulb.style.left = `${i * 7.5}%`;
        string.appendChild(bulb);
      }
    });

    /* =======================================================
       ORBIT PARTICLES
       ======================================================= */

    const createOrbit = (
      className,
      width,
      height,
      count
    ) => {
      const orbit = world.querySelector(className);

      orbit.style.width = `${width}px`;
      orbit.style.height = `${height}px`;

      for (let i = 0; i < count; i++) {
        const spark = document.createElement("i");

        const angle = (360 / count) * i;

        spark.style.setProperty(
          "--angle",
          `${angle}deg`
        );

        spark.style.setProperty(
          "--distance",
          `${width / 2}px`
        );

        orbit.appendChild(spark);
      }
    };

    createOrbit(".orbit-one", 520, 230, 20);
    createOrbit(".orbit-two", 700, 320, 24);
    createOrbit(".orbit-three", 900, 410, 28);
  }

  /* =========================================================
     GSAP ANIMATION
     ========================================================= */

  const ctx = gsap.context(() => {

    /* -------------------------------------------------------
       HERO CONTENT
       NEVER HIDE IT
       ------------------------------------------------------- */

    gsap.set(
      [
        ".hero-content",
        ".cinematic-hero-content",
        ".navbar",
        ".top-strip"
      ],
      {
        autoAlpha: 1,
        visibility: "visible"
      }
    );

    /* -------------------------------------------------------
       INITIAL FADE
       ------------------------------------------------------- */

    gsap.fromTo(
      ".cinematic-circus-world",
      {
        opacity: 0
      },
      {
        opacity: 1,
        duration: 1.8,
        ease: "power2.out"
      }
    );

    gsap.fromTo(
      ".hero-content",
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.3,
        delay: 0.2,
        ease: "power3.out"
      }
    );

    /* -------------------------------------------------------
       MOVING SPOTLIGHTS
       ------------------------------------------------------- */

    gsap.to(".cc-light-beams i:nth-child(1)", {
      rotation: 12,
      x: 100,
      duration: 7,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".cc-light-beams i:nth-child(2)", {
      rotation: -14,
      x: -110,
      duration: 9,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".cc-light-beams i:nth-child(3)", {
      rotation: 9,
      x: 80,
      duration: 11,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".cc-light-beams i:nth-child(4)", {
      rotation: -10,
      x: -90,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".cc-light-beams i:nth-child(5)", {
      rotation: 8,
      x: 70,
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".cc-light-beams i:nth-child(6)", {
      rotation: -8,
      x: -60,
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       CENTER GLOW
       ------------------------------------------------------- */

    gsap.to(".cc-center-light", {
      scale: 1.18,
      opacity: 0.9,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       PARTICLES
       ------------------------------------------------------- */

    gsap.to(".cc-particles", {
      x: 35,
      y: -25,
      rotation: 5,
      duration: 9,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       STARS
       ------------------------------------------------------- */

    gsap.to(".cc-stars i", {
      opacity: 0.25,
      scale: 0.5,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      stagger: {
        each: 0.08,
        from: "random"
      },
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       BULBS
       ------------------------------------------------------- */

    gsap.to(".cc-string i", {
      opacity: 0.25,
      scale: 0.6,
      duration: 0.7,
      repeat: -1,
      yoyo: true,
      stagger: {
        each: 0.1,
        from: "random"
      },
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       FERRIS WHEEL
       ------------------------------------------------------- */

    gsap.to(".cc-wheel-spokes", {
      rotation: 360,
      duration: 34,
      repeat: -1,
      ease: "none"
    });

    gsap.to(".cc-wheel-glow", {
      scale: 1.12,
      opacity: 0.9,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       BALLOONS
       ------------------------------------------------------- */

    gsap.to(".cc-balloons-left", {
      y: -18,
      rotation: -3,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".cc-balloons-right", {
      y: -23,
      rotation: 3,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       TENTS
       ------------------------------------------------------- */

    gsap.to(".cc-tent-left", {
      y: -5,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".cc-tent-right", {
      y: -7,
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       CAROUSEL
       ------------------------------------------------------- */

    gsap.to(".cc-carousel", {
      y: -7,
      rotation: 2,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       TRUMPET
       ------------------------------------------------------- */

    gsap.to(".cc-trumpet", {
      y: -12,
      rotation: 3,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       TICKETS
       ------------------------------------------------------- */

    gsap.to(".ticket-one", {
      y: -28,
      rotation: 8,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".ticket-two", {
      y: -35,
      rotation: -9,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       HAT
       ------------------------------------------------------- */

    gsap.to(".cc-hat", {
      y: -15,
      rotation: -5,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /* -------------------------------------------------------
       ORBITS
       ------------------------------------------------------- */

    gsap.to(".orbit-one", {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: "none"
    });

    gsap.to(".orbit-two", {
      rotation: -360,
      duration: 28,
      repeat: -1,
      ease: "none"
    });

    gsap.to(".orbit-three", {
      rotation: 360,
      duration: 38,
      repeat: -1,
      ease: "none"
    });

    /* -------------------------------------------------------
       MOUSE PARALLAX
       ------------------------------------------------------- */

    const mouseMove = (event) => {
      if (window.innerWidth < 700) return;

      const x =
        event.clientX / window.innerWidth - 0.5;

      const y =
        event.clientY / window.innerHeight - 0.5;

      gsap.to(".cc-wheel", {
        x: x * -18,
        y: y * -8,
        duration: 1.2,
        ease: "power3.out"
      });

      gsap.to(".cc-carousel", {
        x: x * 14,
        y: y * -6,
        duration: 1.3,
        ease: "power3.out"
      });

      gsap.to(".cc-balloons-left", {
        x: x * 16,
        y: y * 8,
        duration: 1.4,
        ease: "power3.out"
      });

      gsap.to(".cc-balloons-right", {
        x: x * -16,
        y: y * 8,
        duration: 1.4,
        ease: "power3.out"
      });

      gsap.to(".cc-particles", {
        x: x * -28,
        y: y * -15,
        duration: 1.5,
        ease: "power3.out"
      });
    };

    window.addEventListener("pointermove", mouseMove);

    /* -------------------------------------------------------
       VERY SUBTLE SCROLL
       ONLY BACKGROUND MOVES
       ------------------------------------------------------- */

    const scroll = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.2
      }
    });

    scroll
      .to(".cc-background", {
        scale: 1.06,
        yPercent: -4
      }, 0)
      .to(".cc-wheel", {
        yPercent: -8
      }, 0)
      .to(".cc-balloons", {
        yPercent: -5
      }, 0)
      .to(".cc-particles", {
        yPercent: -7
      }, 0);

    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener(
        "pointermove",
        mouseMove
      );
    };

  }, hero);

  return () => {
    ctx.revert();
  };
}
