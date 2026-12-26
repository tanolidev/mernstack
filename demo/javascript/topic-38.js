function makeCounter() {
  let count = 0;
  return function next() {
    count += 1;
    return count;
  };
}
const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), b());

/* Expected output
1 2 1
*/
