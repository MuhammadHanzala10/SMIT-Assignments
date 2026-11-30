// Q1
var city = prompt("Enter city name");
 
if(city === "Karachi");
{
    console.log('Welcome to the city of lights');
}

// Q2
var gender = prompt("Enter your gender");

if(gender === "male")
{
    console.log('Good Morning Sir');
}
else if(gender === "female")
{
    console.log("Good Morning Ma'am")
}
else
{
    console.log('invalid input');
}

// Q3
var signal = prompt("Enter the signal color: ");

if (signal == "red" || signal == "Red")
{
    console.log("Must stop");
}
else if (signal ==  "Yellow" || signal == "yellow")
{
    console.log("Ready to Move");
}
else
{
    console.log("Move now")
}

// Q4
var fuelRem = +prompt("Enter the remaining fuel: ")

if (fuelRem < 0.25)
{
    console.log("Please refill the fuel in your car")
}

// Q5

// a
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

// Returns True

// b
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

// Returns False

// c
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (--c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}

// Condition 2 and 3 are true

// d
var materialCost = 2000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("the cost equals");
}

// Returns true

// e
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}

// Returns True

// f
if ("car" < "cat") {
    alert("car is smaller than cat");
}

// If code block gets executed successfully.

// Q6

// Table issue

// Q7
let answer = 7;
let guess = +prompt("Enter number between 1 and 10: ");

if (answer == guess)
{
    console.log("Bingo! Correct answer");
}

else if (guess == answer + 1 || guess == answer - 1)
{
    console.log("Close enough to the correct answer");
}

else
{
    console.log("Incorrect answer.");
}

// Q8
let num = +prompt("Enter a number: ");

if ((num/3) == 1)
{
    console.log("Is divisible by 3");
}
else
{
    console.log("Not divisible by 3");
}

// Q9
let inp = +prompt("Enter a number: ");

if (inp == 0)
{
    console.log("Number is 0");
}
else if ((inp / 2) == 1)
{
    console.log("Number is even");
}
else
{
    console.log("Number is odd");
}

// Q10
let temprature = +prompt("Enter the temprature: ")

if (temprature > 40)
{
    console.log("It is too hot outside.");
}
else if (temprature > 30)
{
    console.log("The weather today is normal.");
}
else if (temprature > 20)
{
    console.log("Today's weather is so cool.");
}
else
{
    console.log("OMG! Today's weather is so cool.")
}

// Q11
let num1 = +prompt("Enter 1st Number: ");
let num2 = +prompt("Enter 2nd Number: ");
let operation = +prompt("Select an operation: 1. Addition 2. Subtraction 3. Multiplication 4. Division 5. Modulus")

switch (operation)
{
    case 1:
        console.log("Addition: " + (num1 + num2));
        break;
    case 2:
        console.log("Subtraction: " + (num2 - num1));
        break;
    case 3:
        console.log("Multiplication: " + (num1 * num2));
        break;
    case 4:
        console.log("Division: " + (num1 / num2));
        break;
    case 5:
        console.log("Modulus: " + (num1 % num2));
        break;
    default:
        console.log("Invalid operation input")
        break;
}