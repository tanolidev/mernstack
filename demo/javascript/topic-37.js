const fare = (km, rate = 20) => km * rate;
console.log(fare(3));
console.log(fare(3, 25));
console.log(fare(3, 0));

function marksTotal(...marks) {
  let sum = 0;
  for (const mark of marks) sum += mark;
  return sum;
}
console.log(marksTotal(10, 15, 20));

/* Expected output
60
75
0
45
*/
