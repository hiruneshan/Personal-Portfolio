// Snake autopilot: A* to the food, with a flood-fill safety check.
// The grid wraps around at the edges.

const DIRS = [{ x: 0, y: -1 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 1, y: 0 }];

export function nextMove(snake, food, size) {
  const head = snake[0];
  const key = (p) => p.y * size + p.x;
  const step = (p, d) => ({ x: (p.x + d.x + size) % size, y: (p.y + d.y + size) % size });
  // Manhattan distance on a wrapping grid. It never overestimates, so A* finds a shortest path.
  const dist = (a, b) => {
    const dx = Math.abs(a.x - b.x);
    const dy = Math.abs(a.y - b.y);
    return Math.min(dx, size - dx) + Math.min(dy, size - dy);
  };
  // The tail moves out of the way next tick, so it is not an obstacle.
  const blocked = new Set(snake.slice(0, -1).map(key));

  // A*: returns the first direction of a shortest path to the food, or null.
  const firstStep = () => {
    const start = key(head);
    const g = new Map([[start, 0]]);
    const first = new Map(); // tile -> direction the path leaves the head in
    const open = [{ p: head, f: dist(head, food) }];
    const closed = new Set();
    while (open.length) {
      let best = 0;
      for (let i = 1; i < open.length; i++) if (open[i].f < open[best].f) best = i;
      const { p } = open.splice(best, 1)[0];
      const k = key(p);
      if (closed.has(k)) continue;
      if (p.x === food.x && p.y === food.y) return first.get(k);
      closed.add(k);
      for (const d of DIRS) {
        const n = step(p, d);
        const nk = key(n);
        if (blocked.has(nk) || closed.has(nk)) continue;
        const ng = g.get(k) + 1;
        if (ng < (g.get(nk) ?? Infinity)) {
          g.set(nk, ng);
          first.set(nk, k === start ? d : first.get(k));
          open.push({ p: n, f: ng + dist(n, food) });
        }
      }
    }
    return null;
  };

  // Flood fill: how many tiles can be reached from p.
  const space = (p) => {
    const seen = new Set([key(p)]);
    const queue = [p];
    for (let i = 0; i < queue.length; i++) {
      for (const d of DIRS) {
        const n = step(queue[i], d);
        if (!blocked.has(key(n)) && !seen.has(key(n))) {
          seen.add(key(n));
          queue.push(n);
        }
      }
    }
    return seen.size;
  };

  const moves = DIRS.filter((d) => !blocked.has(key(step(head, d))));
  if (!moves.length) return DIRS[0]; // boxed in, nothing to do

  // Take the A* move only if it leaves room for the whole snake afterwards.
  const d = food && firstStep();
  if (d && space(step(head, d)) >= snake.length) return d;

  // Otherwise survive: move toward the most open space.
  let best = moves[0];
  let bestSpace = -1;
  for (const m of moves) {
    const s = space(step(head, m));
    if (s > bestSpace) [best, bestSpace] = [m, s];
  }
  return best;
}
