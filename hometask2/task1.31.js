let order = {id: 101, product: "telefon", price: 3000000, status: "yangi"}
console.log(order.product)
order.count = 2;
order.total = order.price * order.count;
order.status = "Yetqazilmoqda";
delete order.id;
console.log(`${order.product} 2x = ${order.total}, holati: ${order.status}`);
