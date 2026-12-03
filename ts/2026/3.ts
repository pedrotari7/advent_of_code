import { timer, getPointArrayFromMatrix, SetS } from '../utilities.ts';

timer.start();

const data = getPointArrayFromMatrix(3, c => c === '#', '');

const set = new SetS(data);

let [p1, p2] = [0, 0];

for (let i = 0; i < data.length; i++) {
  for (let j = i + 1; j < data.length; j++) {
    let [a, b] = [data[i], data[j]];
    if (b.x < a.x || a.y == b.y) continue;
    const [xgap, ygap] = [b.x - a.x, b.y - a.y];
    const [c, d] = [
      { x: a.x - ygap, y: a.y + xgap },
      { x: b.x - ygap, y: b.y + xgap },
    ];
    if (set.has(c) && set.has(d)) {
      if (a.x == b.x) p1++;
      p2++;
    }
  }
}

console.log('p1', p1);
console.log('p2', p2);

timer.stop();
