const students = ["Ali", "Ayesha", "Noor"];
let present = 0;
for (const student of students) {
  present += 1;
  console.log(student, present);
}
console.log("Total", present);

/* Expected output
Ali 1
Ayesha 2
Noor 3
Total 3
*/
