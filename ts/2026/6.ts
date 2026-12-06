import { timer, getSplittedDataFromFile } from '../utilities.ts';

timer.start();

type P = [number, number];

const calc_dist = (point: string) => {
  const distances = new Map<string, number>([[point, 0]]);

  for (const [cur, dist] of distances) {
    for (const con of manual.get(cur)!) {
      if (!distances.has(con)) {
        distances.set(con, dist + 1);
      }
    }
  }
  return distances;
};

const manual = getSplittedDataFromFile(6).reduce((m, line) => {
  const [id, connections] = line.split('-');
  const new_con = connections.split(',');
  const prev_con = m.get(id) ?? [];
  m.set(id, [...prev_con, ...new_con]);

  for (const con of new_con) {
    m.set(con, [id, ...(m.get(con) ?? [])]);
  }
  return m;
}, new Map<string, string[]>());

const corners = [...manual.entries()].filter(a => a[1].length == 2).map(a => a[0]);

const A = corners[0];
const distA = calc_dist(A);

const B = corners.slice(1).reduce((best, c) => (distA.get(c)! < distA.get(best)! ? c : best));

const distB = calc_dist(B);

const W = distA.get(B)!;

const grid = new Map<string, P>();

const C = Math.floor(W / 2);

for (const node of manual.keys()) {
  const c = (distA.get(node)! - distB.get(node)! + W) / 2;
  const r = distA.get(node)! - c;
  if (r == C && c == C) {
    console.log('p1', node);
  }

  grid.set(node, [r, c]);
}

const [p1, p2, p3]: P[] = [
  [47, 30],
  [29, 59],
  [56, 35],
];

const solveAffine = ([p1, p2, p3]: P[], [q1, q2, q3]: P[]) => {
  const [x1, y1] = p1,
    [x2, y2] = p2,
    [x3, y3] = p3;
  const det = x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2);

  const solve = (t1: number, t2: number, t3: number) => [
    (t1 * (y2 - y3) + t2 * (y3 - y1) + t3 * (y1 - y2)) / det,
    (t1 * (x3 - x2) + t2 * (x1 - x3) + t3 * (x2 - x1)) / det,
    (t1 * (x2 * y3 - x3 * y2) + t2 * (x3 * y1 - x1 * y3) + t3 * (x1 * y2 - x2 * y1)) / det,
  ];

  return [...solve(q1[0], q2[0], q3[0]), ...solve(q1[1], q2[1], q3[1])];
};

const T = solveAffine([grid.get('1')!, grid.get('2')!, grid.get('3')!], [p1, p2, p3]);

const apply = ([a, b, c, d, e, f]: number[], [x, y]: P): P => [a * x + b * y + c, d * x + e * y + f];

console.log('p2', apply(T, grid.get('2026')!).join(','));

timer.stop();
