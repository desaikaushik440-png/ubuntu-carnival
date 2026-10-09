import gsap from "gsap";

const initCinematicLighting = () => {
  const hero = document.querySelector(".hero");

  if (!hero) return;
  if (hero.querySelector(".cinematic-lighting")) return;

  const lighting = document.createElement("div");
  lighting.className = "cinematic-lighting";

  lighting.innerHTML = `
    <div class="light-source"></div>

    <div class="gold-beam beam-a"></div>
    <div class="gold-beam beam-b"></div>
    <div class="gold-beam beam-c"></div>
    <div class="gold-beam beam-d"></div>

    <div class="marquee-glow"></div>

    <div class="spark-field spark-field-a"></div>
    <div class="spark-field spark-field-b"></div>
    <div class="spark-field spark-field-c"></div>

    <div class="floating-dust"></div>
  `;

  hero.appendChild(lighting);

  const sparkContainers = lighting.querySelectorAll(".spark-field");

  const createSparks = (container, count, spreadX, spreadY) => {
    for (let i = 0; i < count; i++) {
      const spark = document.createElement("i");

      spark.style.setProperty("--x", `${Math.random() * spreadX - spreadX / 2}px`);
      spark.style.setProperty("--y", `${Math.random() * spreadY - spreadY / 2}px`);
      spark.style.setProperty("--size", `${1 + Math.random() * 3}px`);

      container.appendChild(spark);

      gsap.fromTo(
        spark,
        {
          x: 0,
          y: 0,
          opacity: 0,
          scale: 0.2
        },
        {
          x: `var(--x)`,
          y: `var(--y)`,
          opacity: 0.85 + Math.random() * 0.15,
          scale: 0.8 + Math.random() * 1.8,
          duration: 2.5 + Math.random() * 4,
          delay: Math.random() * 4,
          repeat: -1,
          repeatDelay: Math.random() * 2,
          yoyo: true,
          ease: "sine.inOut"
        }
      );
    }
  };

  createSparks(sparkContainers[0], 55, 650, 330);
  createSparks(sparkContainers[1], 35, 420, 250);
  createSparks(sparkContainers[2], 28, 850, 420);

  const dust = lighting.querySelector(".floating-dust");

  for (let i = 0; i < 35; i++) {
    const p = document.createElement("i");

    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${20 + Math.random() * 70}%`;
    p.style.width = `${1 + Math.random() * 2}px`;
    p.style.height = p.style.width;

    dust.appendChild(p);

    gsap.to(p, {
      x: -40 + Math.random() * 80,
      y: -30 - Math.random() * 80,
      opacity: 0.15 + Math.random() * 0.65,
      duration: 3 + Math.random() * 5,
      repeat: -1,
      yoyo: true,
      delay: Math.random() * 4,
      ease: "sine.inOut"
    });
  }

  /*
   * Moving theatrical spotlights
   */

  gsap.to(".beam-a", {
    rotation: 10,
    x: 90,
    duration: 7,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".beam-b", {
    rotation: -14,
    x: -110,
    duration: 9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".beam-c", {
    rotation: 13,
    x: 100,
    duration: 11,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".beam-d", {
    rotation: -10,
    x: -80,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /*
   * Central golden breathing light
   */

  gsap.to(".light-source", {
    scale: 1.35,
    opacity: 0.9,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /*
   * Marquee glow
   */

  gsap.to(".marquee-glow", {
    scale: 1.12,
    opacity: 0.85,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /*
   * Spark field movement
   */

  gsap.to(".spark-field-a", {
    x: 35,
    y: -25,
    rotation: 4,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".spark-field-b", {
    x: -45,
    y: 30,
    rotation: -5,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".spark-field-c", {
    x: 25,
    y: -40,
    rotation: 3,
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /*
   * Make the main carnival title glow softly
   */

  const title = hero.querySelector(".cinematic-title");

  if (title) {
    gsap.to(title, {
      filter: "drop-shadow(0 0 22px rgba(255,190,70,.22))",
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }

  /*
   * Ferris wheel lighting
   */

  const wheel = hero.querySelector(".carnival-wheel");

  if (wheel) {
    gsap.to(wheel, {
      filter:
        "drop-shadow(0 0 10px rgba(255,190,60,.7)) drop-shadow(0 0 35px rgba(255,165,35,.35))",
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }
};

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initCinematicLighting,
    { once: true }
  );
} else {
  initCinematicLighting();
}
