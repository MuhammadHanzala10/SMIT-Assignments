// Q1
let firstName = prompt("Enter your first name: ");
let lastName = prompt("Enter your last name: ");
let fullName = firstName + " " + lastName;
console.log("Hello, " + fullName + "!");

// Q2
let favPhone = prompt("Enter your favorite phone model: ");
console.log("My favorite phone is: " + favPhone);
console.log("Length of string: " + favPhone.length);

// Q3
let myString = "Pakistani";
console.log("Index of 'n': " + myString.indexOf('n'));

// Q4
myString = "Hello World";
console.log("Last index of 'l': " + myString.lastIndexOf('l'));

// Q5
myString = "Pakistani";
console.log("Character at index 3: " + myString.charAt(3));

// Q6
console.log("Hello, " + firstName.concat(" ", lastName) + "!");

// Q7
let city = "Hyderabad";
console.log("After replacement: " + city.replace("Hyder", "Islam"));

// Q8
let message = "Ali and Sami are best friends. They play cricket and football together.";
console.log(message.replace(/and/g, "&"));

// Q9
let myValue = "472";
console.log("Value: " + myValue);
console.log("Type: " + typeof myValue);
console.log("Value: " + parseInt(myValue));
console.log("Type: " + typeof parseInt(myValue));

// Q10
let inputString = prompt("Enter a string: ");
console.log("User input: " + inputString);
console.log("Upper case: " + inputString.toUpperCase());

// Q11
let inputString2 = prompt("Enter another string: ");
console.log("User input: " + inputString2);
console.log("Title case: " + inputString2.charAt(0).toUpperCase() + inputString2.slice(1));

// Q12
var num = 35.36;
console.log("Number: " + num.toString().replace(".", ""));