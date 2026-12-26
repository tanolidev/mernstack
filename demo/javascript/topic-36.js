function lineTotal(price, quantity) {
  const total = price * quantity;
  return total;
}
const books = lineTotal(120, 2);
const pens = lineTotal(30, 3);
console.log(books + pens);

const showTotal = function (n) {
  console.log(n);
};
const saved = showTotal(240);
console.log(saved);

/* Expected output
330
240
undefined
*/
