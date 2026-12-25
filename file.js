const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function hl(src) {
  const e = src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const pattern =
    /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|async|await|return|if|else|function|new|import|from|export|default|true|false|null|try|catch|throw|module)\b|\b(\d+)\b|\b([A-Za-z_$][\w$]*)(?=\()/gm;

  return e.replace(pattern, function (m, c, s, k, n, f) {
    if (c) return '<span class="c">' + c + "</span>";
    if (s) return '<span class="s">' + s + "</span>";
    if (k) return '<span class="k">' + k + "</span>";
    if (n) return '<span class="n">' + n + "</span>";

    return '<span class="f">' + f + "</span>";
  });
}

document.getElementById("yr").textContent = new Date().getFullYear();

/* hero: typed code + terminal */
const HERO = `const developer = {
  name: "Harivansh",
  role: "Full Stack Developer",
  focus: ["JavaScript", "Python", "Security"],
  github: "Harivansh34",
};

developer.ship(); // database to browser`;

const hc = document.getElementById("hero-code");
const ht = document.getElementById("hero-term");

const TERM = [
  '<span class="d">$</span> npm run dev',
  '<span class="g">✓</span> API listening on port 5000',
  '<span class="g">✓</span> database connected',
  '<span class="g">✓</span> client ready in <span class="o">412 ms</span>',
  '<span class="d">$</span> <span class="cur"></span>',
];

if (reduce) {
  hc.innerHTML = hl(HERO);
  hc.classList.remove("cur");
  ht.innerHTML = TERM.join("\n");
} else {
  let i = 0;

  (function t() {
    hc.innerHTML = hl(HERO.slice(0, ++i));

    if (i < HERO.length) {
      setTimeout(t, 22);
    } else {
      hc.classList.remove("cur");

      let j = 0;

      (function l() {
        ht.innerHTML = TERM.slice(0, ++j).join("\n");

        if (j < TERM.length) {
          setTimeout(l, 450);
        }
      })();
    }
  })();
}

/* hero: scale to fit + mouse parallax */
const fit = document.querySelector(".fit");
const scene = document.querySelector(".scene");
const st = document.getElementById("stack3d");

function rescale() {
  const s = Math.min(1, scene.parentElement.clientWidth / 620);

  fit.style.transform = `scale(${s})`;
  scene.style.height = 470 * s + "px";
}

addEventListener("resize", rescale);
rescale();

if (!reduce) {
  let tx = -16;
  let ty = 8;
  let cx = -16;
  let cy = 8;

  addEventListener("mousemove", (e) => {
    tx = -16 + (e.clientX / innerWidth - 0.5) * 34;
    ty = 8 - (e.clientY / innerHeight - 0.5) * 22;
  });

  (function f() {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;

    st.style.setProperty("--ry", cx + "deg");
    st.style.setProperty("--rx", cy + "deg");

    requestAnimationFrame(f);
  })();
}

/* rotating words */
(function () {
  const el = document.getElementById("rot");
  const caret = document.querySelector(".caret");

  const W = [
    "Full Stack Developer",
    "JavaScript Developer",
    "Python and C++ Programmer",
    "LLM Security Builder",
    "DSA Problem Solver",
  ];

  if (reduce) {
    caret.style.display = "none";
    return;
  }

  let w = 0;
  let c = 0;
  let del = false;

  (function tick() {
    const t = W[w];

    c += del ? -1 : 1;
    el.textContent = t.slice(0, c);

    let d = del ? 32 : 75;

    if (!del && c === t.length) {
      del = true;
      d = 1800;
    } else if (del && c === 0) {
      del = false;
      w = (w + 1) % W.length;
      d = 380;
    }

    setTimeout(tick, d);
  })();
})();

/* stack + contact panels */
document.getElementById("stack-code").innerHTML = hl(`const harivansh = {
  role: "Full Stack Developer",
  languages: ["JavaScript", "Python", "C++"],
  frontend: ["HTML5", "CSS3", "JavaScript"],
  focus: ["Full stack web apps", "Algorithms", "LLM security"],
  tools: ["Git", "GitHub"],
  openToWork: true,
};`);

