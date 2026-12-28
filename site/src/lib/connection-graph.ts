import { selectFeature } from "./home-selection";
import { layout } from "./connection-layout";

export function mountNetwork(scene: HTMLElement) {
  const svg = scene.querySelector<SVGSVGElement>(".network")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const points = Array.from(
    svg.querySelectorAll<SVGGElement>("[data-point]"),
    (el, i) => {
      const [x, y] = layout[i];
      return { el, x, y, vx: 0, vy: 0, release: 0, neighbours: [] as number[] };
    },
  );
  const lines = svg.querySelectorAll("line");
  let index = 0;
  const edges = layout.flatMap(([x, y, , links], a) =>
    links.map((b) => ({
      a,
      b,
      line: lines[index++],
      length: Math.hypot(x - layout[b][0], y - layout[b][1]),
    })),
  );
  for (const { a, b } of edges) {
    points[a].neighbours.push(b);
    points[b].neighbours.push(a);
  }
  const caption = scene.querySelector("[data-graph-caption]")!;
  const degree = scene.querySelector<HTMLOutputElement>(".degree")!;
  const en = scene.dataset.lang === "en";
  let selected = -1;
  let held = -1,
    frame = 0;
  let hover = -1,
    focus = -1;
  type Position = { x: number; y: number };
  type Drag = {
    id: number;
    position: Position;
    grip: Position;
    velocity: Position;
    lastMove: number;
  };
  let drag: Drag | null = null;
  let lastFrame = 0;

  function highlight() {
    const active =
      held >= 0 ? held : hover >= 0 ? hover : focus >= 0 ? focus : selected;
    const point = points[active];
    if (point) {
      const count = point.neighbours.length;
      const label = point.el.getAttribute("aria-label");
      degree.value =
        (label ? label + " · " : "") +
        (en
          ? `${count} connection${count === 1 ? "" : "s"}`
          : `关联 ${count} 个节点`);
    } else degree.value = "";
    const neighbours = new Set([active]);
    for (const { a, b, line } of edges) {
      const linked = active === a || active === b;
      if (linked) {
        neighbours.add(a);
        neighbours.add(b);
      }
      line.toggleAttribute("data-active", linked);
      line.toggleAttribute("data-muted", active >= 0 && !linked);
    }
    points.forEach(({ el }, i) => {
      el.toggleAttribute("data-active", i === active);
      el.toggleAttribute("data-held", i === held);
      el.toggleAttribute("data-muted", active >= 0 && !neighbours.has(i));
    });
  }
  function draw() {
    points.forEach(({ el, x, y }) =>
      el.setAttribute("transform", `translate(${x} ${y})`),
    );
    for (const { a, b, line } of edges) {
      line.setAttribute("x1", String(points[a].x));
      line.setAttribute("y1", String(points[a].y));
      line.setAttribute("x2", String(points[b].x));
      line.setAttribute("y2", String(points[b].y));
    }
  }
  // Edges resist stretching and gently pull sideways as well. The second force
  // lets a drag ripple around corners instead of merely stretching one edge.
  function relax(dt: number) {
    for (const { a, b, length } of edges) {
      const p = points[a],
        q = points[b],
        dx = q.x - p.x,
        dy = q.y - p.y;
      const distance = Math.max(0.01, Math.hypot(dx, dy));
      const pull = (72 * (distance - length)) / distance;
      const fx = (dx * pull + 48 * (dx - (layout[b][0] - layout[a][0]))) * dt;
      const fy = (dy * pull + 48 * (dy - (layout[b][1] - layout[a][1]))) * dt;
      const aMass = 1 + 0.2 * p.neighbours.length,
        bMass = 1 + 0.2 * q.neighbours.length;
      p.vx += (fx * (1 - p.release)) / aMass;
      p.vy += (fy * (1 - p.release)) / aMass;
      q.vx -= (fx * (1 - q.release)) / bMass;
      q.vy -= (fy * (1 - q.release)) / bMass;
    }
    let speed = 0;
    const damping = Math.exp(-6.2 * dt);
    points.forEach((p, i) => {
      if (i === held) {
        p.vx = p.vy = 0;
        return;
      }
      p.release *= Math.exp(-dt / 0.12);
      const restoring = 19 * (1 - p.release) * dt;
      p.vx = (p.vx + (layout[i][0] - p.x) * restoring) * damping;
      p.vy = (p.vy + (layout[i][1] - p.y) * restoring) * damping;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      speed = Math.max(speed, Math.abs(p.vx), Math.abs(p.vy));
    });
    return speed;
  }
  function animate(now: number) {
    frame = 0;
    if (reduced.matches || document.hidden) return;
    const elapsed = Math.max(0, Math.min((now - lastFrame) / 1000, 0.05));
    lastFrame = now;
    const steps = Math.max(1, Math.ceil(elapsed * 120));
    let speed = 0;
    for (let i = 0; i < steps; i++)
      speed = Math.max(speed, relax(elapsed / steps));
    draw();
    if (speed > 0.45) frame = requestAnimationFrame(animate);
  }
  function wake() {
    if (frame || reduced.matches) return;
    lastFrame = performance.now();
    frame = requestAnimationFrame(animate);
  }
  function moveNode(i: number, x: number, y: number) {
    const node = points[i];
    const bounds = svg.viewBox.baseVal;
    const label = node.el.querySelector("text");
    const side = label ? label.getComputedTextLength() / 2 + 4 : 9;
    x = Math.max(bounds.x + side, Math.min(bounds.x + bounds.width - side, x));
    y = Math.max(
      bounds.y + 10,
      Math.min(bounds.y + bounds.height - (label ? 32 : 10), y),
    );
    if (!reduced.matches && i === held) {
      for (const j of node.neighbours) {
        points[j].vx += (x - node.x) * 5;
        points[j].vy += (y - node.y) * 5;
      }
    }
    Object.assign(node, { x, y, vx: 0, vy: 0, release: 0 });
    draw();
    wake();
  }
  function localPosition(event: MouseEvent) {
    const inverse = svg.getScreenCTM()!.inverse();
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(inverse);
  }
  function nodeAt(target: EventTarget | null) {
    const group =
      target instanceof Element
        ? target.closest<SVGGElement>("[data-point]")
        : null;
    return group ? Number(group.dataset.point) : -1;
  }
  function describe(i: number) {
    const note = points[i]?.el.dataset.note;
    if (note) caption.textContent = note;
  }
  // Some touch browsers use the root SVG's scroll policy for its graphics.
  // Reserve a one-finger gesture only when it begins on a node.
  svg.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1 && nodeAt(e.target) >= 0 && e.cancelable)
        e.preventDefault();
    },
    { passive: false },
  );
  svg.addEventListener("pointerdown", (e) => {
    const node = nodeAt(e.target);
    if (node < 0 || e.button !== 0 || drag || !e.isPrimary) return;
    e.preventDefault();
    const position = localPosition(e);
    const grip = {
      x: position.x - points[node].x,
      y: position.y - points[node].y,
    };
    drag = {
      id: e.pointerId,
      position,
      grip,
      velocity: { x: 0, y: 0 },
      lastMove: e.timeStamp,
    };
    held = node;
    describe(node);
    svg.setPointerCapture(e.pointerId);
    highlight();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) {
      const next = e.pointerType === "mouse" ? nodeAt(e.target) : -1;
      if (next !== hover) {
        hover = next;
        highlight();
      }
      return;
    }
    if (drag.id !== e.pointerId) return;
    const now = localPosition(e);
    const dt = Math.max(0.004, (e.timeStamp - drag.lastMove) / 1000);
    const blend = 1 - Math.exp(-dt / 0.035);
    drag.velocity.x +=
      ((now.x - drag.position.x) / dt - drag.velocity.x) * blend;
    drag.velocity.y +=
      ((now.y - drag.position.y) / dt - drag.velocity.y) * blend;
    moveNode(held, now.x - drag.grip.x, now.y - drag.grip.y);
    drag.position = now;
    drag.lastMove = e.timeStamp;
  });
  function select(i: number) {
    selected = i;
    highlight();
    selectFeature(scene, {
      topic: { node: i, count: points[i].neighbours.length },
    });
  }
  svg.addEventListener("pointerdown", (e) => {
    if (nodeAt(e.target) < 0) {
      selected = -1;
      highlight();
      selectFeature(scene, { topic: { node: -1, count: 0 } });
    }
  });
  svg.addEventListener("pointerup", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    select(held);
    if (reduced.matches) return;
    const { x, y } = drag.velocity;
    // Pausing before release should settle the graph, even after a fast drag.
    const fade = Math.exp(-Math.max(0, e.timeStamp - drag.lastMove - 12) / 45);
    const gain = fade * Math.min(1, 1250 / Math.max(1, Math.hypot(x, y)));
    const node = points[held];
    node.vx = x * gain;
    node.vy = y * gain;
    node.release = Math.min(0.96, (Math.hypot(x, y) * gain) / 420);
  });
  svg.addEventListener("lostpointercapture", (e) => {
    if (drag?.id !== e.pointerId) return;
    drag = null;
    held = -1;
    hover = -1;
    highlight();
    wake();
  });
  svg.addEventListener("pointerleave", () => {
    hover = -1;
    highlight();
  });
  svg.addEventListener("focusin", (e) => {
    focus = nodeAt(e.target);
    highlight();
    describe(focus);
  });
  svg.addEventListener("focusout", () => {
    focus = -1;
    highlight();
  });
  svg.addEventListener("keydown", (e) => {
    const i = nodeAt(e.target);
    const arrows: Record<string, [number, number]> = {
      ArrowLeft: [-12, 0],
      ArrowRight: [12, 0],
      ArrowUp: [0, -12],
      ArrowDown: [0, 12],
    };
    const delta = arrows[e.key];
    if (delta && i >= 0)
      moveNode(i, points[i].x + delta[0], points[i].y + delta[1]);
    else if (e.key === "Home") {
      points.forEach((p, j) =>
        Object.assign(p, {
          x: layout[j][0],
          y: layout[j][1],
          vx: 0,
          vy: 0,
          release: 0,
        }),
      );
      draw();
    } else if (i >= 0 && (e.key === "Enter" || e.key === " ")) {
      describe(i);
      select(i);
    } else return;
    e.preventDefault();
  });
}
