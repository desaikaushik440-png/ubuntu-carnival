import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initCarnivalMotion() {
  const hero = document.querySelector(".hero");
  if (!hero) return () => {};

  /*
   * IMPORTANT:
   * The old cinematic intro overlay was still present after the
   * motion-engine replacement. Reveal it first so it can never
   * remain permanently over the website.
   */
  const intro = document.querySelector(".carnival-intro");

  if (intro) {
    gsap.set(intro, {
      autoAlpha: 1,
      pointerEvents: "auto"
    });

    const introCurtains = intro.querySelectorAll(
      '[class*="curtain"], [class*="Curtain"]'
    );

    const leftCurtains = [];
    const rightCurtains = [];

    introCurtains.forEach((el) => {
      const cls = String(el.className).toLowerCase();

      if (cls.includes("left")) {
        leftCurtains.push(el);
      } else if (cls.includes("right")) {
        rightCurtains.push(el);
      }
    });

    const introContent = intro.querySelector(
      ".intro-content, .carnival-intro-content, .intro-center, .intro-logo"
    );

    const introTimeline = gsap.timeline({
      delay: 0.45,
      onComplete: () => {
        gsap.set(intro, {
          display: "none",
          pointerEvents: "none"
        });
      }
    });

    if (leftCurtains.length || rightCurtains.length) {
      introTimeline
        .to(leftCurtains, {
          xPercent: -105,
          duration: 1.35,
          ease: "power4.inOut"
        }, 0)
        .to(rightCurtains, {
          xPercent: 105,
          duration: 1.35,
          ease: "power4.inOut"
        }, 0);
    }

    if (introContent) {
      introTimeline.to(
        introContent,
        {
          autoAlpha: 0,
          scale: 0.94,
          duration: 0.7,
          ease: "power2.in"
        },
        0.25
      );
    }

    /*
     * Guaranteed fallback:
     * even if the old intro has no separate curtain elements,
     * it will disappear instead of blocking the website.
     */
    introTimeline.to(
      intro,
      {
        autoAlpha: 0,
        duration: 0.55,
        ease: "power2.out"
      },
      0.95
    );
  }

  const ctx = gsap.context(() => {
    const reduceMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isMobile = window.matchMedia("(max-width: 700px)").matches;

    if (reduceMotion) {
      gsap.set(
        [
          ".carnival-world",
          ".carnival-world-sky",
          ".carnival-world-mid",
          ".carnival-world-front",
          ".carnival-clouds",
          ".carnival-particles"
        ],
        { clearProps: "all" }
      );
      return;
    }

    /* Initial cinematic entrance */
    gsap.fromTo(
      ".hero-content",
      {
        y: 45,
        autoAlpha: 0,
        scale: 0.985
      },
      {
        y: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.15
      }
    );

    gsap.fromTo(
      ".carnival-world",
      {
        scale: 1.08,
        autoAlpha: 0
      },
      {
        scale: 1,
        autoAlpha: 1,
        duration: 1.8,
        ease: "power3.out"
      }
    );

    /* Continuous cloud movement */
    gsap.to(".carnival-clouds", {
      xPercent: -12,
      duration: 28,
      repeat: -1,
      ease: "none",
      yoyo: true
    });

    /* Subtle floating particles */
    gsap.to(".carnival-particles", {
      y: -20,
      x: 18,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    /*
      THE IMPORTANT PART:
      This is the camera movement.

      Far layer = slow
      Mid layer = medium
      Foreground = fast
      Hero content = very slow

      No pinning is used, avoiding the black/blank transition problem.
    */
    const camera = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.35,
        invalidateOnRefresh: true
      }
    });

    camera
      .to(
        ".carnival-world-sky",
        {
          xPercent: isMobile ? -2 : -4,
          scale: isMobile ? 1.025 : 1.04
        },
        0
      )
      .to(
        ".carnival-world-mid",
        {
          xPercent: isMobile ? -7 : -15,
          scale: isMobile ? 1.045 : 1.08
        },
        0
      )
      .to(
        ".carnival-world-front",
        {
          xPercent: isMobile ? -11 : -27,
          scale: isMobile ? 1.065 : 1.13
        },
        0
      )
      .to(
        ".carnival-clouds",
        {
          xPercent: isMobile ? -14 : -35,
          yPercent: isMobile ? -4 : -8
        },
        0
      )
      .to(
        ".hero-content",
        {
          yPercent: isMobile ? -6 : -12,
          scale: isMobile ? 0.985 : 0.96,
          autoAlpha: isMobile ? 0.98 : 0.94
        },
        0
      )
      .to(
        ".hero-pattern",
        {
          opacity: 0
        },
        0
      );

    /* Pointer camera movement */
    let moveX = 0;
    let moveY = 0;

    const onPointerMove = (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      moveX = x;
      moveY = y;

      if (isMobile) {
        return;
      }

      gsap.to(".carnival-world-mid", {
        x: x * -24,
        y: y * -10,
        duration: 1.2,
        ease: "power3.out",
        overwrite: "auto"
      });

      gsap.to(".carnival-world-front", {
        x: x * -45,
        y: y * -18,
        duration: 1.4,
        ease: "power3.out",
        overwrite: "auto"
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    ScrollTrigger.refresh(true);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, hero);

  return () => ctx.revert();
}

import "./grand-ring";

import "./cinematic-lighting";
