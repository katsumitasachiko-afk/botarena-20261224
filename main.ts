// Freight Compass: start one point above cost. Charge more when capacity
// is scarce or profit per unit is low. Seat 2 discounts a point to break ties.
const fs = require('node:fs');
const path = require('node:path');

function bid(order, size, ceiling, capacity, seat) {
  const cost = 3 * size;
  if (capacity < size || ceiling <= cost) return 'pass';

  const floor = cost + 1;
  const remaining = 31 - order;
  // Compare capacity with demand at three units per order (the midpoint size).
  const demand = 3 * remaining;
  const scarcity = demand / (demand + capacity);
  // Cost / ceiling equals 3 / (3 + available profit per unit).
  const pressure = (scarcity + cost / ceiling) / 2;
  const premium = Math.floor((ceiling - floor) * pressure);
  const quote = floor + premium - (seat === 2 ? 1 : 0);
  return Math.max(floor, Math.min(ceiling, quote));
}

const input = process.env.MAKEFUN_INPUT_DIR || '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const [file] = fs.readdirSync(input);
const lines = fs.readFileSync(path.join(input, file), 'utf8').split('\n');
const count = Number(lines[0]);
const answers = [];
for (let i = 1; i <= count; i++) {
  answers.push(bid(...lines[i].split(' ').map(Number)));
}
const id = path.basename(file, '.in');
fs.writeFileSync(path.join(output, `${id}.out`), answers.join('\n') + '\n');
