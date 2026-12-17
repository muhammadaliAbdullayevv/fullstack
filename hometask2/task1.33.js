let room = {number:305, type:"standard", price: 400000, isfree: true};
room.isfree = false
room.type = "lyuks";
room.price = 650000;
room.guest = "Rustam";
room.nights = 3;
room.total = room.nights * room.price;
delete room.number;
console.log(room)

//amount of total is 1950000