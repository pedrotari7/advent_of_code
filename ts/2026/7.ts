import { timer, getSplittedDataFromFile, int10 } from '../utilities.ts';

timer.start();

type Equation = { coef: Map<string, number>; rhs: number };

const equations: [Equation, Equation][] = getSplittedDataFromFile(7).map(l => {
  const [id, loc] = l.split(' is ');
  const eq = (coef: [string, number][], rhs: number): Equation => {
    const m = new Map<string, number>();
    for (const [k, c] of coef) m.set(k, (m.get(k) ?? 0) + c);
    return { coef: m, rhs };
  };

  if (loc.startsWith('at ')) {
    const [x, y] = loc.slice(3).split(',').map(int10);
    return [eq([[id, 1]], x), eq([[id, 1]], y)];
  }
  if (loc.startsWith('between ')) {
    const [l, r] = loc.slice(8).split(' and ');
    const coef: [string, number][] = [
      [id, 2],
      [l, -1],
      [r, -1],
    ];
    return [eq(coef, 0), eq(coef, 0)];
  }
  const [position, from] = loc.split(' from ');
  const [dx, dy] = position.split(',').map(int10);
  return [
    eq(
      [
        [id, 1],
        [from, -1],
      ],
      dx
    ),
    eq(
      [
        [id, 1],
        [from, -1],
      ],
      dy
    ),
  ];
});

const solve = (rows: Equation[]) => {
  const pivots = new Map<string, Equation>();

  for (const row of rows) {
    for (const [v, p] of pivots) {
      const c = row.coef.get(v);
      if (!c) continue;
      for (const [k, pc] of p.coef) {
        const n = (row.coef.get(k) ?? 0) - c * pc;
        Math.abs(n) < 1e-9 ? row.coef.delete(k) : row.coef.set(k, n);
      }
      row.rhs -= c * p.rhs;
    }

    const v = row.coef.keys().next().value;
    if (v === undefined) {
      continue;
    }

    const c = row.coef.get(v)!;
    for (const [k, x] of row.coef) row.coef.set(k, x / c);
    row.rhs /= c;

    for (const p of pivots.values()) {
      const pc = p.coef.get(v);
      if (!pc) continue;
      for (const [k, x] of row.coef) {
        const n = (p.coef.get(k) ?? 0) - pc * x;
        Math.abs(n) < 1e-9 ? p.coef.delete(k) : p.coef.set(k, n);
      }
      p.rhs -= pc * row.rhs;
    }

    pivots.set(v, row);
  }

  return (id: string) => {
    const row = pivots.get(id);
    return row && row.coef.size === 1 ? Math.round(row.rhs) : undefined;
  };
};

const xs = solve(equations.map(([x]) => x));
const ys = solve(equations.map(([, y]) => y));
const locate = (id: string) => {
  const [x, y] = [xs(id), ys(id)];
  return x === undefined || y === undefined ? 'unknown' : `${x},${y}`;
};

console.log('p1', locate('SHOVEL'));
console.log('p2', locate('X'));

timer.stop();
