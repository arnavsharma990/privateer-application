import { steps, stepHref, trail } from "./data.js";

/* ------------------------------------------------------------- helpers --- */

const $ = (sel, root = document) => root.querySelector(sel);

const statusClass = (status) => `status--${status.toLowerCase().replace(/\s+/g, "-")}`;

const externalIcon = () => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M7 17 17 7M9 7h8v8");
  svg.append(path);
  return svg;
};

const refLink = ({ label, href }, kind) => {
  const a = document.createElement("a");
  a.className = "ref";
  a.href = href;
  a.target = "_blank";
  a.rel = "noreferrer";
  a.title = kind ? `${kind} ${label}` : label;
  a.append(document.createTextNode(label), externalIcon());
  return a;
};

const refStatic = (label, title) => {
  const span = document.createElement("span");
  span.className = "ref ref--static";
  span.title = title;
  span.textContent = label;
  return span;
};

const statusPill = (status) => {
  const span = document.createElement("span");
  span.className = `status ${statusClass(status)}`;
  span.textContent = status;
  return span;
};

/* ------------------------------------------------------- the 16 steps --- */

function renderSteps() {
  const root = $("#stepTracks");
  if (!root) return;

  steps.forEach((track) => {
    const column = document.createElement("div");
    column.className = "steps__track";

    const heading = document.createElement("h4");
    heading.textContent = track.track;
    column.append(heading);

    const list = document.createElement("ol");
    track.items.forEach(([id, title]) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = stepHref(id);
      a.target = "_blank";
      a.rel = "noreferrer";
      a.textContent = title;
      a.title = `Open “${title}” on the live tour`;
      li.append(a);
      list.append(li);
    });

    column.append(list);
    root.append(column);
  });
}

/* ------------------------------------------------------------ the trail --- */

function renderItem(item) {
  const li = document.createElement("li");
  li.className = "trail__item";

  li.append(statusPill(item.status));

  const body = document.createElement("div");
  body.className = "trail__text";

  const text = document.createElement("p");
  text.textContent = item.text;
  body.append(text);

  if (item.note) {
    const note = document.createElement("p");
    note.className = "trail__note";
    note.textContent = item.note;
    body.append(note);
  }

  const refs = document.createElement("div");
  refs.className = "trail__refs";

  const issues = item.issues || (item.issue ? [item.issue] : []);
  const prs = item.prs || (item.pr ? [item.pr] : []);

  issues.forEach((i) => refs.append(refLink(i, "Issue")));
  prs.forEach((p) => {
    if (p.private) {
      refs.append(refStatic(p.label, "Private repository — not public"));
    } else {
      refs.append(refLink(p, "Pull request"));
    }
  });

  if (item.advisory) {
    refs.append(refStatic(item.advisory.label, "Private security advisory — not yet public"));
  }

  if (refs.childElementCount) body.append(refs);

  if (item.findings) {
    const list = document.createElement("ul");
    list.className = "trail__findings";
    item.findings.forEach((finding) => {
      const findingItem = document.createElement("li");
      findingItem.append(statusPill(finding.status));
      findingItem.append(document.createTextNode(" " + finding.text + " "));
      findingItem.append(refLink({ label: finding.label, href: finding.href }, "Issue"));
      list.append(findingItem);
    });
    body.append(list);
  }

  li.append(body);
  return li;
}

function renderTrail() {
  const root = $("#trailGroups");
  if (!root) return;

  trail.forEach((group) => {
    const section = document.createElement("section");
    section.className = "trail__group";
    section.dataset.repo = group.repo;
    section.setAttribute("aria-label", `${group.repoName} contributions`);

    const head = document.createElement("div");
    head.className = "trail__head";

    const repo = document.createElement("a");
    repo.className = "trail__repo";
    repo.href = group.repoHref;
    repo.target = "_blank";
    repo.rel = "noreferrer";
    repo.textContent = group.repoName;

    const blurb = document.createElement("span");
    blurb.className = "trail__blurb";
    blurb.textContent = `— ${group.blurb}`;

    const stack = document.createElement("span");
    stack.className = "trail__stack";
    stack.textContent = group.stack;

    head.append(repo, blurb, stack);

    const list = document.createElement("ul");
    list.className = "trail__items";
    group.items.forEach((item) => list.append(renderItem(item)));

    section.append(head, list);
    root.append(section);
  });

  const total = trail.reduce((sum, group) => sum + group.items.length, 0);
  const counter = $("#countAll");
  if (counter) counter.textContent = String(total);
}

/* -------------------------------------------------------------- filters --- */

function initFilters() {
  const chips = Array.from(document.querySelectorAll(".chip[data-filter]"));
  const groups = Array.from(document.querySelectorAll(".trail__group"));
  const empty = $("#trailEmpty");
  if (!chips.length) return;

  const apply = (filter) => {
    let visible = 0;
    groups.forEach((group) => {
      const show = filter === "all" || group.dataset.repo === filter;
      group.hidden = !show;
      if (show) visible += 1;
    });

    chips.forEach((chip) => {
      const active = chip.dataset.filter === filter;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });

    if (empty) empty.hidden = visible > 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => apply(chip.dataset.filter));
  });

  apply("all");
}

/* ---------------------------------------------------------------- theme --- */

function initTheme() {
  const button = $("#themeToggle");
  if (!button) return;

  const sync = () => {
    const dark = document.documentElement.dataset.theme !== "light";
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    button.title = button.getAttribute("aria-label");
  };

  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
    sync();
  });

  sync();
}

/* ------------------------------------------------------- scroll feedback --- */

function initScroll() {
  const bar = $("#progressBar");
  const topbar = $(".topbar");
  const stops = Array.from(document.querySelectorAll("main .stop[id]"));
  const navLinks = new Map(
    Array.from(document.querySelectorAll(".stops a")).map((a) => [a.dataset.stop, a]),
  );

  let ticking = false;

  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.width = `${(ratio * 100).toFixed(2)}%`;
    if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 8);

    // The stop whose top has passed the reading line (a third of the viewport).
    const line = window.scrollY + Math.max(window.innerHeight * 0.36, 180);
    let activeId = null;
    stops.forEach((stop) => {
      const top = stop.getBoundingClientRect().top + window.scrollY;
      stop.classList.remove("is-active");
      if (top <= line) activeId = stop.id;
    });

    const activeStop = activeId ? document.getElementById(activeId) : null;
    if (activeStop) activeStop.classList.add("is-active");

    document.querySelectorAll(".stops a.is-active").forEach((a) => a.classList.remove("is-active"));
    const activeLink = activeId ? navLinks.get(activeId) : null;
    if (activeLink) activeLink.classList.add("is-active");
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ---------------------------------------------------------------- reveal --- */

function initReveal() {
  // Only small, self-contained blocks. Large containers (the trail, the step
  // list) stay visible so nothing pops in late or stays hidden.
  const targets = Array.from(
    document.querySelectorAll(
      ".stop__body > .kicker, .stop__body > h2, .stop__body > p, .callout, .pipeline, .cards, .card, .pins, .stats, .plan__phase, .beyond, .closing",
    ),
  );
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) return;

  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
  );

  targets.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------------ boot --- */

renderSteps();
renderTrail();
initFilters();
initTheme();
initScroll();
initReveal();
