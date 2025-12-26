// For Loop
for (let i = 1; i <= 10; i++) {
  console.log(i, "I am learning JavaScript");
}
// sum of first five number
let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum = sum + i;
}
console.log("sum of first five numbers is =", sum);

// while loop
let j = 1;
while (j <= 10) {
  console.log("Hello World");
  j++;
}

// for-of-loop
let itera = "Good Morning";
let leng = 0;
for (let i of itera) {
  console.log("value=", i);
  leng++;
}
console.log(leng);

//for-in loop
let obj = {
  fullName: "Rahul Shah",
  address: "Gongabu",
  gender: "Male",
  age: 22,
};
for (let key in obj) {
  console.log("Key=", key, "and value=", obj[key]);
}

//print even number between 1 to 100
for (i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
