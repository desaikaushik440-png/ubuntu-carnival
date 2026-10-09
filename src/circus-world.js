import gsap from "gsap";

function initCircusWorld() {
  const hero = document.querySelector(".hero");

  if (!hero || hero.querySelector(".mega-circus-world")) return;

  const world = document.createElement("div");

  world.className = "mega-circus-world";

  world.innerHTML = `
    <div class="mc-sky"></div>

    <!-- TOP CIRCUS FLAGS -->
    <div class="mc-flags">
      ${Array.from({ length: 15 }, () => `<i></i>`).join("")}
    </div>

    <!-- MOVING SPOTLIGHTS -->
    <div class="mc-beams">
      <i></i>
      <i></i>
      <i></i>
      <i></i>
      <i></i>
      <i></i>
    </div>

    <!-- GOLDEN ATMOSPHERE -->
    <div class="mc-glow"></div>

    <!-- LEFT BALLOONS -->
    <div class="mc-balloon-cluster mc-left-balloons">
      <span class="b b1"></span>
      <span class="b b2"></span>
      <span class="b b3"></span>
      <span class="b b4"></span>
      <span class="b b5"></span>
      <div class="balloon-strings"></div>
    </div>

    <!-- RIGHT BALLOONS -->
    <div class="mc-balloon-cluster mc-right-balloons">
      <span class="b b1"></span>
      <span class="b b2"></span>
      <span class="b b3"></span>
      <span class="b b4"></span>
      <span class="b b5"></span>
      <div class="balloon-strings"></div>
    </div>

    <!-- LEFT BIG TENT -->
    <div class="mc-tent mc-tent-left">
      <div class="tent-top">
        <i></i><i></i><i></i><i></i><i></i>
      </div>
      <div class="tent-body"></div>
      <div class="tent-flag"></div>
    </div>

    <!-- RIGHT SMALL TENT -->
    <div class="mc-tent mc-tent-right">
      <div class="tent-top">
        <i></i><i></i><i></i><i></i><i></i>
      </div>
      <div class="tent-body"></div>
      <div class="tent-flag"></div>
    </div>

    <!-- FERRIS WHEEL -->
    <div class="mc-ferris">
      <div class="ferris-glow"></div>
      <div class="ferris-ring"></div>
      <div class="ferris-inner"></div>
      <div class="ferris-spokes">
        ${Array.from({ length: 12 }, () => `<i></i>`).join("")}
      </div>
      <div class="ferris-hub"></div>
      <div class="ferris-car car1"></div>
      <div class="ferris-car car2"></div>
      <div class="ferris-car car3"></div>
      <div class="ferris-car car4"></div>
      <div class="ferris-car car5"></div>
      <div class="ferris-car car6"></div>
    </div>

    <!-- CAROUSEL -->
    <div class="mc-carousel">
      <div class="carousel-top"></div>
      <div class="carousel-pole"></div>
      <div class="carousel-horses">
        <i></i><i></i><i></i><i></i>
      </div>
      <div class="carousel-base"></div>
    </div>

    <!-- TRUMPET -->
    <div class="mc-trumpet">
      <div class="trumpet-tube"></div>
      <div class="trumpet-mouth"></div>
      <div class="trumpet-bell"></div>
      <i></i><i></i><i></i>
    </div>

    <!-- DRUM -->
    <div class="mc-drum">
      <div class="drum-top"></div>
      <div class="drum-body"></div>
      <div class="drum-stick stick1"></div>
      <div class="drum-stick stick2"></div>
    </div>

    <!-- CIRCUS TARGET -->
    <div class="mc-target">
      <div></div>
      <div></div>
      <div></div>
    </div>

    <!-- TOP HAT -->
    <div class="mc-hat">
      <div class="hat-top"></div>
      <div class="hat-body"></div>
      <div class="hat-band"></div>
    </div>

    <!-- FLOATING TICKETS -->
    <div class="mc-ticket ticket1">ADMIT ONE</div>
    <div class="mc-ticket ticket2">UBUNTU</div>
    <div class="mc-ticket ticket3">CARNIVAL</div>

    <!-- PLAYING CARDS -->
    <div class="mc-card card1">★</div>
    <div class="mc-card card2">♠</div>
    <div class="mc-card card3">✦</div>

    <!-- GOLD PARTICLES -->
    <div class="mc-particles"></div>

    <!-- ORBIT RINGS -->
    <div class="mc-orbit orbit1"></div>
    <div class="mc-orbit orbit2"></div>
    <div class="mc-orbit orbit3"></div>

    <!-- DUST -->
    <div class="mc-dust"></div>

    <!-- BOTTOM GOLD LIGHT -->
    <div class="mc-floor-glow"></div>
  `;

  hero.insertBefore(world, hero.firstChild);

  /* PARTICLES */

  const particles = world.querySelector(".mc-particles");

  for (let i = 0; i < 180; i++) {
    const p = document.createElement("i");

    const angle = Math.random() * Math.PI * 2;
    const radius = 150 + Math.random() * 500;

    p.style.left = "50%";
    p.style.top = "44%";

    p.style.setProperty(
      "--x",
      `${Math.cos(angle) * radius}px`
    );

    p.style.setProperty(
      "--y",
      `${Math.sin(angle) * radius * 0.55}px`
    );

    p.style.setProperty(
      "--size",
      `${1 + Math.random() * 4}px`
    );

    p.style.setProperty(
      "--delay",
      `${Math.random() * 5}s`
    );

    particles.appendChild(p);
  }

  /* DUST */

  const dust = world.querySelector(".mc-dust");

  for (let i = 0; i < 70; i++) {
    const p = document.createElement("i");

    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${10 + Math.random() * 85}%`;

    p.style.setProperty(
      "--size",
      `${1 + Math.random() * 3}px`
    );

    dust.appendChild(p);
  }

  /* ============================
     ANIMATION
     ============================ */

  gsap.to(".mc-beams i:nth-child(1)", {
    rotation: 12,
    x: 100,
    duration: 7,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-beams i:nth-child(2)", {
    rotation: -14,
    x: -100,
    duration: 9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-beams i:nth-child(3)", {
    rotation: 10,
    x: 80,
    duration: 11,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-beams i:nth-child(4)", {
    rotation: -10,
    x: -90,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-beams i:nth-child(5)", {
    rotation: 8,
    x: 70,
    duration: 13,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-beams i:nth-child(6)", {
    rotation: -7,
    x: -60,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /* CENTRAL LIGHT */

  gsap.to(".mc-glow", {
    scale: 1.18,
    opacity: .9,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /* PARTICLE MOVEMENT */

  gsap.to(".mc-particles", {
    x: 35,
    y: -30,
    rotation: 5,
    duration: 9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /* FERRIS WHEEL */

  gsap.to(".ferris-spokes", {
    rotation: 360,
    duration: 35,
    repeat: -1,
    ease: "none"
  });

  gsap.to(".ferris-glow", {
    scale: 1.1,
    opacity: .9,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /* CAROUSEL */

  gsap.to(".mc-carousel", {
    y: -8,
    rotation: 2,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /* BALLOONS */

  gsap.to(".mc-left-balloons", {
    y: -22,
    rotation: -3,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-right-balloons", {
    y: -25,
    rotation: 3,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /* TENTS */

  gsap.to(".mc-tent-left", {
    y: -4,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-tent-right", {
    y: -6,
    duration: 4.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  /* FLOATING PROPS */

  gsap.to(".mc-trumpet", {
    y: -12,
    rotation: 3,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-drum", {
    y: -8,
    rotation: -2,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-hat", {
    y: -12,
    rotation: -5,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mc-ticket", {
    y: -35,
    rotation: 12,
    duration: 4,
    repeat: -1,
    yoyo: true,
    stagger: .6,
    ease: "sine.inOut"
  });

  gsap.to(".mc-card", {
    y: -25,
    rotation: 15,
    duration: 4,
    repeat: -1,
    yoyo: true,
    stagger: .5,
    ease: "sine.inOut"
  });

  /* ORBITS */

  gsap.to(".orbit1", {
    rotation: 360,
    duration: 24,
    repeat: -1,
    ease: "none"
  });

  gsap.to(".orbit2", {
    rotation: -360,
    duration: 32,
    repeat: -1,
    ease: "none"
  });

  gsap.to(".orbit3", {
    rotation: 360,
    duration: 42,
    repeat: -1,
    ease: "none"
  });

  /* DUST */

  gsap.to(".mc-dust i", {
    y: -35,
    x: 25,
    opacity: .8,
    duration: 4,
    repeat: -1,
    yoyo: true,
    stagger: {
      each: .06,
      from: "random"
    },
    ease: "sine.inOut"
  });

  /* MOUSE PARALLAX */

  const move = (e) => {
    if (window.innerWidth < 700) return;

    const x =
      e.clientX / window.innerWidth - .5;

    const y =
      e.clientY / window.innerHeight - .5;

    gsap.to(".mc-ferris", {
      x: x * -18,
      y: y * -10,
      duration: 1.2,
      ease: "power3.out"
    });

    gsap.to(".mc-carousel", {
      x: x * 20,
      y: y * -8,
      duration: 1.3,
      ease: "power3.out"
    });

    gsap.to(".mc-left-balloons", {
      x: x * 18,
      y: y * 10,
      duration: 1.4,
      ease: "power3.out"
    });

    gsap.to(".mc-right-balloons", {
      x: x * -18,
      y: y * 8,
      duration: 1.4,
      ease: "power3.out"
    });

    gsap.to(".mc-particles", {
      x: x * -35,
      y: y * -20,
      duration: 1.5,
      ease: "power3.out"
    });
  };

  window.addEventListener("pointermove", move);

  return () => {
    window.removeEventListener("pointermove", move);
    world.remove();
  };
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initCircusWorld,
    { once: true }
  );
} else {
  initCircusWorld();
}
