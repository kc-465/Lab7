// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const namePer = "Kenny";
const nameCity = "Mississauga";
let visitTotal = 0;
visitCount = visitTotal + 1;

show(`Hello, ${namePer} from ${nameCity}. Visits: ${visitCount}`);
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

show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));

// Task 3: Array of places
const arrayPlace = ["Toronto", "Mississauga", "Brampton", "Oakville", "Hamilton"];

for (const element of arrayPlace) {
  show(element)
}

// Task 4: Array of objects
let arrayObj = [
  {id: 111, pname:"Coffee", pcat:"Drinks", price: 2.99},
  {id: 112, pname:"Water", pcat:"Drinks", price: 0.09},
  {id: 113, pname:"Cookie", pcat:"Snacks", price: 3.99},
  {id: 114, pname:"Sandwich", pcat:"Meals", price: 7.99},
]

for (const object of arrayObj) {
  show(`Product Info: ${object.id}: ${object.pname} (${object.pcat}) - ${object.price}`)
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;
  for (const num of items) {
    total += num;
  }
  return total;
}

show(totalPrice([2.99, 0, 3.99, 7.99]));