const MAIL = "mukulrajawat34@gmail.com";

document.getElementById("contact-code").innerHTML = hl(`{
  "name": "Harivansh Singh Rajawat",
  "email": "${MAIL}",
  "github": "github.com/Harivansh34",
  "linkedin": "linkedin.com/in/harivansh-singh-097773326",
  "availability": "Open to full-time roles"
}`);

/* tilt + spotlight on cards and the explorer */
if (!reduce) {
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const m = +el.dataset.tilt;

    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;

      el.style.transform = `perspective(1000px) rotateY(${px * m * 2}deg) rotateX(${-py * m * 2}deg)`;

      el.style.setProperty("--x", e.clientX - r.left + "px");
      el.style.setProperty("--y", e.clientY - r.top + "px");
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* cursor glow */
if (!reduce) {
  const g = document.getElementById("glow");

  let gx = innerWidth * 0.65;
  let gy = innerHeight * 0.3;
  let tx = gx;
  let ty = gy;

  addEventListener("mousemove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
  });

  (function f() {
    gx += (tx - gx) * 0.08;
    gy += (ty - gy) * 0.08;

    g.style.transform = `translate(${gx}px, ${gy}px)`;

    requestAnimationFrame(f);
  })();
}

/* navbar */
(function () {
  const bar = document.getElementById("topbar");
  const links = [...document.querySelectorAll("#links a")];
  const pill = document.getElementById("pill");
  const prog = document.getElementById("prog");
  const burger = document.getElementById("burger");

  let active = "home";

  const place = (a) => {
    if (!a || innerWidth <= 1000) {
      pill.style.opacity = 0;
      return;
    }

    pill.style.opacity = 1;
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = "translateX(" + a.offsetLeft + "px)";
  };

  function setActive(id) {
    active = id;

    links.forEach((a) => {
      const on = a.dataset.n === id;

      a.classList.toggle("on", on);

      on
        ? a.setAttribute("aria-current", "page")
        : a.removeAttribute("aria-current");
    });

    place(links.find((a) => a.dataset.n === id));
  }

  const spy = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          setActive(e.target.dataset.nav);
        }
      }),
    {
      rootMargin: "-45% 0px -50% 0px",
    },
  );

  document.querySelectorAll("[data-nav]").forEach((el) => spy.observe(el));

  function onScroll() {
    bar.classList.toggle("sc", scrollY > 12);

    const max = document.documentElement.scrollHeight - innerHeight;

    prog.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";

    if (scrollY < 60) {
      setActive("home");
    } else if (
      innerHeight + scrollY >=
      document.documentElement.scrollHeight - 6
    ) {
      setActive("contact");
    }
  }

  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  links.forEach((a) => {
    a.addEventListener("mouseenter", () => place(a));
    a.addEventListener("focus", () => place(a));
  });

  document
    .querySelector("nav.main")
    .addEventListener("mouseleave", () =>
      place(links.find((a) => a.dataset.n === active)),
    );

  document
    .querySelector("nav.main")
    .addEventListener("focusout", () =>
      place(links.find((a) => a.dataset.n === active)),
    );

  const close = () => {
    bar.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  };

  burger.onclick = () => {
    const o = bar.classList.toggle("open");

    burger.setAttribute("aria-expanded", o);
    burger.setAttribute("aria-label", o ? "Close menu" : "Open menu");
  };

  links.forEach((a) => a.addEventListener("click", close));

  addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      close();
    }
  });

  document.addEventListener("click", (e) => {
    if (!bar.contains(e.target)) {
      close();
    }
  });

  addEventListener("resize", () => {
    if (innerWidth > 1000) {
      close();
    }

    place(links.find((a) => a.dataset.n === active));
  });

  setActive("home");
})();

