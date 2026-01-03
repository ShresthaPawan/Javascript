const { use } = require("react");

let str = "Hello, World!";
console.log(str.length);
console.log(str[0]);

let obj = {
  item: "Pen",
  cost: 10,
  brand: "Natraj",
};
console.log(
  "The cost of",
  obj.item,
  "is Rs",
  obj.cost,
  "as its brand is",
  obj.brand
);
let output = `The cost of ${obj.item} is Rs ${obj.cost} as its brand is ${obj.brand}`; //using template laterals
console.log(output);

let upper = "Hello guys";
console.log(upper.toUpperCase()); //Makes all letter capital

let lower = "MY NAME IS PAWAN SHRESTHA";
let lower2 = lower.toLowerCase(); //Makes all letter small
console.log(lower2);

let noSpace = "       Hello World!, I    am Pawan.      ";
console.log(noSpace.trim()); //removes all the space of before and after of content

let sli = "0123456789";
let sli1 = "Hello World";
console.log(sli.slice(3, 9)); // helps to give value from some point to some point
console.log(sli1.slice(2, 7));

console.log(sli.concat(sli1)); //add multiple strings
console.log("Checking " + sli + sli1);

let rep = "Bananananana";
console.log(rep.replace("B", "A"));
console.log(rep.replace("na", "p")); //only replaces first occurence
console.log(rep.replaceAll("na", "p"));

// Prompt the user to enter their full name. Generate a username for them on the input. Start username with @lower, followed by their fullname and ending with the fullname length
let userName = prompt("Enter your full name:");
let low = userName.toLowerCase();
let userLength = userName.length;
console.log("@" + low + userLength);
