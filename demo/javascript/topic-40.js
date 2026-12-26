const item = { name: "Pen", stock: 5 };
const soldOut = { ...item, stock: 0 };
const list = [item];
const expanded = [...list, soldOut];
console.log(item.stock, soldOut.stock, expanded.length);

const stockLabel = data => data.shop?.stock ?? "Unknown";
console.log(stockLabel({ shop: { stock: 0 } }));
console.log(stockLabel({}));

/* Expected output
5 0 2
0
Unknown
*/
