function calculateTotal(){

var itemsArray = [
{name:"juice",price:50,quantity:3},
{name:"cookie",price:30,quantity:9},
{name:"shirt",price:880,quantity:1},
{name:"pen",price:100,quantity:2}
];

let total = 0;
let output="";

for(let i=0;i<itemsArray.length;i++){

let itemTotal=
itemsArray[i].price *
itemsArray[i].quantity;

output +=
`${itemsArray[i].name}
= ${itemTotal}<br>`;

total += itemTotal;

}

output += `<h3>Total = ${total}</h3>`;

document.getElementById("result")
.innerHTML=output;

}