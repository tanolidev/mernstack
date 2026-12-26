const prices = [20, 30, 50, 15];
const higher = prices.filter(p => p > 25);
const labels = higher.map(p => "PKR " + p);
const total = higher.reduce((sum, p) => sum + p, 0);
console.log(higher.length);
console.log(labels.join(", "));
console.log(total);

/* Expected output
2
PKR 30, PKR 50
80
*/
