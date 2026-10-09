import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const initGrandRing = () => {
  if (document.querySelector(".grand-ring-section")) return;

  const about = document.querySelector("#about");

  const section = document.createElement("section");
  section.className = "grand-ring-section";
  section.innerHTML = `
    <div class="grand-ring-bg"></div>

    <div class="grand-ring-particles">
      ${Array.from({ length: 28 }, (_, i) =>
        `<i style="--i:${i}"></i>`
      ).join("")}
    </div>

    <div class="grand-ring-world">

      <div class="ring-orbit orbit-outer">
        <span class="orbit-dot dot-1"></span>
        <span class="orbit-dot dot-2"></span>
        <span class="orbit-dot dot-3"></span>
      </div>

      <div class="ring-orbit orbit-middle">
        <span class="orbit-ticket">🎟</span>
        <span class="orbit-star">✦</span>
      </div>

      <div class="ring-orbit orbit-inner">
        <span class="orbit-light"></span>
        <span class="orbit-light second"></span>
      </div>

      <div class="grand-ring ring-back"></div>
      <div class="grand-ring ring-main"></div>
      <div class="grand-ring ring-dashed"></div>
      <div class="grand-ring ring-inner"></div>

      <div class="grand-ring-center">
        <div class="ring-eyebrow">WELCOME TO</div>
        <div class="ring-title">THE GRAND</div>
        <div class="ring-title gold">RING</div>
        <div class="ring-divider"></div>
        <div class="ring-subtitle">UBUNTU CARNIVAL 2026</div>
        <div class="ring-date">11 — 12 DECEMBER</div>
      </div>

      <div class="ring-ray ray-1"></div>
      <div class="ring-ray ray-2"></div>
      <div class="ring-ray ray-3"></div>
      <div class="ring-ray ray-4"></div>

    </div>

    <div class="grand-ring-bottom">
      <span>THE CARNIVAL AWAITS</span>
      <b>↓</b>
    </div>
  `;

  if (about) {
    about.parentNode.insertBefore(section, about);
  } else {
    document.querySelector(".app")?.appendChild(section);
  }

  const style = document.createElement("style");
  style.textContent = `
    .grand-ring-section {
      position: relative;
      min-height: 1050px;
      height: 1050px;
      overflow: hidden;
      isolation: isolate;
      background:
        radial-gradient(circle at 50% 48%,
          rgba(255,190,60,.14) 0%,
          rgba(120,15,18,.10) 28%,
          transparent 62%),
        linear-gradient(180deg,#170608 0%,#31090c 48%,#170608 100%);
      display:flex;
      align-items:center;
      justify-content:center;
      color:#f8e8c2;
    }

    .grand-ring-bg {
      position:absolute;
      inset:-20%;
      background:
        radial-gradient(circle at 50% 50%,transparent 0 30%,rgba(255,184,50,.035) 31% 31.2%,transparent 31.4%),
        radial-gradient(circle at 50% 50%,transparent 0 44%,rgba(255,184,50,.025) 44.2% 44.4%,transparent 44.6%),
        radial-gradient(circle at 50% 50%,rgba(255,185,55,.07),transparent 42%);
      z-index:-3;
      animation: grandRingBreath 7s ease-in-out infinite;
    }

    .grand-ring-world {
      position:relative;
      width:min(820px,92vw);
      aspect-ratio:1;
      transform-origin:center;
      display:flex;
      align-items:center;
      justify-content:center;
    }

    .grand-ring {
      position:absolute;
      left:50%;
      top:50%;
      transform:translate(-50%,-50%);
      border-radius:50%;
      pointer-events:none;
    }

    .ring-back {
      width:96%;
      height:96%;
      border:1px solid rgba(255,194,72,.16);
      box-shadow:
        0 0 80px rgba(255,171,45,.08),
        inset 0 0 80px rgba(255,171,45,.04);
    }

    .ring-main {
      width:82%;
      height:82%;
      border:3px solid rgba(221,164,52,.85);
      box-shadow:
        0 0 16px rgba(255,196,72,.42),
        0 0 65px rgba(255,157,35,.12),
        inset 0 0 30px rgba(255,180,50,.08);
    }

    .ring-main::before,
    .ring-main::after {
      content:"";
      position:absolute;
      inset:8px;
      border-radius:50%;
      border:1px solid rgba(255,220,137,.55);
    }

    .ring-main::after {
      inset:-13px;
      border:1px solid rgba(255,181,48,.25);
    }

    .ring-dashed {
      width:72%;
      height:72%;
      border:2px dashed rgba(255,204,93,.65);
      filter:drop-shadow(0 0 8px rgba(255,179,42,.35));
    }

    .ring-inner {
      width:58%;
      height:58%;
      border:1px solid rgba(255,216,132,.42);
      box-shadow:
        inset 0 0 45px rgba(255,174,38,.08),
        0 0 30px rgba(255,174,38,.08);
    }

    .grand-ring-center {
      position:absolute;
      z-index:8;
      text-align:center;
      width:48%;
      transform:translateZ(0);
    }

    .ring-eyebrow {
      font-size:11px;
      letter-spacing:5px;
      opacity:.72;
      margin-bottom:12px;
    }

    .ring-title {
      font-family:Georgia,serif;
      font-size:clamp(38px,6vw,72px);
      line-height:.88;
      font-weight:700;
      letter-spacing:2px;
      text-shadow:0 8px 30px rgba(0,0,0,.45);
    }

    .ring-title.gold {
      color:#e4ad48;
      text-shadow:
        0 0 20px rgba(255,190,60,.28),
        0 8px 30px rgba(0,0,0,.5);
    }

    .ring-divider {
      width:100px;
      height:1px;
      margin:22px auto 15px;
      background:linear-gradient(90deg,transparent,#e6b34d,transparent);
    }

    .ring-subtitle {
      font-size:10px;
      letter-spacing:3px;
      opacity:.82;
    }

    .ring-date {
      margin-top:9px;
      font-size:11px;
      letter-spacing:3px;
      color:#e5b14d;
    }

    .ring-orbit {
      position:absolute;
      left:50%;
      top:50%;
      border-radius:50%;
      transform:translate(-50%,-50%);
      pointer-events:none;
      z-index:7;
    }

    .orbit-outer {
      width:90%;
      height:90%;
      animation:grandOrbit 20s linear infinite;
    }

    .orbit-middle {
      width:76%;
      height:76%;
      animation:grandOrbitReverse 15s linear infinite;
    }

    .orbit-inner {
      width:63%;
      height:63%;
      animation:grandOrbit 10s linear infinite;
    }

    .orbit-dot,
    .orbit-light,
    .orbit-ticket,
    .orbit-star {
      position:absolute;
      left:50%;
      top:0;
      transform:translate(-50%,-50%);
    }

    .orbit-dot {
      width:9px;
      height:9px;
      border-radius:50%;
      background:#e9b84e;
      box-shadow:0 0 12px #e9b84e,0 0 28px rgba(255,181,40,.6);
    }

    .dot-2 {
      top:50%;
      left:100%;
    }

    .dot-3 {
      top:100%;
      left:50%;
    }

    .orbit-ticket {
      font-size:28px;
      filter:drop-shadow(0 0 10px rgba(255,190,70,.8));
    }

    .orbit-star {
      top:100%;
      font-size:25px;
      color:#f4c76c;
      text-shadow:0 0 18px rgba(255,193,60,.9);
    }

    .orbit-light {
      width:12px;
      height:12px;
      border-radius:50%;
      background:#fff1bc;
      box-shadow:
        0 0 10px #fff1bc,
        0 0 30px #e9aa35,
        0 0 55px rgba(255,174,43,.65);
    }

    .orbit-light.second {
      top:100%;
    }

    .ring-ray {
      position:absolute;
      width:1px;
      height:48%;
      left:50%;
      top:2%;
      transform-origin:50% 100%;
      background:linear-gradient(to bottom,rgba(255,192,62,.0),rgba(255,192,62,.2),transparent);
      z-index:1;
    }

    .ray-1 { transform:rotate(25deg); }
    .ray-2 { transform:rotate(115deg); }
    .ray-3 { transform:rotate(205deg); }
    .ray-4 { transform:rotate(295deg); }

    .grand-ring-particles {
      position:absolute;
      inset:0;
      pointer-events:none;
      z-index:2;
    }

    .grand-ring-particles i {
      position:absolute;
      left:calc((var(--i) * 37) % 100 * 1%);
      top:calc((var(--i) * 61) % 100 * 1%);
      width:2px;
      height:2px;
      border-radius:50%;
      background:#e9bd68;
      opacity:.45;
      box-shadow:0 0 8px rgba(255,190,65,.7);
      animation:grandParticle calc(3s + (var(--i) * .13s)) ease-in-out infinite alternate;
    }

    .grand-ring-bottom {
      position:absolute;
      bottom:55px;
      left:50%;
      transform:translateX(-50%);
      display:flex;
      gap:20px;
      align-items:center;
      font-size:10px;
      letter-spacing:4px;
      color:rgba(248,232,194,.6);
      z-index:10;
    }

    .grand-ring-bottom b {
      color:#e5b14d;
      font-size:18px;
      animation:ringArrow 1.5s ease-in-out infinite;
    }

    @keyframes grandOrbit {
      to { transform:translate(-50%,-50%) rotate(360deg); }
    }

    @keyframes grandOrbitReverse {
      to { transform:translate(-50%,-50%) rotate(-360deg); }
    }

    @keyframes grandRingBreath {
      50% { transform:scale(1.06); opacity:.8; }
    }

    @keyframes grandParticle {
      from { transform:translateY(0) scale(.7); opacity:.15; }
      to { transform:translateY(-25px) scale(1.5); opacity:.8; }
    }

    @keyframes ringArrow {
      50% { transform:translateY(7px); }
    }

    @media(max-width:700px) {
      .grand-ring-section {
        min-height:760px;
        height:760px;
      }

      .grand-ring-world {
        width:112vw;
      }

      .grand-ring-center {
        width:48%;
      }

      .ring-title {
        font-size:34px;
      }

      .ring-eyebrow {
        font-size:8px;
        letter-spacing:3px;
      }

      .ring-subtitle,
      .ring-date {
        font-size:8px;
        letter-spacing:2px;
      }

      .orbit-ticket {
        font-size:20px;
      }

      .grand-ring-bottom {
        bottom:25px;
        font-size:8px;
        letter-spacing:2px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      .grand-ring-bg,
      .orbit-outer,
      .orbit-middle,
      .orbit-inner,
      .grand-ring-particles i,
      .grand-ring-bottom b {
        animation:none !important;
      }
    }
  `;

  document.head.appendChild(style);

  const world = section.querySelector(".grand-ring-world");
  const mainRing = section.querySelector(".ring-main");
  const dashedRing = section.querySelector(".ring-dashed");
  const innerRing = section.querySelector(".ring-inner");
  const center = section.querySelector(".grand-ring-center");

  // Infinite decorative rotation
  gsap.to(mainRing, {
    rotation:360,
    duration:24,
    repeat:-1,
    ease:"none"
  });

  gsap.to(dashedRing, {
    rotation:-360,
    duration:13,
    repeat:-1,
    ease:"none"
  });

  gsap.to(innerRing, {
    rotation:360,
    duration:17,
    repeat:-1,
    ease:"none"
  });

  // Cinematic scroll camera — NO PINNING
  gsap.timeline({
    scrollTrigger:{
      trigger:section,
      start:"top bottom",
      end:"bottom top",
      scrub:1.3
    }
  })
  .fromTo(world,
    {
      scale:.72,
      rotation:-7,
      y:110
    },
    {
      scale:1.08,
      rotation:7,
      y:-80,
      ease:"none"
    }
  )
  .to(world,{
    scale:1.45,
    rotation:18,
    y:-210,
    ease:"none"
  });

  // Center stays calmer than the outer ring
  gsap.fromTo(center,
    {
      scale:.85,
      opacity:.35,
      y:70
    },
    {
      scale:1,
      opacity:1,
      y:0,
      duration:1.2,
      ease:"power3.out",
      scrollTrigger:{
        trigger:section,
        start:"top 75%",
        end:"center center",
        scrub:1
      }
    }
  );

  // Parallax particles
  gsap.to(section.querySelector(".grand-ring-particles"), {
    y:-130,
    scrollTrigger:{
      trigger:section,
      start:"top bottom",
      end:"bottom top",
      scrub:1
    }
  });

  requestAnimationFrame(() => ScrollTrigger.refresh());
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGrandRing, { once:true });
} else {
  initGrandRing();
}
