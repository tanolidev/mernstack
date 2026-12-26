const item = { name: "Notebook", price: 120 };
const sizes = ["A4", "A5"];
const [first, second] = sizes;
const { price, name: title } = item;
const label = `${title} (${first}) costs PKR ${price}`;
console.log(label);

const { stock = 0 } = item;
console.log(`Stock: ${stock}`);

/* Expected output
Notebook (A4) costs PKR 120
Stock: 0
*/
