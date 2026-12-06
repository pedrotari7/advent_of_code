import { timer, getSplittedDataFromFile, int10 } from '../utilities.ts';

timer.start();

type Inst =
  | { inst: 'append'; value: string }
  | { inst: 'replace'; from: string; to: string }
  | { inst: 'mult'; value: number }
  | { inst: 'div'; value: number }
  | { inst: 'bksp' }
  | { inst: 'oct' };

const instructions: Inst[] = getSplittedDataFromFile(5, ' ').map(inst => {
  inst = inst.replace('[', '').replace(']', '');
  if (inst.includes('*')) {
    return { inst: 'mult', value: int10(inst.split('*')[1]) };
  } else if (inst.includes('/')) {
    return { inst: 'div', value: int10(inst.split('/')[1]) };
  } else if (inst.includes('->')) {
    const [from, to] = inst.split('->');
    return { inst: 'replace', from, to };
  } else if (inst.includes('oct')) {
    return { inst: 'oct' };
  } else if (inst.includes('bksp')) {
    return { inst: 'bksp' };
  } else {
    return { inst: 'append', value: inst };
  }
});

const compute = (instruction: Inst, value: string): string => {
  switch (instruction.inst) {
    case 'append':
      if (value === '0') value = '';
      return value + instruction.value;
    case 'replace':
      return value.replaceAll(instruction.from, instruction.to);
    case 'mult':
      return `${int10(value) * instruction.value}`;
    case 'div':
      return `${Math.floor(int10(value) / instruction.value)}`;
    case 'bksp':
      const red = value.slice(0, -1);
      return red.length ? red : '0';
    case 'oct':
      return int10(value).toString(8);
  }
};

const seen = new Set<string>();

const queue: { depth: number; value: string }[] = [{ depth: 0, value: '0' }];

let p1 = 0;
let p2 = 0;

while (queue.length) {
  const { depth, value } = queue.shift()!;
  const n = int10(value);
  if (depth <= 3) p1 += n;
  p2 += n;

  for (const inst of instructions) {
    const new_value = compute(inst, value);
    if (new_value.length <= 4 && !seen.has(new_value)) {
      seen.add(new_value);
      queue.push({ depth: depth + 1, value: new_value });
    }
  }
}

console.log('p1', p1);
console.log('p2', p2);

timer.stop();
