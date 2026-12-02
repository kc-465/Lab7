// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
const namePer = "Kenny";
const nameCity = "Mississauga";
let visitTotal = 0;
visitCount = visitTotal + 1;

console.log(`Hello, ${namePer} from ${nameCity}. Visits: ${visitCount}`);
// show("");

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  let ticketType;
  if (age < 12) {
    ticketType = "Child";
  } else if (age < 65) {
    ticketType = "Adult";
  } else {
    ticketType = "Senior";
  }
  return ticketType;
}

console.log(ticketLabel(8));
console.log(ticketLabel(30));
console.log(ticketLabel(70));
// show("");

// Task 3: Array of places
const arrayPlace = ["Toronto", "Mississauga", "Brampton", "Oakville", "Hamilton"];

for (const element of arrayPlace) {
  console.log(element);
}
// show("");

// Task 4: Array of objects
let arrayObj = [
  {id: 111, pname:"Coffee", pcat:"Drinks", price: 2.99},
  {id: 112, pname:"Water", pcat:"Drinks", price: 0},
  {id: 113, pname:"Cookie", pcat:"Snacks", price: 3.99},
  {id: 114, pname:"Sandwich", pcat:"Meals", price: 7.99},
]

console.log(`Product: ${arrayObj[0].pname}, Category: ${arrayObj[0].pcat}, Price: ${arrayObj[0].price}`)
console.log(`Product: ${arrayObj[1].pname}, Category: ${arrayObj[1].pcat}, Price: ${arrayObj[1].price}`)
console.log(`Product: ${arrayObj[2].pname}, Category: ${arrayObj[2].pcat}, Price: ${arrayObj[2].price}`)
console.log(`Product: ${arrayObj[3].pname}, Category: ${arrayObj[3].pcat}, Price: ${arrayObj[3].price}`)
// show("");

// Task 5: Function with a loop (totalPrice)

