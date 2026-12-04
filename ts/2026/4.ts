import { timer, getMatrixFromFile, transpose, sum } from '../utilities.ts';

timer.start();

const data = getMatrixFromFile<string>(4, '');

const calculate = (barcode: string[]): number => {
  for (let n = 1; n <= barcode.length; n++) {
    const parts = [];
    for (let i = 0; i < barcode.length; i += n) {
      parts.push(barcode.slice(i, i + n));
    }
    if (
      transpose(parts)
        .map(l => new Set(l.filter(c => c && c !== '?')).size)
        .every(s => s <= 1)
    ) {
      return n;
    }
  }
  return Infinity;
};

console.log('p1', sum(data.map(calculate)));
console.log('p2', calculate(data.flat()));

timer.stop();
