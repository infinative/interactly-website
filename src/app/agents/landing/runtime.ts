import {
  clamp,
  smooth,
  heroCard,
  heroMetrics,
  phoneState,
  computerState,
  orbitNodes,
  orbitState,
  teamRequests,
  teamPositions,
  teamHandoff,
  teamRequestPosition,
} from "./geometry";

/** One scroll clock. Geometry is read on resize; animation frames only write styles. */
export function mountLanding(root: HTMLElement, surface: HTMLElement = root) {
  const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
    root.querySelector<T>(selector)!;
  const all = <T extends HTMLElement = HTMLElement>(selector: string) =>
    Array.from(root.querySelectorAll<T>(selector));
  const hero = find('[data-scene="hero"]'),
    heroCards = find("[data-hero-cards]"),
    phone = find('[data-scene="phone"]'),
    computer = find('[data-scene="computer"]'),
    orbit = find('[data-scene="orbit"]');
  const cards = all("[data-hero-card]"),
    center = find("[data-hero-center]"),
    intro = find("[data-intro]"),
    letters = all("[data-intro-char]"),
    heroFooters = all("[data-hero-footer]"),
    entrance = find("[data-phone-entrance]");
  const copies = all("[data-copy]"),
    apps = all("[data-phone-app]"),
    messages = all("[data-phone-message]"),
    notifications = all("[data-notification]"),
    panels = all("[data-panel]"),
    replies = all("[data-reply]");
  const nodes = all("[data-orbit-node]"),
    lines = all<SVGElement & HTMLElement>("[data-orbit-line]"),
    previews = all("[data-tool-preview]"),
    templates = all("[data-template]");
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0,
    height = 0,
    heroHeight = 0,
    frame = 0,
    dirty = true,
    disposed = false,
    previous = -1;
  let pointer = { x: -9999, y: -9999 };
  const hover = cards.map(() => 1);
  const start = performance.now();
  let teamStart: number | null = null;
  const requests = all("[data-team-request]");
  let requestSizes: { width: number; height: number }[] = [];
  const nodeScales = nodes.map(() => 1);
  let bottomNode = -1,
    firstBottomRank = -1;
  const angularOrder = orbitNodes
    .map((node, index) => ({ index, angle: Math.atan2(node.y, node.x) }))
    .sort((a, b) => a.angle - b.angle);
  const rank = (index: number) =>
    angularOrder.findIndex((node) => node.index === index);
  let boxes: Record<string, { top: number; height: number }> = {};
  let templateTops: number[] = [];
  let lastPhone = "",
    lastComputer = "",
    lastOrbit = "";
  const setActive = (el: HTMLElement, active: boolean) => {
    el.dataset.active = String(active);
    el.setAttribute("aria-hidden", String(!active));
    el.inert = !active;
  };
  const copy = (name: string, active: boolean) => {
    const el = copies.find((c) => c.dataset.copy === name);
    if (el) setActive(el, active);
  };
  const measure = () => {
    width = root.clientWidth;
    height = root.clientHeight;
    heroHeight = heroCards.clientHeight;
    const top = root.getBoundingClientRect().top,
      scroll = root.scrollTop;
    boxes = Object.fromEntries(
      [hero, phone, computer, orbit].map((el) => [
        el.dataset.scene!,
        {
          top: el.getBoundingClientRect().top - top + scroll,
          height: el.offsetHeight,
        },
      ]),
    );
    templateTops = templates.map((el) => {
      const transform = getComputedStyle(el).transform;
      const offset =
        transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
      return el.getBoundingClientRect().top - top + scroll - offset;
    });
    requestSizes = requests.map((el) => ({
      width: el.offsetWidth / 2,
      height: el.offsetHeight / 2,
    }));
    dirty = true;
    schedule();
  };
  const progress = (name: string, scroll: number) =>
    clamp(
      (scroll - boxes[name].top) / Math.max(1, boxes[name].height - height),
    );
  const render = (now: number) => {
    frame = 0;
    if (disposed || document.hidden) return;
    const scroll = root.scrollTop,
      reduced = media.matches,
      seconds = reduced ? 0 : (now - start) / 1000;
    const hp = progress("hero", scroll),
      pp = progress("phone", scroll),
      cp = progress("computer", scroll),
      op = progress("orbit", scroll);
    const heroVisible =
      scroll < boxes.hero.height && scroll + height > boxes.hero.top;
    const orbitVisible =
      scroll < boxes.orbit.top + boxes.orbit.height &&
      scroll + height > boxes.orbit.top;
    if (heroVisible || dirty) {
      const metrics = heroMetrics(width, heroHeight);
      cards.forEach((card, i) => {
        card.hidden = i >= metrics.count;
        if (card.hidden) return;
        const c = heroCard(i, width, heroHeight, seconds, reduced ? 0 : hp);
        const enter = reduced ? 1 : clamp((seconds - 1.15 - i * 0.044) / 0.95);
        const eased =
          1 + 2.1 * Math.pow(enter - 1, 3) + 1.1 * Math.pow(enter - 1, 2);
        const proximity =
          1 +
          0.2 * clamp(1 - Math.hypot(pointer.x - c.x, pointer.y - c.y) / 640);
        hover[i] += (proximity - hover[i]) * 0.14;
        card.style.width = `${c.size * 0.83}px`;
        card.style.height = `${c.size}px`;
        card.style.borderRadius = `${c.size * 0.113}px`;
        card.style.opacity = String(c.opacity * smooth(enter));
        card.style.transform = `translate3d(${c.x - (c.size * 0.83) / 2}px,${c.y - c.size / 2}px,0) scale(${(0.55 + 0.45 * eased) * hover[i]})`;
      });
      const show = reduced ? 1 : smooth((seconds - 0.3) / 1.65),
        fade = reduced ? 1 : 1 - smooth(hp / 0.18);
      center.style.opacity = String(show * fade);
      center.style.transform = `translate(-50%,calc(-50% + ${(1 - show) * 26 - hp * 36}px)) scale(${1 - hp * 0.04})`;
      center.style.filter = `blur(${(1 - show) * 10}px)`;
      center.inert = fade < 0.05;
      const copyIn = smooth((hp - 0.26) / (metrics.compact ? 0.08 : 0.12));
      const copyOut =
        1 -
        smooth(
          (hp - (metrics.compact ? 0.57 : 0.56)) /
            (metrics.compact ? 0.09 : 0.1),
        );
      const copyOpacity = reduced ? 0 : copyIn * copyOut;
      intro.style.opacity = String(copyOpacity);
      intro.setAttribute("aria-hidden", String(copyOpacity < 0.05));
      intro.style.transform = `translate(-50%,calc(-50% + ${(1 - copyIn) * 24 - (1 - copyOut) * 22}px))`;
      const written =
        clamp((hp - (metrics.compact ? 0.29 : 0.26)) / 0.26) * letters.length;
      letters.forEach(
        (letter, i) =>
          (letter.style.opacity = String(0.2 + 0.8 * clamp(written - i))),
      );
      heroFooters.forEach((footer) => {
        footer.style.opacity = String(fade);
      });
    }
    const entry = reduced
      ? 1
      : smooth((height * 0.06 - (boxes.phone.top - scroll)) / (height * 0.36));
    entrance.style.transform = `translateY(${(1 - entry) * height * 0.3}px) scale(${0.62 + 0.38 * entry})`;
    entrance.style.opacity = String(Math.max(0.001, Math.min(1, entry * 1.35)));
    const ps = phoneState(reduced ? 0.16 : pp),
      pkey = JSON.stringify(ps);
    if (pkey !== lastPhone) {
      lastPhone = pkey;
      const app = ["sms", "pulse", "mail", "lock"][ps.app];
      phone.dataset.app = app;
      phone.dataset.routines = String(ps.app === 3);
      copy("chat", ps.app !== 3);
      copy("routines", ps.app === 3);
      apps.forEach((el) => setActive(el, el.dataset.phoneApp === app));
      messages.forEach((el) =>
        setActive(el, Number(el.dataset.phoneMessage) < ps.revealed),
      );
      notifications.forEach((el) => {
        const reverse = 3 - Number(el.dataset.notification),
          active = reverse < ps.notifications;
        setActive(el, active);
        el.style.transform = active
          ? `translateY(calc(${(ps.notifications - 1 - reverse) * 82} * var(--u))) scale(1)`
          : "translateY(calc(-30 * var(--u))) scale(.88)";
      });
    }
    const cs = computerState(reduced ? 0.4 : cp, width <= 600),
      ckey = JSON.stringify(cs);
    if (ckey !== lastComputer) {
      lastComputer = ckey;
      computer.dataset.memory = String(cs.memory);
      all("[data-desktop-thread]").forEach((el) =>
        setActive(
          el,
          el.dataset.desktopThread === (cs.memory ? "memory" : "computer"),
        ),
      );
      copy("computer", !cs.memory);
      copy("memory", cs.memory);
      const active =
        width <= 600
          ? cs.notes
            ? "notes"
            : cs.terminal
              ? "terminal"
              : cs.browser
                ? "browser"
                : cs.files
                  ? "files"
                  : ""
          : "";
      computer.dataset.overlay = String(!!active);
      panels.forEach((el) => {
        const name = el.dataset.panel as
          "files" | "browser" | "terminal" | "notes";
        setActive(el, width <= 600 ? name === active : cs[name]);
      });
      replies.forEach((el) =>
        setActive(
          el,
          el.dataset.reply === "first" ? cs.replied && !cs.memory : cs.replied2,
        ),
      );
    }
    const os = orbitState(reduced ? 0.44 : op),
      okey = JSON.stringify(os);
    if (okey !== lastOrbit) {
      lastOrbit = okey;
      orbit.dataset.team = String(os.team);
      orbit.dataset.tool = os.tool ?? "";
      copy("tools", !os.team);
      copy("team", os.team);
      previews.forEach((el) =>
        setActive(el, el.dataset.toolPreview === os.tool),
      );
      nodes.forEach((el, i) => {
        const node = orbitNodes[i],
          revealed = os.revealed >= node.seq;
        el.dataset.active = String(node.tool === os.tool);
        el.style.opacity = String(
          revealed ? (os.tool && node.tool !== os.tool ? 0.35 : 1) : 0,
        );
        el.style.setProperty(
          "--node-scale",
          String(
            !revealed ? 0.2 : os.team ? 1.35 : node.tool === os.tool ? 1.17 : 1,
          ),
        );
      });
      lines.forEach((el) => {
        el.style.opacity = String(
          !os.team && el.dataset.orbitLine === os.tool ? 1 : 0,
        );
      });
    }
    if (orbitVisible || dirty) {
      if (os.team && teamStart === null) teamStart = now;
      if (!os.team) teamStart = null;
      const multi = clamp((op - 0.46) / 0.54);
      const rotation =
        os.team && !reduced
          ? multi * (width <= 600 ? Math.PI * 0.75 : 1.55) +
            ((now - (teamStart ?? now)) / 1000) * 0.045
          : 0;
      const positions = teamPositions(rotation);
      const handoff = teamHandoff(multi);
      let activeRequest = handoff.request;
      let receiving = handoff.receiving;
      // On narrow screens requests sit under the lowest character, staying within the viewport.
      if (width <= 600 && os.team) {
        const lowest = positions.reduce(
          (best, p, i) => (p.y > positions[best].y ? i : best),
          0,
        );
        if (bottomNode < 0 || positions[lowest].y > positions[bottomNode].y + 6)
          bottomNode = lowest;
        if (firstBottomRank < 0) firstBottomRank = rank(bottomNode);
        const step =
          (firstBottomRank - rank(bottomNode) + nodes.length) % nodes.length;
        activeRequest = step < teamRequests.length ? step : -1;
        receiving = activeRequest >= 0 ? bottomNode : -1;
      } else if (!os.team) {
        bottomNode = -1;
        firstBottomRank = -1;
      }
      orbit.dataset.linked = String(os.team && handoff.linked);
      nodes.forEach((el, i) => {
        el.style.setProperty("--ox", `${positions[i].x}px`);
        el.style.setProperty("--oy", `${positions[i].y}px`);
        const n = orbitNodes[i];
        const target =
          os.revealed < n.seq
            ? 0.2
            : os.team
              ? i === receiving
                ? 1.62
                : 1.35
              : n.tool === os.tool
                ? 1.17
                : 1;
        nodeScales[i] = reduced
          ? target
          : nodeScales[i] + (target - nodeScales[i]) * 0.16;
        el.style.setProperty("--node-scale", String(nodeScales[i]));
        el.dataset.receiving = String(os.team && i === receiving);
      });
      requests.forEach((request, i) => {
        const active = os.team && i === activeRequest;
        request.dataset.active = String(active);
        request.setAttribute("aria-hidden", String(!active));
        if (!active) return;
        const size = requestSizes[i];
        const position =
          width <= 600
            ? {
                x: Math.max(
                  -(230 - size.width - 6),
                  Math.min(230 - size.width - 6, positions[bottomNode].x),
                ),
                y: positions[bottomNode].y + 78,
              }
            : teamRequestPosition(
                teamRequests[i].dot,
                rotation,
                size.width,
                size.height,
                positions,
              );
        request.style.transform = `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${width <= 600 ? 1 / 0.7 : 1})`;
      });
    }
    if (dirty || scroll !== previous) {
      const columns = width <= 600 ? 1 : width <= 1240 ? 2 : 4;
      templates.forEach((el, i) => {
        const p = reduced
          ? 1
          : smooth(
              (height * 0.94 - (templateTops[i] - scroll)) / (height * 0.3) -
                (i % columns) * 0.055 -
                Math.floor(i / columns) * 0.03,
            );
        el.style.setProperty("--tp", String(p));
      });
    }
    previous = scroll;
    dirty = false;
    if (!reduced && (heroVisible || orbitVisible)) schedule();
  };
  function schedule() {
    if (!frame && !disposed) frame = requestAnimationFrame(render);
  }
  const onScroll = () => {
    dirty = true;
    schedule();
  };
  const onPointer = (e: PointerEvent) => {
    const rect = root.getBoundingClientRect();
    pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    schedule();
  };
  const onLeave = () => {
    pointer = { x: -9999, y: -9999 };
  };
  const onMotion = () => {
    lastPhone = "";
    lastComputer = "";
    lastOrbit = "";
    surface.dataset.reduced = String(media.matches);
    measure();
  };
  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      dirty = true;
      schedule();
    }
  };
  surface.dataset.reduced = String(media.matches);
  surface.dataset.motionReady = "true";
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.revealed = "true";
        revealObserver.unobserve(target);
      });
    },
    { root, threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  all("[data-reveal-group]").forEach((el) => revealObserver.observe(el));
  const observer = new ResizeObserver(measure);
  observer.observe(root);
  root.addEventListener("scroll", onScroll, { passive: true });
  root.addEventListener("pointermove", onPointer, { passive: true });
  root.addEventListener("pointerleave", onLeave);
  media.addEventListener("change", onMotion);
  document.addEventListener("visibilitychange", onVisibility);
  document.fonts.ready.then(() => {
    if (!disposed) measure();
  });
  measure();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    revealObserver.disconnect();
    delete surface.dataset.motionReady;
    root.removeEventListener("scroll", onScroll);
    root.removeEventListener("pointermove", onPointer);
    root.removeEventListener("pointerleave", onLeave);
    media.removeEventListener("change", onMotion);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
