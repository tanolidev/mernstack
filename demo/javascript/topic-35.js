for (let i = 1; i <= 5; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  console.log(i);
}

const names = ["Waleed", "Ali", "Ahmed"];
for (const name of names) console.log(name);
const student = { name: "Ali", marks: 82 };
for (const key in student) console.log(key, student[key]);

/* Expected output
1
3
4
Waleed
Ali
Ahmed
name Ali
marks 82
*/
