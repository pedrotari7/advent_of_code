import { timer, getSplittedDataFromFile } from '../utilities.ts';

timer.start();

const commands = getSplittedDataFromFile(2, '');

const pattern = 'roygbvroygbv';

const distances = new Map<string, number>();

for (let i = 0; i <= 5; i++) {
  for (let j = i + 1; j <= i + 6; j++) {
    distances.set(`${pattern[i]}${pattern[j]}`, j - i);
  }
}

const calc = (commands: string[]) =>
  commands.reduce<[number, string]>(
    ([total, curr], next) => [total + (distances.get(curr + next) ?? 0), next],
    [0, 'r']
  )[0];

const pat = pattern.slice(1, 7);

console.log('p1', calc(commands));
console.log('p2', calc(commands.toSorted((a, b) => pat.indexOf(b) - pat.indexOf(a))));

timer.stop();
