(function () {
  "use strict";
  const qs = (s, c = document) => c.querySelector(s);
  const qsa = (s, c = document) => [...c.querySelectorAll(s)];
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = window.matchMedia("(pointer: fine)").matches;
  const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

  if (!hasGSAP) {
    const i = qs("#intro");
    if (i) i.remove();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out" });

  /* Theme Toggle Engine */
  const themeToggle = qs("#themeToggle");
  const themeLabel = qs("#themeLabel");
  const themeIconPath = qs("#themeIconPath");

  const SUN_PATH =
    "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z";
  const MOON_PATH = "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z";

  function applyTheme(target) {
    document.documentElement.setAttribute("data-theme", target);
    localStorage.setItem("theme", target);
    if (target === "dark") {
      themeLabel.textContent = "LIGHT";
      themeIconPath.setAttribute("d", SUN_PATH);
    } else {
      themeLabel.textContent = "DARK";
      themeIconPath.setAttribute("d", MOON_PATH);
    }
  }

  const currentTheme = localStorage.getItem("theme") || "dark";
  applyTheme(currentTheme);

  themeToggle.addEventListener("click", () => {
    const active = document.documentElement.getAttribute("data-theme");
    applyTheme(active === "dark" ? "light" : "dark");
  });

  const EXP = [
    {
      t: "Developed a role-based IT support system",
      d: "Built with Django, DRF, React and PostgreSQL — featuring isolated views per authenticated role.",
      tags: ["Django", "DRF", "React", "PostgreSQL"],
    },
    {
      t: "Implemented JWT authentication",
      d: "Configured secure token-based user sessions across Admin, Employee and Technician users.",
      tags: ["JWT", "Auth"],
    },
    {
      t: "Built ticket management",
      d: "Handled ticket dispatch, SLA tracking, status transitions, email notices and confirmations.",
      tags: ["SLA", "SMTP", "Workflow"],
    },
    {
      t: "Integrated PostgreSQL via Django ORM",
      d: "Maintained data integrity, relational queries and migrations across models.",
      tags: ["PostgreSQL", "ORM"],
    },
    {
      t: "Connected React with Django REST APIs",
      d: "Asynchronous state updates driven by Axios into responsive components.",
      tags: ["Axios", "REST", "Bootstrap"],
    },
    {
      t: "Shipped the support feature set",
      d: "Email notifications, feedback, knowledge base, dashboard analytics and PDF reports.",
      tags: ["Analytics", "PDF", "FAQ"],
    },
    {
      t: "Tested API endpoints & workflows",
      d: "Verified endpoint performance and payload validation with Postman.",
      tags: ["Postman", "Debugging", "QA"],
    },
  ];

  /* Complete 15 Tech items with Official Crisp SVG Icons */
  const TECH = [
    {
      id: "python",
      name: "Python",
      tier: 1,
      cat: "Language",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      desc: "Primary language for backend logic — powering Django applications and data processing.",
      rel: ["django", "drf", "postgresql", "node"],
    },
    {
      id: "react",
      name: "React.js",
      tier: 1,
      cat: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      desc: "Interactive UI dashboards, state hydration and ticket components connected via Axios.",
      rel: ["javascript", "drf", "tailwind"],
    },
    {
      id: "django",
      name: "Django",
      tier: 1,
      cat: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
      desc: "Core framework driving the IT Service Desk — handling ORM, sessions and application logic.",
      rel: ["python", "drf", "postgresql"],
    },
    {
      id: "drf",
      name: "Django REST Framework",
      tier: 2,
      serif: true,
      cat: "API Layer",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      desc: "Serializes complex data models into secure REST endpoints consumed by React.",
      rel: ["django", "react", "postman"],
    },
    {
      id: "javascript",
      name: "JavaScript",
      tier: 2,
      cat: "Language",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      desc: "Underlying client-side language enabling dynamic SPAs and asynchronous UI updates.",
      rel: ["react", "node", "html5"],
    },
    {
      id: "postgresql",
      name: "PostgreSQL",
      tier: 2,
      cat: "Database",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      desc: "ACID-compliant relational database engine managing data models via Django ORM.",
      rel: ["django", "python", "mongodb"],
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      tier: 2,
      cat: "Style",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      desc: "Utility styling framework for disciplined layout systems.",
      rel: ["css3", "react"],
    },
    {
      id: "node",
      name: "Node.js",
      tier: 2,
      cat: "Runtime",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      desc: "Server-side JavaScript runtime expanding tooling and full-stack horizons.",
      rel: ["javascript", "mongodb"],
    },
    {
      id: "bootstrap",
      name: "Bootstrap",
      tier: 2,
      cat: "UI Kit",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      desc: "Rapid responsive framework utilized across dashboard cards and control bars.",
      rel: ["css3", "html5"],
    },
    {
      id: "html5",
      name: "HTML5",
      tier: 3,
      cat: "Markup",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      desc: "Semantic document architecture built with accessibility in mind.",
      rel: ["css3", "javascript"],
    },
    {
      id: "css3",
      name: "CSS3",
      tier: 3,
      cat: "Style",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      desc: "Keyframe animations, Flexbox, CSS Grid layouts and custom properties.",
      rel: ["html5", "bootstrap", "tailwind"],
    },
    {
      id: "mongodb",
      name: "MongoDB",
      tier: 3,
      serif: true,
      cat: "Database",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      desc: "Document store experience for schema-less data requirements.",
      rel: ["postgresql", "node"],
    },
    {
      id: "github",
      name: "GitHub",
      tier: 3,
      cat: "Tool",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      desc: "Distributed version control, branches, PRs and code repositories.",
      rel: ["vscode"],
    },
    {
      id: "vscode",
      name: "VS Code",
      tier: 3,
      cat: "Tool",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      desc: "Primary development environment for Django and React engineering.",
      rel: ["github", "postman"],
    },
    {
      id: "postman",
      name: "Postman",
      tier: 3,
      cat: "Tool",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
      desc: "Comprehensive testing suite for mocking and debugging REST endpoints.",
      rel: ["drf"],
    },
  ];

  const TECH_NY = [
    -0.3, 0.2, -0.15, 0.35, -0.25, 0.15, -0.35, 0.25, -0.2, 0.3, -0.15,
    0.25, -0.3, 0.2, -0.25,
  ];

  function renderData() {
    qs("#expList").innerHTML = EXP.map(
      (e, i) => `
      <li class="exp-item"><h4><span>E.0${i + 1}</span>${e.t}</h4><p>${e.d}</p>
      <div class="exp-tags">${e.tags.map((t) => `<i>${t}</i>`).join("")}</div></li>`,
    ).join("");

    const wall = qs("#techWall");
    wall.innerHTML = TECH.map(
      (t, i) =>
        `<button type="button" class="tech t${t.tier}${t.serif ? " t-serif" : ""}" role="listitem" data-id="${t.id}" style="--ny:${TECH_NY[i]}em" aria-label="${t.name} — ${t.cat}">
          <span class="tech-icon-wrap"><img src="${t.icon}" alt="" class="tech-icon" loading="lazy" /></span>
          <span class="tech-label">${t.name}</span>
        </button>`,
    ).join("");
  }
  renderData();

  /* Smooth Scroll Setup (Lenis) */
  let lenis = null;
  if (!REDUCED && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  function goTo(target) {
    const el = typeof target === "string" ? qs(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.5 });
    else el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
  }
  qsa("[data-goto]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      goTo(a.dataset.goto);
    }),
  );
  qs("#toTop").addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
  });

  /* Dynamic Curved Glass Nav Morph */
  const navHolder = qs("#navHolder");
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 35) {
        navHolder.classList.add("scrolled");
      } else {
        navHolder.classList.remove("scrolled");
      }
    },
    { passive: true },
  );

  /* Custom Cursor */
  (function initCursor() {
    if (!FINE) return;
    document.body.classList.add("has-cursor");
    const cursor = qs(".cursor"),
      dot = qs(".cursor-dot"),
      ring = qs(".cursor-ring"),
      label = qs(".cursor-label");
    let mx = innerWidth / 2,
      my = innerHeight / 2,
      rx = mx,
      ry = my,
      dx = mx,
      dy = my;
    addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
    });
    addEventListener("mousedown", () => cursor.classList.add("is-down"));
    addEventListener("mouseup", () => cursor.classList.remove("is-down"));
    gsap.ticker.add(() => {
      dx += (mx - dx) * 0.55;
      dy += (my - dy) * 0.55;
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = `translate(${dx}px,${dy}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
    });
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor],a,button");
      let state = "default";
      if (t) {
        state = t.dataset.cursor || "link";
        if (
          state === "link" &&
          t.tagName === "A" &&
          (t.hostname !== location.hostname || t.target === "_blank")
        )
          state = "ext";
        if (state === "link" && t.classList.contains("magnetic"))
          state = "link";
      }
      cursor.classList.remove("is-link", "is-view", "is-ext", "is-scroll");
      label.textContent = state === "view" ? "VIEW" : state === "scroll" ? "SCROLL" : "";
      if (state !== "default") cursor.classList.add("is-" + state);
    });
    if (!REDUCED)
      qsa(".magnetic").forEach((el) => {
        const qx = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" }),
          qy = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
        el.addEventListener("mousemove", (e) => {
          const r = el.getBoundingClientRect();
          qx((e.clientX - r.left - r.width / 2) * 0.28);
          qy((e.clientY - r.top - r.height / 2) * 0.34);
        });
        el.addEventListener("mouseleave", () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,.45)" });
        });
      });
  })();

  /* Clean Professional Menu */
  const menu = qs("#menu"),
    menuBtn = qs("#menuBtn");
  let menuTl = null,
    menuOpen = false;
  if (!REDUCED) {
    menuTl = gsap
      .timeline({
        paused: true,
        onReverseComplete: () => {
          menu.classList.remove("open");
          menu.setAttribute("aria-hidden", "true");
        },
      })
      .fromTo(
        menu,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.75, ease: "power4.inOut" },
      )
      .from(".menu-item .mi-word > span", { yPercent: 120, duration: 0.75, stagger: 0.05 }, "-=0.35")
      .from(".menu-item .mi-num", { opacity: 0, x: -14, duration: 0.45, stagger: 0.05 }, "<0.04")
      .from(".menu-item .mi-tag", { opacity: 0, duration: 0.35, stagger: 0.04 }, "<0.18")
      .from(".menu-sidebar-info .ms-block", { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.45");
  }
  function setMenu(open) {
    menuOpen = open;
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (REDUCED) {
      menu.classList.toggle("open", open);
      menu.setAttribute("aria-hidden", !open);
      if (lenis) { open ? lenis.stop() : lenis.start(); }
      return;
    }
    if (open) {
      menu.classList.add("open");
      menu.setAttribute("aria-hidden", "false");
      if (lenis) lenis.stop();
      menuTl.timeScale(1).play();
      qs(".menu-item").focus({ preventScroll: true });
    } else {
      if (lenis) lenis.start();
      menuTl.timeScale(1.4).reverse();
    }
  }
  menuBtn.addEventListener("click", () => setMenu(!menuOpen));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOpen) setMenu(false);
  });
  qsa(".menu-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const h = item.getAttribute("href");
      setMenu(false);
      setTimeout(() => goTo(h), REDUCED ? 0 : 480);
    });
  });

  /* Hero Entrance Timeline */
  const heroIntro = REDUCED
    ? null
    : gsap
        .timeline({ paused: true, defaults: { ease: "power4.out" } })
        .from(".header > *", { y: -18, opacity: 0, duration: 0.7, stagger: 0.08 })
        .from("#hero .hero-kicker", { y: 18, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(".hero-title .mask > span", { yPercent: 116, duration: 1.15, stagger: 0.12 }, "-=0.35")
        .from(".hr-rule", { scaleX: 0, duration: 0.7, ease: "power3.inOut" }, "-=0.7")
        .from(".hero-role p, .hero-stack", { y: 22, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
        .fromTo(".portrait", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.1, ease: "power4.inOut" }, 0.4)
        .from("#heroImg", { scale: 1.18, duration: 1.4, ease: "power3.out" }, 0.4)
        .from(".hm-block", { y: 16, opacity: 0, duration: 0.6, stagger: 0.12 }, "-=0.9")
        .from(".hero-side, .hero-scroll, .hero-index", { opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.6");

  function finishIntro(fast) {
    const intro = qs("#intro");
    if (!intro) return;
    document.body.classList.remove("is-loading");
    if (lenis) lenis.start();
    if (fast && heroIntro) heroIntro.timeScale(2.4).play();
    else if (heroIntro) heroIntro.play();
    intro.remove();
    ScrollTrigger.refresh();
  }
  (function initIntro() {
    const skip = qs("#intro .intro-skip");
    if (skip) skip.addEventListener("click", () => finishIntro(true));
    if (REDUCED) { finishIntro(false); return; }
    document.body.classList.add("is-loading");
    if (lenis) lenis.stop();
    const tl = gsap.timeline({ onComplete: () => finishIntro(false) });
    tl.from(".intro-ambient", { opacity: 0, scale: 0.7, duration: 1.3, ease: "power2.inOut" })
      .from(".intro-corner", { opacity: 0, y: 10, duration: 0.6, stagger: 0.1 }, "-=0.9")
      .from(".intro-name .mask > span", { yPercent: 118, duration: 1.1, stagger: 0.14 }, "-=0.4")
      .fromTo(".in-l1", { letterSpacing: ".16em" }, { letterSpacing: "-.01em", duration: 1.2, ease: "power3.out" }, "<")
      .fromTo(".in-l2", { letterSpacing: ".16em" }, { letterSpacing: "-.01em", duration: 1.2, ease: "power3.out" }, "<")
      .fromTo(".intro-sweep", { xPercent: -110 }, { xPercent: 210, duration: 1, ease: "power2.inOut" }, "-=0.35")
      .fromTo(".intro-portrait", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power3.inOut" }, "<")
      .to(".intro-portrait", { clipPath: "inset(0 0 0 100%)", duration: 0.7, ease: "power3.inOut" }, "+=0.45")
      .to(".intro-corner", { opacity: 0, y: -12, duration: 0.4, stagger: 0.05 }, "-=0.2")
      .to(".intro-name .mask > span", { yPercent: -118, duration: 0.7, stagger: 0.08, ease: "power3.in" }, "-=0.3")
      .to(".intro-ambient", { opacity: 0, duration: 0.7 }, "-=0.5")
      .to("#intro", { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power4.inOut" }, "-=0.2");
  })();

  /* Technology Constellation with Accurate Dynamic Coordinates */
  (function initTechConstellation() {
    const wall = qs("#techWall"),
      svg = qs("#wallSvg"),
      NS = "http://www.w3.org/2000/svg";
    const centers = new Map();

    function measure() {
      centers.clear();
      const wr = wall.getBoundingClientRect();
      qsa(".tech", wall).forEach((el) => {
        const r = el.getBoundingClientRect();
        centers.set(el, {
          x: r.left - wr.left + r.width / 2,
          y: r.top - wr.top + r.height / 2,
        });
      });
    }

    function drawLines(sel) {
      svg.innerHTML = "";
      const t = TECH.find((x) => x.id === sel.dataset.id);
      const a = centers.get(sel);
      if (!a) return;
      t.rel.forEach((rid) => {
        const el = wall.querySelector(`[data-id="${rid}"]`);
        const b = centers.get(el);
        if (!b) return;
        const line = document.createElementNS(NS, "line");
        line.setAttribute("x1", a.x);
        line.setAttribute("y1", a.y);
        line.setAttribute("x2", b.x);
        line.setAttribute("y2", b.y);
        svg.appendChild(line);
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        line.style.strokeDasharray = len;
        line.style.strokeDashoffset = len;
        requestAnimationFrame(() => {
          line.style.transition = "stroke-dashoffset .6s cubic-bezier(.6,0,.3,1)";
          line.style.strokeDashoffset = "0";
        });
      });
    }

    function select(el) {
      const t = TECH.find((x) => x.id === el.dataset.id);
      qsa(".tech", wall).forEach((s) => {
        const id = s.dataset.id,
          rel = t.rel.includes(id);
        s.classList.toggle("is-active", s === el);
        s.classList.toggle("is-related", rel && s !== el);
        s.classList.toggle("is-dim", s !== el && !rel);
      });
      drawLines(el);
      qs("#wrCat").textContent = t.cat;
      qs("#wrName").textContent = t.name;
      qs("#wrDesc").textContent = t.desc;
      qs("#wrRel").innerHTML = t.rel
        .map((r) => {
          const rt = TECH.find((x) => x.id === r);
          return rt ? `<button type="button" data-rel="${r}">${rt.name}</button>` : "";
        })
        .join("");
    }

    qsa(".tech", wall).forEach((el) => {
      el.addEventListener("mouseenter", () => { measure(); select(el); });
      el.addEventListener("focus", () => { measure(); select(el); });
      el.addEventListener("click", () => { measure(); select(el); });
    });

    qs("#wrRel").addEventListener("click", (e) => {
      const b = e.target.closest("[data-rel]");
      if (!b) return;
      const el = wall.querySelector(`[data-id="${b.dataset.rel}"]`);
      measure();
      if (el) select(el);
    });

    let raf = 0;
    function handleMove(clientX, clientY) {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const wr = wall.getBoundingClientRect();
        const mx = clientX - wr.left,
          my = clientY - wr.top;
        centers.forEach((c, el) => {
          const dx = c.x - mx,
            dy = c.y - my,
            d = Math.hypot(dx, dy) || 1;
          const f = Math.max(0, 1 - d / 340);
          el.style.setProperty("--px", (dx / d) * f * 12 + "px");
          el.style.setProperty("--py", (dy / d) * f * 10 + "px");
        });
      });
    }

    wall.addEventListener("pointermove", (e) => handleMove(e.clientX, e.clientY));
    wall.addEventListener("touchmove", (e) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    wall.addEventListener("pointerleave", () =>
      qsa(".tech", wall).forEach((el) => {
        el.style.setProperty("--px", "0px");
        el.style.setProperty("--py", "0px");
      }),
    );

    addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    setTimeout(() => {
      measure();
      const initNode = qs(".tech.t1", wall);
      if (initNode) select(initNode);
    }, 600);
  })();

  /* Certifications Archive Accordion */
  qsa(".doc-head").forEach((head) => {
    head.addEventListener("click", () => {
      const doc = head.closest(".doc");
      const isOpen = doc.classList.contains("open");
      qsa(".doc.open").forEach((d) => {
        d.classList.remove("open");
        qs(".doc-head", d).setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        doc.classList.add("open");
        head.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Hero Desktop Parallax */
  if (FINE && !REDUCED) {
    const layers = qsa("#hero [data-depth]").map((el) => ({
      d: parseFloat(el.dataset.depth),
      x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 1, ease: "power3" }),
    }));
    const gx = gsap.quickTo("#heroGlow", "x", { duration: 1.4, ease: "power3" });
    const gy = gsap.quickTo("#heroGlow", "y", { duration: 1.4, ease: "power3" });
    const grx = gsap.quickTo("#heroGrid", "x", { duration: 1.2, ease: "power3" });
    const gry = gsap.quickTo("#heroGrid", "y", { duration: 1.2, ease: "power3" });
    qs("#hero").addEventListener("mousemove", (e) => {
      const nx = e.clientX / innerWidth - 0.5,
        ny = e.clientY / innerHeight - 0.5;
      layers.forEach((l) => {
        l.x(nx * 320 * l.d);
        l.y(ny * 240 * l.d);
      });
      gx(nx * 160);
      gy(ny * 120);
      grx(nx * -14);
      gry(ny * -10);
    });
  }

  /* Master Responsive GSAP Engine */
  const mm = gsap.matchMedia();
  mm.add(
    {
      isDesktop: "(min-width: 900px)",
      isMobile: "(max-width: 899px)",
      reduce: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      const { isDesktop, reduce } = ctx.conditions;
      if (reduce) return;

      if (isDesktop) {
        gsap.to(".rail-fill", {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.3,
            onUpdate: (s) => {
              qs(".rail-num").textContent = Math.round(s.progress * 100) + "%";
            },
          },
        });
      }
      gsap.to(".mbar i", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      qsa(".sec-head").forEach((h) => {
        gsap.from(h.children, {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          scrollTrigger: { trigger: h, start: "top 86%" },
        });
      });

      gsap.from(".as-line:nth-child(1) .w", {
        x: -70,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        scrollTrigger: { trigger: ".about-statement", start: "top 78%" },
      });
      gsap.from(".as-line:nth-child(2) .w", {
        x: 110,
        opacity: 0,
        duration: 1.1,
        scrollTrigger: { trigger: ".about-statement", start: "top 72%" },
      });
      gsap.from(".as-line:nth-child(3) .w", {
        x: -40,
        opacity: 0,
        duration: 1,
        scrollTrigger: { trigger: ".about-statement", start: "top 66%" },
      });
      gsap.from(".about-fig, .about-copy, .about-focus", {
        y: 44,
        opacity: 0,
        duration: 1,
        stagger: 0.14,
        scrollTrigger: { trigger: ".about-grid", start: "top 82%" },
      });
      gsap.from(".about-stats", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        scrollTrigger: { trigger: ".about-stats", start: "top 88%" },
      });

      /* Dedicated About Numbers Counting Animation */
      qsa("[data-count]").forEach((el) => {
        const target = +el.dataset.count;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val);
          },
        });
      });

      gsap.from(".exp-sticky > *", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        scrollTrigger: { trigger: ".exp-grid", start: "top 75%" },
      });
      gsap.fromTo(
        ".et-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".exp-tl",
            start: "top 72%",
            end: "bottom 62%",
            scrub: true,
          },
        },
      );
      qsa(".exp-item").forEach((it) => {
        gsap.from(it, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: it,
            start: "top 84%",
            onEnter: () => it.classList.add("is-pass"),
          },
        });
      });
      gsap.from(".exp-impact", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        scrollTrigger: { trigger: ".exp-impact", start: "top 85%" },
      });

      /* UNIFIED HORIZONTAL PINNING ENGINE (MOBILE & LAPTOP) */
      const track = qs("#caseTrack");
      const getDist = () => track.scrollWidth - window.innerWidth + (window.innerWidth < 900 ? 30 : 0);

      const horiz = gsap.to(track, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: "#casePin",
          start: "top top",
          end: () => "+=" + getDist(),
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const wfItems = qsa("#wf li"),
        wfFill = qs("#wfFill");
      function wfProgress(p) {
        if (wfFill) gsap.set(wfFill, { scaleY: p });
        wfItems.forEach((li, i) =>
          li.classList.toggle("is-on", p >= (i + 0.5) / 8),
        );
      }

      ScrollTrigger.create({
        trigger: "#casePin",
        start: "top top",
        end: () => "+=" + getDist(),
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (s) => {
          gsap.set("#caseFill", { scaleX: s.progress });
          const idx = Math.min(8, Math.max(1, 1 + Math.floor(s.progress * 8)));
          qs("#caseIdx").textContent = String(idx).padStart(2, "0");
          const wfPanel = qs(".p-workflow");
          if (
            wfPanel &&
            wfPanel.getBoundingClientRect().right > 0 &&
            wfPanel.getBoundingClientRect().left < innerWidth
          ) {
            wfProgress(gsap.utils.clamp(0, 1, (s.progress - 0.5) / 0.25));
          }
        },
      });

      qsa(".case-track .rv").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          scrollTrigger: {
            trigger: el,
            containerAnimation: horiz,
            start: "left 85%",
          },
        });
      });

      const archPanel = qs(".p-arch");
      qsa(".arch .edge:not(.flow)").forEach((p) => {
        const l = p.getTotalLength();
        gsap.set(p, { strokeDasharray: l, strokeDashoffset: l });
      });
      gsap.to(".arch .edge:not(.flow)", {
        strokeDashoffset: 0,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: archPanel,
          containerAnimation: horiz,
          start: "left 75%",
          end: "left 25%",
          scrub: true,
        },
      });
      gsap.from(".arch-node", {
        opacity: 0,
        y: 10,
        stagger: 0.08,
        duration: 0.5,
        scrollTrigger: {
          trigger: archPanel,
          containerAnimation: horiz,
          start: "left 70%",
        },
      });
      gsap.from("#mockChart i", {
        scaleY: 0.15,
        transformOrigin: "bottom",
        stagger: 0.04,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".p-result",
          containerAnimation: horiz,
          start: "left 70%",
        },
      });

      // P02 RAILWAY ANIMATION
      gsap.fromTo(
        "#trainDot",
        { left: "0%" },
        {
          left: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: "#projRail",
            start: "top 70%",
            end: "bottom 55%",
            scrub: 0.4,
            onUpdate: (s) => {
              const idx = Math.min(4, Math.floor(s.progress * 5 + 0.001));
              qsa(".station").forEach((st, i) =>
                st.classList.toggle("past", i <= idx),
              );
              gsap.set("#railProg", { scaleX: s.progress });
            },
          },
        },
      );

      // P03 STOCK PREDICTOR CHART ANIMATION
      const sLine = qs("#stockLine"),
        sProj = qs("#stockProj");
      if (sLine) {
        const sLen = sLine.getTotalLength(),
          pLen = sProj.getTotalLength();
        gsap.set(sLine, {
          strokeDasharray: sLen,
          strokeDashoffset: sLen,
        });
        gsap.set(sProj, {
          strokeDasharray: pLen,
          strokeDashoffset: pLen,
          opacity: 0,
        });
        gsap.to(sLine, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#projStock",
            start: "top 80%",
            end: "top 20%",
            scrub: 0.4,
          },
        });
        gsap.to(sProj, {
          strokeDashoffset: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#projStock",
            start: "top 30%",
            end: "top 0%",
            scrub: 0.4,
          },
        });
        gsap.fromTo(
          ".sp-pt",
          { scale: 0, transformOrigin: "center" },
          {
            scale: 1,
            stagger: 0.12,
            duration: 0.4,
            scrollTrigger: { trigger: "#projStock", start: "top 55%" },
          },
        );

        const tkVals = qsa(".tk-v"),
          tkBase = [24850, 81620, 51940, 1640];
        let liveTk = false,
          tkInterval = null;
        new IntersectionObserver(
          ([e]) => {
            liveTk = e.isIntersecting;
            if (liveTk && !tkInterval) {
              tkInterval = setInterval(() => {
                tkVals.forEach((v, i) => {
                  const d = (Math.random() - 0.48) * tkBase[i] * 0.003;
                  const n = tkBase[i] + d;
                  v.textContent = n.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });
                  v.classList.toggle("dn", d < 0);
                });
              }, 900);
            }
            if (!liveTk && tkInterval) {
              clearInterval(tkInterval);
              tkInterval = null;
            }
          },
          { rootMargin: "60px" },
        ).observe(qs("#projStock"));
      }

      // Contact & Finale
      gsap.from(".contact-title .ct-l > span", {
        yPercent: 118,
        duration: 1.1,
        stagger: 0.12,
        scrollTrigger: { trigger: "#contact", start: "top 70%" },
      });
      gsap.from(".contact-ctas .btn", {
        y: 26,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        scrollTrigger: { trigger: ".contact-ctas", start: "top 88%" },
      });
      gsap.from(".contact-meta", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        scrollTrigger: { trigger: ".contact-meta", start: "top 92%" },
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#finale",
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: true,
            anticipatePin: 1,
          },
        })
        .to(".bar-top", { scaleY: 1, duration: 0.3, ease: "power2.inOut" }, 0)
        .to(".bar-bottom", { scaleY: 1, duration: 0.3, ease: "power2.inOut" }, 0)
        .fromTo(
          ".finale-portrait",
          { clipPath: "inset(38% 22% 38% 22%)" },
          { clipPath: "inset(4% 4% 4% 4%)", duration: 0.5, ease: "power3.inOut" },
          0.1,
        )
        .fromTo("#finaleImg", { scale: 1.3 }, { scale: 1.02, duration: 0.9, ease: "none" }, 0)
        .from(".ft-thanks", { opacity: 0, y: 16, duration: 0.3 }, 0.35)
        .from(".ft-name", { opacity: 0, y: 30, duration: 0.4 }, 0.42)
        .from(".ft-role", { opacity: 0, y: 16, duration: 0.3 }, 0.5)
        .from(".finale-social a", { opacity: 0, y: 14, duration: 0.3, stagger: 0.06 }, 0.58)
        .from(".footer", { opacity: 0, duration: 0.3 }, 0.7);

      // Section Indicator Tracking
      const siNum = qs(".si-num"),
        siName = qs(".si-name");
      function setIndicator(num, name) {
        if (siName.textContent === name) return;
        siNum.textContent = num;
        siName.textContent = name;
        gsap.fromTo(
          [siNum, siName],
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.05 },
        );
      }
      [
        ["hero", "00", "SYED"],
        ["about", "01", "ABOUT"],
        ["experience", "02", "EXPERIENCE"],
        ["technology", "03", "TECHNOLOGY"],
        ["work", "04", "WORK"],
        ["certs", "05", "CERTIFICATIONS"],
        ["contact", "06", "CONTACT"],
      ].forEach(([id, num, name]) => {
        ScrollTrigger.create({
          trigger: "#" + id,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (s) => {
            if (s.isActive) {
              if (id !== "hero") setIndicator(num, name);
              qsa(".menu-item").forEach((mi) => {
                const target = mi.getAttribute("href").replace("#", "");
                mi.classList.toggle("is-active", target === id);
              });
            }
          },
        });
      });
      ScrollTrigger.create({
        trigger: "#finale",
        start: "top 60%",
        onEnter: () => header.classList.add("is-hidden"),
        onLeaveBack: () => header.classList.remove("is-hidden"),
      });
    },
  );

  addEventListener("load", () => ScrollTrigger.refresh());
})();
