let bikeName = ["RTR", "Pulsar", "MT15", "Xtreme"];
console.log(bikeName.push("Unicorn")); //add array at the end
console.log(bikeName);
console.log(bikeName.pop()); //remove one array of the end
console.log(bikeName);
console.log(bikeName.toString()); //convert all array into string

let superBike = ["RR1000", "HayaBusa", "R1", "CB1000"];
let bike = bikeName.concat(superBike); //joins multiple arrays and return result
console.log(bike);
console.log(bike.unshift("RR310")); //add new array at the beginning
console.log(bike);

console.log(bike.shift()); //remove one array from the beginning
console.log(bike);

let num = [10, 20, 30, 40, 50, 60, 70, 80];
console.log(num.slice(1, 4)); //

console.log(num.splice(3, 2, 101, 102));
console.log(num);

/*Create an array to store company "Bloomberg","Microsoft","Uber","Google","IBM","Netflix",
a) remove the first company from the array
b) remove uber and add ola in its place
c) add amazon at the end*/

let companiesName = [
  "Bloomberg",
  "Microsoft",
  "Uber",
  "Google",
  "IBM",
  "Netflix",
];
companiesName.shift();
console.log(companiesName);

companiesName.splice(2, 1, "OLA");
console.log(companiesName);

companiesName.push("Amazon");
console.log(companiesName);
