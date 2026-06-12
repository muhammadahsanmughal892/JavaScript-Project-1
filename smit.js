alert("Welcome to JS and Let's add 2 numbers");

let number1 = prompt("Enter first number:");
let number2 = prompt("Enter second number:");

number1 = Number(number1);
number2 = Number(number2);

let sum = number1 + number2;
let sub = number1 - number2;

let percentage = (sum / 2) * 100;

alert("Sum: " + sum + "\nSubtraction: " + "\nBonus %: " + percentage + "%");
