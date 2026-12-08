import { timer, getSplittedDataFromFile, int10, max } from '../utilities.ts';

timer.start();

const data = getSplittedDataFromFile(8).map(l => l.split(': ').pop()!);

const seed = data[0].split('');
const pstart = int10(data[1]);
const plen = int10(data[2]);

const seedLength = seed.length;

const quadratic = (a: number, b: number, c: number) => {
  const s = Math.sqrt(b * b - 4 * a * c);
  return Math.ceil(max([(-b + s) / (2 * a), (-b - s) / (2 * a)]));
};

const added = (stepCount: number) => (stepCount * (stepCount + 1)) / 2;

const letterAt = (position: number): string => {
  while (position > seedLength) {
    const positionAfterSeed = position - seedLength;
    const step = quadratic(1, 1, -2 * positionAfterSeed);
    const offsetInBlock = positionAfterSeed - added(step - 1);
    position = 2 * step - offsetInBlock;
  }
  return seed[position - 1];
};

const readPassword = (startPosition: number) =>
  Array.from({ length: plen }, (_, i) => letterAt(startPosition + i)).join('');

console.log('p1', readPassword(pstart));
console.log('p2', readPassword(pstart + 100_000_000_000_000));

timer.stop();
