"use client";

import { Component } from "react";
import ScrollAnimations from "./ScrollAnimations";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import ProjectInfo from "./sections/ProjectInfo";
import Estate from "./sections/Estate";
import DayAtSvavass from "./sections/DayAtSvavass";
import Care from "./sections/Care";
import Residences from "./sections/Residences";
import Homes from "./sections/Homes";
import Pricing from "./sections/Pricing";
import Clubhouse from "./sections/Clubhouse";
import Amenities from "./sections/Amenities";
import Gardens from "./sections/Gardens";
import Location from "./sections/Location";
import Gallery from "./sections/Gallery";
import About from "./sections/About";
import Visit from "./sections/Visit";
import WhySvavass from "./sections/WhySvavass";
import Rera from "./sections/Rera";
import Questions from "./sections/Questions";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default class HomePage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      size: null,
      place: null,
      slide: 0,
      run: false,
      paused: false,
      statsP: 0,
      sun: 0,
      careStep: 0,
      spot: null,
      homesOn: false,
      homeType: null,
      visitFor: null,
      gStep: 0,
      gPaused: false,
    };
    this.bindGStage = (el) => {
      this.gStage = el;
    };
    this.gMove = (e) => {
      if (this.reduce || !this.gStage) return;
      const r = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      this.gStage.style.transform =
        "rotateY(" +
        (x * 10).toFixed(2) +
        "deg) rotateX(" +
        (-y * 7).toFixed(2) +
        "deg)";
    };
    this.gLeave = () => {
      if (this.gStage)
        this.gStage.style.transform = "rotateY(0deg) rotateX(0deg)";
    };
    this.timers = [];
    this.bindStats = (el) => {
      this.statsEl = el;
    };
    this.bindDay = (el) => {
      this.dayEl = el;
    };
    this.bindCare = (el) => {
      this.careEl = el;
    };
    this.bindHomes = (el) => {
      this.homesEl = el;
    };
    this.bindBird = (el) => {
      this.birdEl = el;
    };
    this.birdMove = (e) => {
      if (this.reduce || !this.birdEl) return;
      const r = e.currentTarget.getBoundingClientRect();
      this.bt = { x: e.clientX - r.left + 20, y: e.clientY - r.top - 50 };
      if (!this.birdShown) {
        this.birdShown = true;
        this.bp = { x: this.bt.x + 40, y: this.bt.y - 30 };
        this.birdEl.style.transform =
          "translate(" + this.bp.x + "px, " + this.bp.y + "px)";
        this.birdEl.style.opacity = "1";
      }
      this.flyBird();
    };
    this.birdLeave = () => {
      this.birdShown = false;
      if (this.birdEl) this.birdEl.style.opacity = "0";
    };
  }
  componentDidMount() {
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {}
    this.reduce = reduce;
    const hasIO = typeof IntersectionObserver !== "undefined";
    if (reduce || !hasIO) {
      this.setState({ statsP: 1, sun: 3, careStep: 4, homesOn: true });
    } else {
      this.io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            this.io.unobserve(en.target);
            if (en.target === this.statsEl) this.countUp();
            if (en.target === this.dayEl) this.sunrise();
            if (en.target === this.careEl) this.playCare();
            if (en.target === this.homesEl) this.setState({ homesOn: true });
          });
        },
        { threshold: 0.35 },
      );
      [this.statsEl, this.dayEl, this.careEl, this.homesEl].forEach((el) => {
        if (el) this.io.observe(el);
      });
      if (!this.statsEl) this.setState({ statsP: 1 });
      if (!this.dayEl) this.setState({ sun: 3 });
      if (!this.careEl) this.setState({ careStep: 4 });
      if (!this.homesEl) this.setState({ homesOn: true });
    }
    if (reduce) {
      this.setState({ paused: true, gPaused: true });
      return;
    }
    this.gTimer = setInterval(() => {
      if (!this.state.gPaused)
        this.setState({ gStep: ((this.state.gStep || 0) + 1) % 5 });
    }, 4400);
    this.startTimer();
  }
  componentWillUnmount() {
    clearTimeout(this.placeTimer);
    clearTimeout(this.timer);
    clearTimeout(this.kick);
    this.timers.forEach((t) => clearTimeout(t));
    clearInterval(this.countTimer);
    clearInterval(this.gTimer);
    if (this.io) this.io.disconnect();
    if (this.raf) cancelAnimationFrame(this.raf);
  }
  later(fn, ms) {
    this.timers.push(setTimeout(fn, ms));
  }
  countUp() {
    const start = Date.now();
    clearInterval(this.countTimer);
    this.countTimer = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / 1600);
      this.setState({ statsP: 1 - Math.pow(1 - t, 3) });
      if (t >= 1) clearInterval(this.countTimer);
    }, 50);
  }
  sunrise() {
    this.setState({ sun: 0 });
    [1, 2, 3].forEach((i) =>
      this.later(() => {
        if (!this.dayTouched) this.setState({ sun: i });
      }, i * 1500),
    );
  }
  playCare() {
    this.setState({ careStep: 0 });
    [1, 2, 3, 4].forEach((i) =>
      this.later(() => this.setState({ careStep: i }), 300 + (i - 1) * 1300),
    );
  }
  flyBird() {
    if (this.raf || !this.birdEl) return;
    const step = () => {
      const b = this.bp,
        t = this.bt;
      b.x += (t.x - b.x) * 0.085;
      b.y += (t.y - b.y) * 0.085;
      if (this.birdEl)
        this.birdEl.style.transform =
          "translate(" + b.x.toFixed(1) + "px, " + b.y.toFixed(1) + "px)";
      if (Math.abs(t.x - b.x) + Math.abs(t.y - b.y) > 0.6)
        this.raf = requestAnimationFrame(step);
      else this.raf = null;
    };
    this.raf = requestAnimationFrame(step);
  }
  startTimer() {
    clearTimeout(this.timer);
    clearTimeout(this.kick);
    this.setState({ run: false });
    this.kick = setTimeout(() => this.setState({ run: true }), 60);
    this.timer = setTimeout(() => {
      if (this.state.paused) return;
      this.setState({ slide: ((this.state.slide || 0) + 1) % 5 });
      this.startTimer();
    }, 6560);
  }
  goTo(i) {
    this.setState({ slide: i });
    if (!this.state.paused) this.startTimer();
  }
  togglePause() {
    if (this.state.paused) {
      this.setState({ paused: false });
      this.startTimer();
    } else {
      clearTimeout(this.timer);
      clearTimeout(this.kick);
      this.setState({ paused: true, run: false });
    }
  }
  renderVals() {
    const size = this.state.size || this.props.startTextSize || "normal";
    const px =
      { normal: "19px", larger: "21px", largest: "23px" }[size] || "19px";
    const base =
      "min-width: 44px; height: 40px; padding: 0 10px; border-radius: 8px; font-family: inherit; font-weight: 700; cursor: pointer; ";
    const on =
      base + "background: #BB9A58; color: #231F20; border: 2px solid #BB9A58;";
    const off =
      base +
      "background: transparent; color: #FFFFFF; border: 2px solid rgba(255, 255, 255, 0.45);";
    const set = (s) => () => this.setState({ size: s });
    const ht = this.state.homeType;
    const hon = this.state.homesOn;
    const dots = [];
    for (let i = 0; i < 100; i++) {
      const type = i < 40 ? 1 : i < 80 ? 2 : 3;
      let st =
        "display: block; aspect-ratio: 1; border-radius: 50%; box-sizing: border-box; ";
      if (type === 1) st += "background: #BB9A58;";
      else if (type === 2) st += "background: #FFFFFF;";
      else st += "border: 3px solid #BB9A58;";
      const dim = ht && ht !== type;
      st +=
        " transition: transform .5s cubic-bezier(.3,1.5,.5,1) " +
        (hon && !ht ? i * 14 : 0) +
        "ms, opacity .4s ease; transform: scale(" +
        (hon ? (ht === type ? 1.12 : 1) : 0) +
        "); opacity: " +
        (hon ? (dim ? 0.15 : 1) : 0) +
        ";";
      dots.push({ s: st });
    }
    const places = [
      {
        n: 1,
        x: 70.4,
        y: 12.5,
        title: "Three Low-Rise Residential Towers",
        img: "/assets/living-room-private-garden.jpg",
        pos: "50% 60%",
        alt: "A bright living room with glass doors open to a private garden",
        caption: "100 planned private residences.",
      },
      {
        n: 2,
        x: 18.6,
        y: 13.5,
        title: "The Clubhouse",
        img: "/assets/club-library-reading.jpg",
        pos: "50% 40%",
        alt: "A resident reading the newspaper in the club library",
        caption:
          "About 68,700 sq. ft. of wellness, leisure, dining and gathering spaces.",
      },
      {
        n: 3,
        x: 20.7,
        y: 42,
        title: "Lotus Pond & Yoga Pavilion",
        img: "/assets/pranayama-garden-deck.jpg",
        pos: "50% 55%",
        alt: "A resident practising pranayama on a garden deck",
        caption: "Spend a little time outdoors, your way.",
      },
      {
        n: 4,
        x: 79,
        y: 70,
        title: "Water Body & Cabanas",
        img: "/assets/lotus-pond-cabanas.jpg",
        pos: "50% 50%",
        alt: "White cabanas beside a lotus pond, with lavender and hydrangeas in front",
        caption: "Find your favourite place to pause.",
      },
      {
        n: 5,
        x: 91,
        y: 30,
        title: "Grand Temple",
        img: "/assets/evening-aarti.jpg",
        pos: "62% 55%",
        alt: "A woman performing evening aarti with a brass lamp",
        caption: "A place for reflection and familiar rituals.",
      },
      {
        n: 6,
        x: 20.7,
        y: 69,
        title: "Sports & Recreation",
        img: "/assets/pickleball-courts-a.jpg",
        pos: "40% 55%",
        alt: "A resident playing pickleball on the estate courts",
        caption: "From pickleball to a putting green, make room for play.",
      },
      {
        n: 7,
        x: 65.6,
        y: 38.5,
        title: "Amphitheatre & Party Lawn",
        img: "/assets/amphitheatre-performance.jpg",
        pos: "50% 60%",
        alt: "Residents enjoying a sitar and tabla performance at the amphitheatre",
        caption: "Moments are better when shared.",
      },
      {
        n: 8,
        x: 44,
        y: 40.5,
        title: "Herbal & Aromatic Gardens",
        img: "/assets/couple-flowering-garden-path.jpg",
        pos: "50% 60%",
        alt: "An older couple walking hand in hand along a flowering garden path",
        caption: "Take in the small details on a longer walk.",
      },
    ];
    const slideData = [
      {
        tab: "Gardens",
        num: "01",
        line: "Take the Longer Way Home.",
        img: "/assets/couple-garden-path-water.jpg",
        pos: "50% 45%",
        alt: "An older couple walking hand in hand along a garden path beside the water",
      },
      {
        tab: "The Club",
        num: "02",
        line: "There’s Always Another Favourite.",
        img: "/assets/clubhouse-pool-dusk.jpg",
        pos: "50% 60%",
        alt: "The clubhouse pool and jacuzzi at dusk",
      },
      {
        tab: "Wellness",
        num: "03",
        line: "Your Kind of Feeling Good.",
        img: "/assets/pranayama-garden-deck.jpg",
        pos: "50% 50%",
        alt: "A resident practising pranayama on a garden deck",
      },
      {
        tab: "Family",
        num: "04",
        line: "Make Time for Your People.",
        img: "/assets/grandmother-granddaughter-hug.jpg",
        pos: "40% 50%",
        alt: "A grandmother hugging her granddaughter as the family arrives",
      },
      {
        tab: "Home",
        num: "05",
        line: "Come Back to a Place That’s Yours.",
        img: "/assets/living-room-private-garden.jpg",
        pos: "50% 62%",
        alt: "A bright living room with glass doors open to a private garden",
      },
    ];
    const si = this.state.slide || 0;
    const run = !!this.state.run && !this.state.paused;
    const slides = slideData.map((d, i) => {
      const on = i === si;
      return Object.assign({}, d, {
        hidden: on ? "false" : "true",
        selected: on ? "true" : "false",
        go: () => this.goTo(i),
        imgStyle:
          "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: " +
          d.pos +
          "; display: block; z-index: " +
          (on ? 2 : 1) +
          "; clip-path: " +
          (on ? "inset(0 0 0 0)" : "inset(0 100% 0 0)") +
          "; transform: scale(" +
          (on ? 1.08 : 1) +
          "); transition: " +
          (on
            ? "clip-path 1.2s cubic-bezier(.65, 0, .25, 1), transform 8s linear"
            : "clip-path 0s linear 1.25s, transform 0s linear 1.25s") +
          ";",
        pillStyle:
          "grid-area: 1 / 1; margin: 0; padding: 10px 18px; border-radius: 999px; background: rgba(255, 255, 255, 0.95); color: #194339; font-size: 0.8em; line-height: 1.35; text-align: center; transition: opacity .8s ease .4s, transform .8s ease .4s; opacity: " +
          (on ? 1 : 0) +
          "; transform: translateY(" +
          (on ? 0 : 10) +
          "px);",
        cardStyle:
          "grid-area: 1 / 1; padding: 20px 22px 22px; background: #FFFFFF; border-radius: 16px; box-shadow: 0 18px 40px rgba(16, 48, 42, 0.3); transition: opacity .7s ease .6s, transform .7s ease .6s; opacity: " +
          (on ? 1 : 0) +
          "; transform: translateX(" +
          (on ? 0 : -16) +
          "px); pointer-events: " +
          (on ? "auto" : "none") +
          ";",
        capStyle:
          "grid-area: 1 / 1; transition: opacity .7s ease .5s, transform .7s ease .5s; opacity: " +
          (on ? 1 : 0) +
          "; transform: translateY(" +
          (on ? 0 : 10) +
          "px);",
        tabStyle:
          "display: block; width: 100%; min-width: 0; min-height: 48px; padding: 8px 0 0; border: 0; background: transparent; text-align: left; font-family: inherit; font-size: 0.78em; letter-spacing: 0.04em; font-weight: " +
          (on ? 700 : 500) +
          "; color: " +
          (on ? "#FFFFFF" : "rgba(255, 255, 255, 0.72)") +
          "; cursor: pointer; transition: color .4s ease;",
        thumbStyle:
          "display: block; width: 100%; min-width: 0; padding: 0; border: 0; background: transparent; text-align: center; font-family: inherit; font-size: 0.72em; font-weight: " +
          (on ? 700 : 500) +
          "; color: " +
          (on ? "#BB9A58" : "#D6E2DE") +
          "; cursor: pointer; transition: transform .5s ease; transform: translateY(" +
          (on ? -4 : 0) +
          "px);",
        thumbFrame:
          "display: block; aspect-ratio: 4 / 5; border-radius: 999px 999px 0 0; overflow: hidden; background: #3C4A45; transition: opacity .5s ease, box-shadow .5s ease; opacity: " +
          (on ? 1 : 0.5) +
          "; box-shadow: " +
          (on ? "0 12px 24px rgba(0, 0, 0, 0.35)" : "none") +
          ";",
        thumbImg:
          "width: 100%; height: 100%; object-fit: cover; object-position: " +
          d.pos +
          "; display: block;",
        barStyle:
          "display: block; height: 100%; background: #BB9A58; width: " +
          (on ? (run ? "100%" : this.state.paused ? "100%" : "0%") : "0%") +
          "; transition: " +
          (on && run ? "width 6.5s linear" : "none") +
          ";",
      });
    });
    const cur = this.state.place;
    const active = places.find((q) => q.n === cur) || null;
    // Keep the last place around so the preview card can fade out smoothly.
    if (active) this.lastPlace = active;
    const shown = active || this.lastPlace || null;
    const pinBase =
      "position: absolute; transform: translate(-50%, -50%); width: 2.3em; height: 2.3em; padding: 0; border-radius: 50%; font-family: inherit; font-size: 0.9em; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background-color .2s, color .2s; ";
    const rowBase =
      "display: flex; align-items: center; gap: 18px; width: 100%; min-height: 64px; padding: 16px 0; border: 0; background: transparent; font-family: inherit; font-size: 0.9em; text-align: left; cursor: pointer; ";
    const numBase =
      "flex: 0 0 30px; height: 30px; border-radius: 50%; color: #231F20; font-weight: 700; font-size: 0.85em; display: flex; align-items: center; justify-content: center; ";
    const placeList = places.map((q) => {
      const on = q.n === cur;
      return Object.assign({}, q, {
        label: q.n + ". " + q.title,
        pressed: on ? "true" : "false",
        show: () => {
          clearTimeout(this.placeTimer);
          this.setState({ place: q.n });
        },
        // Hover intent: a short delay so passing over pins doesn't flicker.
        hover: () => {
          clearTimeout(this.placeTimer);
          this.placeTimer = setTimeout(
            () => this.setState({ place: q.n }),
            this.state.place ? 140 : 60,
          );
        },
        imgStyle:
          "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: " +
          q.pos +
          "; display: block; transition: opacity .6s ease, transform 1.2s cubic-bezier(.2,.7,.2,1); opacity: " +
          (shown && shown.n === q.n ? "1" : "0") +
          "; transform: scale(" +
          (shown && shown.n === q.n ? "1" : "1.06") +
          ");",
        pinStyle:
          pinBase +
          "left: " +
          q.x +
          "%; top: " +
          q.y +
          "%; " +
          (on
            ? "background: #194339; color: #CDB27A; border: 3px solid #BB9A58; box-shadow: 0 0 0 6px rgba(187, 154, 88, 0.45);"
            : "background: #BB9A58; color: #231F20; border: 3px solid #FFFFFF; box-shadow: 0 2px 8px rgba(16, 48, 42, 0.45);"),
        rowStyle:
          rowBase +
          (on
            ? "color: #CDB27A; font-weight: 700;"
            : "color: #FFFFFF; font-weight: 400;"),
        numStyle:
          numBase + (on ? "background: #FFFFFF;" : "background: #BB9A58;"),
      });
    });
    // Fixed origin + translate so moving between pins glides instead of jumping.
    const zs = 1.45;
    const zoomStyle =
      "transform-origin: 0 0; will-change: transform; transition: transform 1.1s cubic-bezier(.22,.61,.36,1); " +
      (active
        ? "transform: translate(" +
          ((1 - zs) * active.x).toFixed(3) +
          "%, " +
          ((1 - zs) * active.y).toFixed(3) +
          "%) scale(" +
          zs +
          ");"
        : "transform: translate(0%, 0%) scale(1);");
    // The preview card sits right beside the hovered number and glides between pins.
    let cardStyle =
      "position: absolute; z-index: 3; width: min(44%, 280px); padding: 12px 14px 16px; background: #FFFFFF; border-radius: 14px; box-shadow: 0 14px 34px rgba(0, 0, 0, 0.35); ";
    // New key each time the preview opens, so it fades in at the hovered pin
    // instead of sliding over from wherever it was last shown.
    if (active && !this.placeOpen) this.openId = (this.openId || 0) + 1;
    this.placeOpen = !!active;
    const cardKey = "card" + (this.openId || 0);
    if (shown) {
      const leftSide = shown.x > 50;
      cardStyle +=
        "left: calc(" +
        shown.x +
        "% " +
        (leftSide ? "- 40px" : "+ 40px") +
        "); top: " +
        shown.y +
        "%; translate: " +
        (leftSide ? "-100%" : "0%") +
        " -" +
        shown.y +
        "%; ";
    }
    const cardMove =
      "left .7s cubic-bezier(.22,.61,.36,1), top .7s cubic-bezier(.22,.61,.36,1), translate .7s cubic-bezier(.22,.61,.36,1)";
    cardStyle += active
      ? "opacity: 1; transform: none; visibility: visible; transition: opacity .45s ease, transform .55s cubic-bezier(.2,.7,.2,1), " +
        cardMove +
        ";"
      : "opacity: 0; transform: translateY(10px) scale(.98); visibility: hidden; pointer-events: none; transition: opacity .35s ease, transform .35s ease, visibility 0s linear .35s;";
    const statDefs = [
      [20, "Acres", "Estate setting"],
      [3.6, "Acres", "Residential community"],
      [100, "", "Planned residences"],
      [3, "", "Ground-plus-four-floor towers"],
      [68700, "Sq. Ft.", "Planned clubhouse"],
    ];
    const sp = this.state.statsP;
    const stats = statDefs.map((d) => ({
      v:
        d[0] % 1
          ? (d[0] * sp).toFixed(1)
          : Math.round(d[0] * sp).toLocaleString("en-IN"),
      unit: d[1],
      label: d[2],
    }));
    const sunPts = [
      [12.5, 33.9, "#CDB27A"],
      [37.5, 3.2, "#D3BB86"],
      [62.5, 3.2, "#BB9A58"],
      [87.5, 33.9, "#A5864A"],
    ];
    const sv = sunPts[this.state.sun] || sunPts[0];
    const sunStyle =
      "position: absolute; left: " +
      sv[0] +
      "%; top: " +
      sv[1] +
      "%; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; background: " +
      sv[2] +
      "; box-shadow: 0 0 0 10px rgba(187, 154, 88, 0.18), 0 0 36px 12px rgba(187, 154, 88, 0.35); transition: left 1.3s cubic-bezier(.4,0,.2,1), top 1.3s cubic-bezier(.4,0,.2,1), background-color 1.3s ease;";
    const dayBar = (i) =>
      "display: flex; align-items: center; justify-content: center; gap: 14px; padding-bottom: 14px; transition: border-color .6s ease; border-bottom: 3px solid " +
      (this.state.sun === i ? "#BB9A58" : "#194339") +
      ";";
    const dayHover = (i) => () => {
      this.dayTouched = true;
      this.setState({ sun: i });
    };
    const cstep = this.state.careStep;
    const cs = (i) =>
      "width: 56px; height: 56px; border-radius: 50%; font-family: var(--font-heading), Georgia, serif; font-size: 1.3em; display: flex; align-items: center; justify-content: center; transition: background-color .5s ease, color .5s ease, box-shadow .5s ease; " +
      (cstep >= i
        ? "background: #BB9A58; color: #231F20; box-shadow: 0 0 0 8px rgba(187, 154, 88, 0.28);"
        : "background: #194339; color: #CDB27A; box-shadow: 0 0 0 0 rgba(187, 154, 88, 0);");
    const cl = (i) =>
      "display: block; width: 100%; background: #A5864A; transition: height 1.1s ease; height: " +
      (cstep > i ? "100%" : "0%") +
      ";";
    const spotDefs = [
      [1, 7, 55, "Grab Rails", "Support at practical touchpoints."],
      [
        2,
        22,
        78,
        "Wheelchair-Friendly Planning",
        "Community spaces considered for everyday movement.",
      ],
      [
        3,
        60,
        46,
        "Selected Garden Apartments",
        "Ground-floor homes with private garden areas are planned.",
      ],
      [
        4,
        40,
        92,
        "Skid-Resistant Tiles",
        "An everyday detail chosen with care.",
      ],
    ];
    const spotOn = this.state.spot;
    const spots = spotDefs.map((d) => {
      const on = spotOn === d[0];
      return {
        n: d[0],
        label: d[3],
        desc: d[4],
        pressed: on ? "true" : "false",
        show: () => this.setState({ spot: d[0] }),
        rowStyle:
          "display: flex; align-items: flex-start; gap: 14px; width: 100%; min-height: 52px; padding: 12px 0; border: 0; background: transparent; font-family: inherit; font-size: 0.95em; text-align: left; color: #194339; cursor: pointer; font-weight: " +
          (on ? 700 : 400) +
          ";",
        numStyle:
          "flex: 0 0 32px; height: 32px; border-radius: 50%; font-weight: 700; font-size: 0.85em; display: flex; align-items: center; justify-content: center; transition: background-color .3s; " +
          (on
            ? "background: #194339; color: #CDB27A;"
            : "background: #BB9A58; color: #231F20;"),
        dotStyle:
          "position: absolute; left: " +
          d[1] +
          "%; top: " +
          d[2] +
          "%; transform: translate(-50%, -50%) scale(" +
          (on ? 1.25 : 1) +
          "); width: 38px; height: 38px; border-radius: 50%; font-weight: 700; font-size: 0.85em; display: flex; align-items: center; justify-content: center; transition: transform .35s ease, background-color .3s; " +
          (on
            ? "background: #194339; color: #CDB27A; border: 3px solid #BB9A58;"
            : "background: #BB9A58; color: #231F20; border: 3px solid #FFFFFF;"),
      };
    });
    const sd = spotDefs.find((d) => d[0] === spotOn);
    const spotTip = sd
      ? {
          label: sd[3],
          style:
            "position: absolute; left: " +
            Math.min(Math.max(sd[1], 22), 78) +
            "%; top: " +
            sd[2] +
            "%; transform: translate(-50%, calc(-100% - 30px)); padding: 10px 16px; border-radius: 12px; background: #FFFFFF; color: #194339; font-size: 0.82em; font-weight: 700; white-space: nowrap; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3); animation: fadein .3s ease;",
        }
      : { label: "", style: "" };
    const gDefs = [
      [
        "Walking Track",
        "/assets/couple-garden-path-water.jpg",
        "50% 45%",
        "An older couple walking hand in hand along a garden path beside the water",
        "Take your time. There’s plenty to notice.",
      ],
      [
        "Lotus Pond",
        "/assets/lotus-pond-cabanas.jpg",
        "50% 60%",
        "Water lilies in a still pond, with lavender and hydrangeas in front",
        "Stay as long as you’d like.",
      ],
      [
        "Water Body & Cabanas",
        "/assets/cabanas-reflecting-pool.jpg",
        "50% 50%",
        "Curtained cabanas and fire pits around a reflecting pool",
        "A place to sit, pause and take in the view.",
      ],
      [
        "Gazebos & Pergolas",
        "/assets/pavilion-lotus-pond-sunrise.jpg",
        "50% 50%",
        "A wooden pavilion beside the lotus pond at sunrise",
        "Another little spot worth finding.",
      ],
      [
        "Outdoor Fitness",
        "/assets/pickleball-courts-a.jpg",
        "40% 55%",
        "A resident playing pickleball on the estate courts",
        "Movement, when the mood strikes.",
      ],
    ];
    const gN = gDefs.length;
    const gs = this.state.gStep || 0;
    const gStops = gDefs.map((d, i) => {
      const k = (i - gs + gN) % gN;
      const on = k === 0;
      const s = i % 2 ? 1 : -1;
      const X = [0, 30, 34, 37][k] || 0,
        Y = [0, 6, 10, 13][k] || 0,
        Z = [0, 420, 840, 1260][k] || 0;
      let tf, op, zi;
      if (k === gN - 1) {
        tf = "translate3d(0, 8%, 640px) rotateY(0deg)";
        op = 0;
        zi = 11;
      } else {
        tf =
          "translate3d(" +
          s * X +
          "%, " +
          -Y +
          "%, " +
          -Z +
          "px) rotateY(" +
          (k ? -s * 14 : 0) +
          "deg)";
        op = [1, 0.9, 0.6, 0.32][k];
        zi = 10 - k;
      }
      return {
        name: d[0],
        img: d[1],
        alt: d[3],
        line: d[4],
        num: "0" + (i + 1),
        hidden: on ? "false" : "true",
        pressed: on ? "true" : "false",
        go: () => this.setState({ gStep: i }),
        cardStyle:
          "transform: " +
          tf +
          "; opacity: " +
          op +
          "; z-index: " +
          zi +
          "; pointer-events: " +
          (on ? "auto" : "none") +
          ";",
        imgStyle:
          "width: 100%; height: 100%; object-fit: cover; object-position: " +
          d[2] +
          "; display: block; transition: transform 6s linear; transform: scale(" +
          (on ? 1.08 : 1) +
          ");",
        labelStyle:
          "position: absolute; left: clamp(14px, 3%, 28px); bottom: -30px; max-width: min(360px, 82%); padding: 14px 20px 16px; border-radius: 14px; background: #FFFFFF; box-shadow: 0 16px 34px rgba(16, 48, 42, 0.25); transform-origin: 0 100%; transition: opacity .5s ease " +
          (on ? ".8s" : "0s") +
          ", transform .7s cubic-bezier(.3, 1.6, .5, 1) " +
          (on ? ".8s" : "0s") +
          "; opacity: " +
          (on ? 1 : 0) +
          "; transform: scale(" +
          (on ? 1 : 0.8) +
          ") translateY(" +
          (on ? 0 : 12) +
          "px);",
        dotBtn:
          "position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; min-width: 0; min-height: 64px; padding: 12px 4px 0; border: 0; background: transparent; font-family: inherit; font-size: 0.78em; line-height: 1.3; text-align: center; cursor: pointer; transition: color .3s ease; color: " +
          (on ? "#194339" : "#56625E") +
          "; font-weight: " +
          (on ? 700 : 500) +
          ";",
        dot:
          "display: block; box-sizing: border-box; width: " +
          (on ? 20 : 12) +
          "px; height: " +
          (on ? 20 : 12) +
          "px; border-radius: 50%; border: 2px solid " +
          (on ? "#BB9A58" : "#A5864A") +
          "; background: " +
          (on ? "#BB9A58" : "#FFFFFF") +
          "; box-shadow: " +
          (on ? "0 0 0 6px rgba(187, 154, 88, 0.25)" : "none") +
          "; transition: all .4s ease;",
      };
    });
    const galDefs = [
      [
        "The Estate",
        "/assets/couple-garden-path-water.jpg",
        "50% 45%",
        "An older couple walking hand in hand along a garden path beside the water",
      ],
      [
        "The Estate",
        "/assets/cabanas-reflecting-pool.jpg",
        "50% 50%",
        "Curtained cabanas and fire pits around a reflecting pool",
      ],
      [
        "Homes",
        "/assets/living-room-private-garden.jpg",
        "50% 55%",
        "A bright living room with glass doors open to a private garden",
      ],
      [
        "Homes",
        "/assets/grandmother-granddaughter-hug.jpg",
        "45% 50%",
        "A grandmother hugging her granddaughter outside the residences",
      ],
      [
        "Clubhouse",
        "/assets/clubhouse-pool-dusk.jpg",
        "50% 60%",
        "The clubhouse pool and jacuzzi at dusk",
      ],
      [
        "Clubhouse",
        "/assets/club-library-reading.jpg",
        "50% 40%",
        "A resident reading the newspaper in the club library",
      ],
      [
        "Wellness",
        "/assets/pranayama-garden-deck.jpg",
        "50% 50%",
        "A resident practising pranayama on a garden deck",
      ],
      [
        "Wellness",
        "/assets/doctor-resident-poolside.jpg",
        "50% 50%",
        "A doctor chatting with a resident beside the pool",
      ],
      [
        "Gardens",
        "/assets/couple-flowering-garden-path.jpg",
        "50% 60%",
        "An older couple walking hand in hand along a flowering garden path",
      ],
      [
        "Gardens",
        "/assets/lotus-pond-cabanas.jpg",
        "50% 60%",
        "Cabanas beside a lotus pond, with lavender and hydrangeas in front",
      ],
      [
        "Gathering Spaces",
        "/assets/amphitheatre-performance.jpg",
        "50% 55%",
        "Residents enjoying a sitar and tabla performance at the amphitheatre",
      ],
      [
        "Gathering Spaces",
        "/assets/friends-dining-table.jpg",
        "50% 50%",
        "Four friends laughing over a meal at a round dining table",
      ],
    ];
    const galNames = [
      "All",
      "The Estate",
      "Homes",
      "Clubhouse",
      "Wellness",
      "Gardens",
      "Gathering Spaces",
    ];
    const gf = this.state.galFilter || "All";
    const galFilters = galNames.map((n) => {
      const on = n === gf;
      return {
        name: n,
        pressed: on ? "true" : "false",
        go: () => this.setState({ galFilter: n }),
        style:
          "min-height: 44px; padding: 0 20px; border-radius: 999px; font-family: inherit; font-size: 0.86em; font-weight: 700; cursor: pointer; transition: background-color .3s, color .3s; " +
          (on
            ? "background: #BB9A58; color: #231F20; border: 2px solid #BB9A58;"
            : "background: transparent; color: #FFFFFF; border: 2px solid rgba(255, 255, 255, 0.45);"),
      };
    });
    const galItems = galDefs
      .filter((d) => gf === "All" || d[0] === gf)
      .map((d) => ({
        cat: d[0],
        img: d[1],
        alt: d[3],
        imgStyle:
          "width: 100%; height: 100%; object-fit: cover; object-position: " +
          d[2] +
          "; display: block;",
      }));
    const clubDefs = [
      [
        "Unwind",
        "/assets/clubhouse-pool-dusk.jpg",
        "50% 60%",
        "The clubhouse pool and jacuzzi at dusk",
        "",
        [
          "Spa",
          "Ayurveda wellness",
          "Panchakarma",
          "Pool",
          "Jacuzzi",
          "Yoga and meditation",
        ],
      ],
      [
        "Keep Playing",
        "/assets/pickleball-courts-b.jpg",
        "35% 50%",
        "A resident playing pickleball on the estate courts",
        "",
        ["Squash", "Billiards", "Cards", "Carrom", "Table tennis and more"],
      ],
      [
        "Come Together",
        "/assets/friends-dining-table.jpg",
        "50% 55%",
        "Four friends laughing over a meal at a round dining table",
        "",
        [
          "Community restaurant",
          "Bar lounge",
          "Banquet halls",
          "Gathering areas",
        ],
      ],
      [
        "Follow Your Curiosity",
        "/assets/club-library-reading.jpg",
        "50% 40%",
        "A resident reading the newspaper in the club library",
        "",
        ["Library", "Music room", "Art-and-craft room", "Mini-theatre lounge"],
      ],
      [
        "Everyday Ease",
        "/assets/cabanas-reflecting-pool.jpg",
        "50% 50%",
        "Curtained cabanas and lounge seating around a reflecting pool",
        "",
        [
          "Concierge",
          "Bill-payment assistance",
          "Mini mart",
          "Salons",
          "Other planned conveniences",
        ],
      ],
    ];
    const cc = this.state.clubCat || 0;
    const clubCats = clubDefs.map((d, i) => {
      const on = i === cc;
      return {
        name: d[0],
        img: d[1],
        alt: d[3],
        count: (d[5].length < 10 ? "0" : "") + d[5].length,
        hidden: on ? "false" : "true",
        pressed: on ? "true" : "false",
        show: () => this.setState({ clubCat: i }),
        imgStyle:
          "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: " +
          d[2] +
          "; display: block; transition: opacity .7s ease, transform 1.2s ease; opacity: " +
          (on ? 1 : 0) +
          "; transform: scale(" +
          (on ? 1 : 1.04) +
          ");",
        tabStyle:
          "display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; min-height: 64px; padding: 10px 0; border: 0; border-top: 1px solid #D5C7A8; background: transparent; font-family: inherit; text-align: left; cursor: pointer; transition: color .3s ease; color: " +
          (on ? "#194339" : "#56625E") +
          ";",
        dotStyle:
          "flex: 0 0 auto; width: " +
          (on ? 10 : 0) +
          "px; height: 10px; border-radius: 50%; background: #BB9A58; transition: width .3s ease;",
      };
    });
    const clubItems = clubDefs[cc][5].map((t) => ({ t: t }));
    const clubCaption = clubDefs[cc][4];
    const typeDefs = [
      [
        1,
        "1 BHK",
        "background: #BB9A58;",
        "1 BHK",
        "40 planned homes",
        "Just the Right Space for Your Rhythm.",
        "Your favourite routines, your own quiet corners and a home that’s comfortably yours.",
      ],
      [
        2,
        "2 BHK",
        "background: #FFFFFF; box-shadow: inset 0 0 0 1px #D5C7A8;",
        "2 BHK",
        "40 planned homes",
        "Room for What Matters to You.",
        "A space for shared moments without giving up time for yourself.",
      ],
      [
        3,
        "3 BHK",
        "border: 3px solid #BB9A58;",
        "3 BHK",
        "20 planned homes",
        "More Room for Every Side of Life.",
        "For visiting family, interests old and new, and plans that keep growing.",
      ],
    ];
    const homeTypes = typeDefs.map((d) => {
      const on = ht === d[0];
      return {
        label: d[1],
        pressed: on ? "true" : "false",
        name: d[3],
        count: d[4],
        headline: d[5],
        desc: d[6],
        size: "[TBC]",
        price: "On request",
        enqLabel: "Enquire about a " + d[3] + " home",
        planLabel: "See the " + d[3] + " floor plan",
        cardStyle:
          "padding: 28px; border-radius: 18px; background: #FFFFFF; color: #194339; transition: transform .35s ease, box-shadow .35s ease; transform: translateY(" +
          (on ? -6 : 0) +
          "px); box-shadow: " +
          (on
            ? "0 0 0 3px #BB9A58, 0 24px 44px rgba(0, 0, 0, 0.35)"
            : "0 14px 30px rgba(0, 0, 0, 0.22)") +
          ";",
        show: () => this.setState({ homeType: d[0] }),
        swatch:
          "width: 18px; height: 18px; border-radius: 50%; box-sizing: border-box; " +
          d[2],
        btnStyle:
          "display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 14px; border-radius: 999px; font-family: inherit; font-size: 0.9em; cursor: pointer; transition: background-color .3s; color: #FFFFFF; " +
          (on
            ? "background: rgba(187, 154, 88, 0.22); border: 1px solid #BB9A58; font-weight: 700;"
            : "background: transparent; border: 1px solid rgba(187, 154, 88, 0.35); font-weight: 500;"),
      };
    });
    const vf = this.state.visitFor;
    return {
      stats: stats,
      sunStyle: sunStyle,
      dayBar0: dayBar(0),
      dayBar1: dayBar(1),
      dayBar2: dayBar(2),
      dayBar3: dayBar(3),
      dayHover0: dayHover(0),
      dayHover1: dayHover(1),
      dayHover2: dayHover(2),
      dayHover3: dayHover(3),
      cs1: cs(1),
      cs2: cs(2),
      cs3: cs(3),
      cs4: cs(4),
      cl1: cl(1),
      cl2: cl(2),
      cl3: cl(3),
      replayCare: () => {
        if (this.reduce) return;
        this.timers.forEach((t) => clearTimeout(t));
        this.timers = [];
        this.playCare();
      },
      spots: spots,
      hasSpot: !!sd,
      spotTip: spotTip,
      clearSpot: () => this.setState({ spot: null }),
      homeTypes: homeTypes,
      clearType: () => this.setState({ homeType: null }),
      galFilters: galFilters,
      galItems: galItems,
      clubCats: clubCats,
      clubItems: clubItems,
      clubCaption: clubCaption,
      hasClubCaption: !!clubCaption,
      gStops: gStops,
      gMove: this.gMove,
      gLeave: this.gLeave,
      bindGStage: this.bindGStage,
      gPauseLabel: this.state.gPaused
        ? "Play the garden walk"
        : "Pause the garden walk",
      gPauseIcon: this.state.gPaused
        ? "M8 5v14l11-7z"
        : "M7 5h4v14H7zM13 5h4v14h-4z",
      toggleG: () => this.setState({ gPaused: !this.state.gPaused }),
      bindStats: this.bindStats,
      bindDay: this.bindDay,
      bindCare: this.bindCare,
      bindHomes: this.bindHomes,
      bindBird: this.bindBird,
      birdMove: this.birdMove,
      birdLeave: this.birdLeave,
      pickSelf: () => this.setState({ visitFor: "self" }),
      pickParents: () => this.setState({ visitFor: "parents" }),
      pickFamily: () => this.setState({ visitFor: "family" }),
      visitBtn:
        vf === "self"
          ? "Book my private visit"
          : vf === "parents"
            ? "Book a visit for my parents"
            : "Book a private visit",
      places: placeList,
      active: shown
        ? Object.assign({}, shown, { label: "Preview: " + shown.title })
        : {
            title: "",
            caption: "",
            img: "",
            alt: "",
            pos: "50% 50%",
            label: "",
          },
      hasActive: !!active,
      hasShown: !!shown,
      shownN: shown ? shown.n : 0,
      cardKey: cardKey,
      noActive: !active,
      slides: slides,
      togglePause: () => this.togglePause(),
      counter: "0" + (si + 1),
      prevSlide: () => this.goTo((si + 4) % 5),
      nextSlide: () => this.goTo((si + 1) % 5),
      pauseLabel: this.state.paused
        ? "Play the slideshow"
        : "Pause the slideshow",
      pauseIcon: this.state.paused
        ? "M8 5v14l11-7z"
        : "M7 5h4v14H7zM13 5h4v14h-4z",
      clearPlace: () => {
        clearTimeout(this.placeTimer);
        this.setState({ place: null });
      },
      zoomStyle: zoomStyle,
      cardStyle: cardStyle,
      basePx: px,
      setA: set("normal"),
      setB: set("larger"),
      setC: set("largest"),
      styleA: (size === "normal" ? on : off) + " font-size: 15px;",
      styleB: (size === "larger" ? on : off) + " font-size: 17px;",
      styleC: (size === "largest" ? on : off) + " font-size: 19px;",
      pressedA: size === "normal" ? "true" : "false",
      pressedB: size === "larger" ? "true" : "false",
      pressedC: size === "largest" ? "true" : "false",
      dots,
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="page"
        style={{
          fontFamily: "var(--font-body), 'Segoe UI', system-ui, sans-serif",
          "--base-px": v.basePx,
          lineHeight: 1.6,
          color: "#231F20",
          background: "#FFFFFF",
          overflowX: "clip",
          position: "relative",
        }}
        onMouseMove={v.birdMove}
        onMouseLeave={v.birdLeave}
      >
        <ScrollAnimations />
        <Header v={v} />
        <Hero v={v} />
        <ProjectInfo />
        <Estate v={v} />
        <DayAtSvavass v={v} />
        <Care v={v} />
        <Residences v={v} />
        <Homes v={v} />
        <Pricing />
        <Clubhouse v={v} />
        <Amenities />
        <Gardens v={v} />
        <Location />
        <Gallery v={v} />
        <About />
        <Visit />
        <WhySvavass />
        <Rera />
        <Questions />
        <Contact />
        <Footer />
        <div ref={v.bindBird} className="follower" aria-hidden="true">
          <img src="/assets/bird.svg" alt="" />
        </div>
      </div>
    );
  }
}