/* interactive border follows the cursor */
document.querySelectorAll(".btn.bd").forEach((el) =>
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();

    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  }),
);

/* scroll reveal */

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  document.querySelectorAll(".rv").forEach((el) => {
    io.observe(el);
  });
} else {
  document.querySelectorAll(".rv").forEach((el) => {
    el.classList.add("in");
  });
}

/* Get in touch: magnetic pull, cursor glow, click ripple */
document.querySelectorAll(".btn.gt").forEach((el) => {
  const glow = el.querySelector(".gt-glow");
  const magnetic =
    matchMedia("(pointer:fine)").matches &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches;

  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left,
      y = e.clientY - r.top;
    el.style.setProperty("--mx", x + "px"); // drives border + glow
    el.style.setProperty("--my", y + "px");
    if (magnetic) {
      // lean toward the cursor
      el.style.setProperty("--tx", (x / r.width - 0.5) * 10 + "px");
      el.style.setProperty("--ty", (y / r.height - 0.5) * 8 + "px");
    }
  });

  el.addEventListener("mouseleave", () => {
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
  });

  el.addEventListener("click", (e) => {
    const r = el.getBoundingClientRect();
    const d = Math.max(r.width, r.height) * 2;
    const s = document.createElement("span");
    s.className = "ripple";
    s.style.cssText =
      `width:${d}px;height:${d}px;` +
      `left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    glow.appendChild(s);
    setTimeout(() => s.remove(), 650);
  });
});

/* =====================================================
   features.js  -  load AFTER file.js  (<script defer>)
   1. Drag and throw objects     4. Interactive terminal
   2. Ctrl K command menu        5. Live GitHub stats
   3. Back-to-top button
===================================================== */
(function () {
  "use strict";

  const R = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const EMAIL = "mukulrajawat34@gmail.com";
  const GH = "https://github.com/Harivansh34";
  const LI = "https://www.linkedin.com/in/harivansh-singh-097773326";
  const $ = (id) => document.getElementById(id);

  let dragging = false;
  const resets = [];

  /* While something is being dragged, stop the page's mouse-parallax and glow
     from reacting to the same movement (capture phase runs before file.js). */
  addEventListener(
    "mousemove",
    (e) => {
      if (dragging) e.stopImmediatePropagation();
    },
    true,
  );

  function toast(t) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = t;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  /* ---------------------------------------------------
     1. DRAG AND THROW
     windows: grab the title bar    tags: grab anywhere
     tags keep gliding when you let go    double-click = reset
  --------------------------------------------------- */
  (function () {
    const fit = document.querySelector(".fit");
    const scale = () => {
      try {
        return new DOMMatrix(getComputedStyle(fit).transform).a || 1;
      } catch (e) {
        return 1;
      }
    };
    const isHero = (el) => el.matches("#w1,#w2,.chip");

    function make(el, handle, glide) {
      const hv = isHero(el);
      const st = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        px: 0,
        py: 0,
        x0: 0,
        y0: 0,
        sc: 1,
        t: 0,
        raf: 0,
        tm: 0,
      };

      const apply = () => {
        if (hv) {
          el.style.setProperty("--dx", st.x + "px");
          el.style.setProperty("--dy", st.y + "px");
        } else el.style.translate = st.x + "px " + st.y + "px";
      };
      const bounds = () =>
        hv
          ? {
              minX: -el.offsetLeft - 30,
              maxX: 600 - el.offsetLeft - el.offsetWidth + 30,
              minY: -el.offsetTop - 20,
              maxY: 470 - el.offsetTop - el.offsetHeight + 20,
            }
          : null;
      const clamp = () => {
        const b = bounds();
        if (!b) return;
        if (st.x < b.minX) {
          st.x = b.minX;
          st.vx *= -0.45;
        }
        if (st.x > b.maxX) {
          st.x = b.maxX;
          st.vx *= -0.45;
        }
        if (st.y < b.minY) {
          st.y = b.minY;
          st.vy *= -0.45;
        }
        if (st.y > b.maxY) {
          st.y = b.maxY;
          st.vy *= -0.45;
        }
      };
      const cap = (v) => Math.max(-45, Math.min(45, v));

      function slide() {
        let last = performance.now();
        (function f(now) {
          const k = Math.min(2, (now - last) / 16.67);
          last = now;
          st.x += st.vx * k;
          st.y += st.vy * k;
          const fr = Math.pow(0.94, k);
          st.vx *= fr;
          st.vy *= fr;
          clamp();
          apply();
          if (Math.hypot(st.vx, st.vy) > 0.12)
            st.raf = requestAnimationFrame(f);
        })(last);
      }

      handle.addEventListener("pointerdown", (e) => {
        if (e.button > 0) return;
        cancelAnimationFrame(st.raf);
        el.classList.remove("snap");
        try {
          handle.setPointerCapture(e.pointerId);
        } catch (_) {}
        st.px = e.clientX;
        st.py = e.clientY;
        st.x0 = st.x;
        st.y0 = st.y;
        st.sc = hv ? scale() : 1;
        st.t = performance.now();
        st.vx = st.vy = 0;
        el.classList.add("dragging");
        dragging = true;
        e.preventDefault();
      });
      handle.addEventListener("pointermove", (e) => {
        if (!dragging || !el.classList.contains("dragging")) return;
        const nx = st.x0 + (e.clientX - st.px) / st.sc,
          ny = st.y0 + (e.clientY - st.py) / st.sc;
        const now = performance.now(),
          dt = Math.max(8, now - st.t);
        st.vx = 0.6 * st.vx + 0.4 * cap(((nx - st.x) / dt) * 16.67);
        st.vy = 0.6 * st.vy + 0.4 * cap(((ny - st.y) / dt) * 16.67);
        st.x = nx;
        st.y = ny;
        st.t = now;
        clamp();
        apply();
      });
      const end = () => {
        if (!el.classList.contains("dragging")) return;
        el.classList.remove("dragging");
        dragging = false;
        const fresh = performance.now() - st.t < 90;
        if (glide && !R && fresh && Math.hypot(st.vx, st.vy) > 1) slide();
        else st.vx = st.vy = 0;
      };
      handle.addEventListener("pointerup", end);
      handle.addEventListener("pointercancel", end);

      const reset = () => {
        cancelAnimationFrame(st.raf);
        el.classList.add("snap");
        st.x = st.y = st.vx = st.vy = 0;
        apply();
        clearTimeout(st.tm);
        st.tm = setTimeout(() => el.classList.remove("snap"), 650);
      };
      handle.addEventListener("dblclick", reset);
      resets.push(reset);
    }

    document.querySelectorAll(".win").forEach((w) => {
      const b = w.querySelector(".bar");
      if (b) make(w, b, false);
    });
    document.querySelectorAll(".chip").forEach((c) => make(c, c, true));
  })();

  /* ---------------------------------------------------
     2. CTRL K COMMAND MENU
  --------------------------------------------------- */
  (function () {
    const box = $("cmdk"),
      inp = $("cmdk-in"),
      list = $("cmdk-list");
    if (!box) return;
    const go = (id) => () => $(id).scrollIntoView({ behavior: "smooth" });
    const CMDS = [
      {
        l: "Go to Home",
        h: "section",
        run: () => scrollTo({ top: 0, behavior: "smooth" }),
      },
      { l: "Go to About", h: "section", run: go("about") },
      { l: "Go to Skills", h: "section", run: go("skills") },
      { l: "Go to Projects", h: "section", run: go("projects") },
      { l: "Go to Contact", h: "section", run: go("contact") },
      {
        l: "Open GitHub profile",
        h: "link ↗",
        run: () => open(GH, "_blank", "noopener"),
      },
      {
        l: "Open LinkedIn profile",
        h: "link ↗",
        run: () => open(LI, "_blank", "noopener"),
      },
      {
        l: "Send an email",
        h: "mailto",
        run: () => {
          location.href = "mailto:" + EMAIL;
        },
      },
      {
        l: "Copy email address",
        h: "copy",
        run: () =>
          navigator.clipboard
            .writeText(EMAIL)
            .then(() => toast("Email copied")),
      },
      {
        l: "Focus the terminal",
        h: "hero",
        run: () => {
          scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(() => {
            const i = $("term-in");
            if (i) i.focus({ preventScroll: true });
          }, 350);
        },
      },
      {
        l: "Reset dragged objects",
        h: "reset",
        run: () => {
          resets.forEach((r) => r());
          toast("Layout reset");
        },
      },
      {
        l: "Back to top",
        h: "scroll",
        run: () => scrollTo({ top: 0, behavior: "smooth" }),
      },
    ];
    let shown = [],
      sel = 0,
      prev = null;
    function render() {
      const q = inp.value.trim().toLowerCase();
      shown = CMDS.filter((c) => c.l.toLowerCase().includes(q));
      sel = Math.min(sel, Math.max(0, shown.length - 1));
      list.innerHTML = shown.length
        ? shown
            .map(
              (c, i) =>
                `<li role="option" data-i="${i}" aria-selected="${i === sel}">${c.l}<small>${c.h}</small></li>`,
            )
            .join("")
        : '<li style="cursor:default;color:var(--mute)">No matching command</li>';
      const s = list.querySelector("[aria-selected=true]");
      if (s && s.scrollIntoView) s.scrollIntoView({ block: "nearest" });
    }
    function openBox() {
      prev = document.activeElement;
      box.hidden = false;
      inp.value = "";
      sel = 0;
      render();
      inp.focus();
    }
    function closeBox() {
      box.hidden = true;
      if (prev && prev.focus) prev.focus();
    }
    function runSel() {
      const c = shown[sel];
      if (c) {
        closeBox();
        c.run();
      }
    }

    addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        box.hidden ? openBox() : closeBox();
        return;
      }
      if (box.hidden) return;
      const n = Math.max(1, shown.length);
      if (e.key === "Escape") closeBox();
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        sel = (sel + 1) % n;
        render();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        sel = (sel - 1 + n) % n;
        render();
      } else if (e.key === "Enter") {
        e.preventDefault();
        runSel();
      }
    });
    inp.addEventListener("input", () => {
      sel = 0;
      render();
    });
    list.addEventListener("click", (e) => {
      const li = e.target.closest("li[data-i]");
      if (li) {
        sel = +li.dataset.i;
        runSel();
      }
    });
    box.addEventListener("mousedown", (e) => {
      if (e.target === box) closeBox();
    });
    const k = $("kopen");
    if (k) {
      if (/Mac|iPhone|iPad/.test(navigator.platform)) k.textContent = "⌘ K";
      k.addEventListener("click", openBox);
    }
  })();

  /* ---------------------------------------------------
     3. BACK TO TOP (progress ring)
  --------------------------------------------------- */
  (function () {
    const b = $("totop"),
      ring = $("ring");
    if (!b) return;
    const C = 2 * Math.PI * 21;
    ring.style.strokeDasharray = C;
    function upd() {
      const max = document.documentElement.scrollHeight - innerHeight;
      ring.style.strokeDashoffset = C * (1 - (max > 0 ? scrollY / max : 0));
      b.classList.toggle("show", scrollY > 500);
    }
    addEventListener("scroll", upd, { passive: true });
    upd();
    b.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  })();

  /* ---------------------------------------------------
     4. INTERACTIVE TERMINAL (click the hero terminal and type)
  --------------------------------------------------- */
  (function () {
    const ht = $("hero-term"),
      win = $("w2");
    if (!ht) return;
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const PROJ = [
      { n: "ServiVerse", l: "JavaScript", r: "ServiVerse" },
      { n: "LLM Security Wall", l: "Python", r: "LLM-Security-Wall" },
      { n: "DSA Problems", l: "C++", r: "DSA-problems" },
      {
        n: "Apple Landing Page Clone",
        l: "HTML5 / CSS3",
        r: "Apple-landing-page-clone",
      },
    ];
    const CMD = {
      help: () =>
        "about  skills  projects  open &lt;name&gt;\ngithub  linkedin  contact  hire  clear",
      about: () =>
        "Harivansh Singh Rajawat, full stack developer.\nI build web apps from the database to the browser\nand also work in Python and C++.",
      skills: () =>
        "languages  JavaScript, Python, C++\nweb        HTML5, CSS3\npractice   data structures and algorithms\ninterests  LLM security\ntools      Git, GitHub",
      projects: () =>
        PROJ.map(
          (p, i) =>
            "0" +
            (i + 1) +
            "  " +
            p.n.padEnd(26) +
            '<span class="tdim">' +
            p.l +
            "</span>",
        ).join("\n") +
        '\n<span class="tdim">type: open &lt;name&gt; to visit a repo</span>',
      github: () => {
        open(GH, "_blank", "noopener");
        return "opening github.com/Harivansh34 ...";
      },
      linkedin: () => {
        open(LI, "_blank", "noopener");
        return "opening LinkedIn ...";
      },
      contact: () =>
        'email     <a href="mailto:' +
        EMAIL +
        '">' +
        EMAIL +
        '</a>\ngithub    <a href="' +
        GH +
        '" target="_blank" rel="noopener">github.com/Harivansh34</a>',
      hire: () =>
        'Good choice. Say hello:\n<a href="mailto:' +
        EMAIL +
        '">' +
        EMAIL +
        "</a>",
      whoami: () => "harivansh",
      ls: () => "about  skills  projects  contact",
      date: () => new Date().toDateString(),
      sudo: () => "nice try.",
    };

    let mounted = false,
      obs,
      log,
      row,
      inp;
    const hist = [];
    let hi = 0;
    const out = (h) => {
      log.insertAdjacentHTML("beforeend", "<div>" + h + "</div>");
      ht.scrollTop = ht.scrollHeight;
    };

    function run(raw) {
      const c = raw.trim();
      out('<span class="d">$</span> ' + esc(raw));
      if (!c) return;
      const [name, ...rest] = c.split(/\s+/),
        q = rest.join(" ").toLowerCase();
      if (name === "clear") {
        [...ht.childNodes].forEach((n) => {
          if (n !== log && n !== row) n.remove();
        });
        log.innerHTML = "";
        return;
      }
      if (name === "open") {
        const p =
          q && PROJ.find((p) => (p.n + " " + p.r).toLowerCase().includes(q));
        if (p) {
          open(GH + "/" + p.r, "_blank", "noopener");
          out("opening " + esc(p.r) + " ...");
        } else
          out(
            q
              ? 'no project matching "' + esc(q) + '". Try: projects'
              : "usage: open &lt;project name&gt;",
          );
        return;
      }
      if (CMD[name]) out(CMD[name]());
      else
        out(
          "command not found: " +
            esc(name) +
            '. Type <span style="color:#6fb7ff">help</span>',
        );
    }

    function mount() {
      if (mounted) return;
      mounted = true;
      if (obs) obs.disconnect();
      ht.innerHTML = ht.innerHTML.replace(
        /\n?<span class="d">\$<\/span> <span class="cur"><\/span>\s*$/,
        "",
      );
      ht.insertAdjacentHTML(
        "beforeend",
        '\n<div class="tlog"></div><label class="tin"><span class="d">$</span>' +
          '<input id="term-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"></label>',
      );
      log = ht.querySelector(".tlog");
      row = ht.querySelector(".tin");
      inp = $("term-in");
      const sc = document.querySelector(".scene");
      if (sc) sc.removeAttribute("aria-hidden");
      out('<span class="tdim">click here and type, or try: help</span>');
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const v = inp.value;
          if (v.trim()) {
            hist.push(v);
          }
          hi = hist.length;
          inp.value = "";
          run(v);
        } else if (e.key === "ArrowUp") {
          if (hi > 0) {
            inp.value = hist[--hi];
          }
          e.preventDefault();
        } else if (e.key === "ArrowDown") {
          inp.value = hist[++hi] || "";
          if (hi > hist.length) hi = hist.length;
          e.preventDefault();
        } else if (e.key === "Tab") {
          e.preventDefault();
          const v = inp.value.toLowerCase();
          const m =
            v &&
            Object.keys(CMD)
              .concat(["clear", "open"])
              .find((k) => k.startsWith(v));
          if (m) inp.value = m;
        }
      });
      win.addEventListener("click", (e) => {
        if (!e.target.closest(".bar") && !e.target.closest("a"))
          inp.focus({ preventScroll: true });
      });
    }
    const ready = () =>
      ht.querySelector(".cur") && /client ready/.test(ht.textContent);
    function check() {
      if (!mounted && ready()) setTimeout(mount, 350);
    }
    obs = new MutationObserver(check);
    obs.observe(ht, { childList: true, subtree: true, characterData: true });
    check();
  })();

  /* ---------------------------------------------------
     5. LIVE GITHUB STATS
  --------------------------------------------------- */
  (function () {
    const U = "Harivansh34",
      KEY = "gh-live-" + U,
      TTL = 3600e3;
    const out = $("gh-code");
    if (!out) return;
    const ago = (d) => {
      const s = (Date.now() - new Date(d)) / 1000;
      for (const [n, u] of [
        [2592000, "month"],
        [86400, "day"],
        [3600, "hour"],
        [60, "minute"],
      ])
        if (s >= n) {
          const v = Math.floor(s / n);
          return v + " " + u + (v > 1 ? "s" : "") + " ago";
        }
      return "just now";
    };
    const count = (el, to) => {
      if (!el) return;
      if (R) {
        el.textContent = to;
        return;
      }
      const t0 = performance.now();
      (function f(t) {
        const k = Math.min(1, (t - t0) / 1200);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(f);
      })(t0);
    };
    async function load() {
      try {
        const c = JSON.parse(localStorage.getItem(KEY) || "null");
        if (c && Date.now() - c.t < TTL) return c.d;
      } catch (e) {}
      const [u, r] = await Promise.all([
        fetch("https://api.github.com/users/" + U),
        fetch(
          "https://api.github.com/users/" +
            U +
            "/repos?per_page=100&sort=pushed",
        ),
      ]);
      if (!u.ok || !r.ok) throw new Error("GitHub API " + u.status);
      const user = await u.json(),
        repos = await r.json(),
        langs = {};
      repos.forEach((x) => {
        if (x.language) langs[x.language] = (langs[x.language] || 0) + 1;
      });
      const d = {
        repos: user.public_repos,
        followers: user.followers,
        langs,
        last: repos[0] && repos[0].pushed_at,
      };
      try {
        localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d }));
      } catch (e) {}
      return d;
    }
    load()
      .then((d) => {
        const names = Object.keys(d.langs).sort(
          (a, b) => d.langs[b] - d.langs[a],
        );
        const last = d.last ? ago(d.last) : "n/a";
        const text =
          '{\n  "user": "' +
          U +
          '",\n  "publicRepos": ' +
          d.repos +
          ',\n  "followers": ' +
          d.followers +
          ',\n  "languages": ' +
          JSON.stringify(names) +
          ',\n  "lastPush": "' +
          last +
          '"\n}';
        out.innerHTML = typeof hl === "function" ? hl(text) : esc(text);
        count($("st-repos"), d.repos);
        count($("st-langs"), names.length);
        $("st-last").textContent = last;
      })
      .catch(() => {
        out.textContent = "// GitHub stats unavailable right now";
        const s = document.querySelector(".stats");
        if (s) s.hidden = true;
      });
    function esc(s) {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    }
  })();
})();
