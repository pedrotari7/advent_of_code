import { timer, getIntArrayFromFile, mult, occurrences } from '../utilities.ts';

timer.start();

const data = getIntArrayFromFile(1);

const oc = [...occurrences(data).entries()];

const res = (arr: [number, number][]) => mult(arr.slice(0, 3).map(a => a[0]));

console.log('p1', res(oc.toSorted((a, b) => b[1] - a[1])));
console.log('p2', res(oc.toSorted((a, b) => a[1] - b[1])));

timer.stop();
