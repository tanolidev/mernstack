const items = [
  { name: "Notebook", price: 120 },
  { name: "Pen", price: 30 }
];
const quantity = Number("3");
console.log(items[0].name);
console.log(items[1]["price"] * quantity);
console.log(Array.isArray(items), items.length);

/* Expected output
Notebook
90
true 2
*/
