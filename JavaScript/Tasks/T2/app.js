// // Q1
// let age = +prompt("Enter student age: ");

// if (age >= 18){
//     console.log("You are eligible");
// } else {
//     console.log("You are not eligible");
// }

// // Q2
// let fullName = prompt("Enter full student name");

// console.log("Uppercase: " + fullName.toUpperCase());
// console.log("Length: " + (fullName.length));

// switch (fullName.indexOf("Hasan"))
// {
//     case -1:
//         console.log("The name does not contain Hasan");
//         break;
//     default:
//         console.log("The name does contain Hasan");
//         break;
// }

// // Q3
// let num = +prompt("Enter a number: ");

// if (num != 0){
//     if (num > 0){
//         console.log("Number is positive");
//     } else {
//         console.log("Number is negative");
//     }

//     if((num/2) == 1){
//         console.log("Number is even");
//     } else {
//         console.log("Number is odd");
//     }
// } else {
//     console.log("Number is 0");
// }

// // Q4
// for (let i = 2; i < 11; i += 2){
//     console.log(i);
// }

// // Q5
// let array = ["Ali", "Ahmed", "Sara", "Usman"];
// array.push(prompt("Enter a name to add the array: "));
// array.shift();
// console.log("Length of array: " + array.length);
// console.log(array);

// // Q6
// function CalculateGrade(marks){
//     if(marks >= 80){
//         return "A Grade";
//     } else if (marks >= 70 && marks < 80) {
//         return "B Grade";        
//     } else if (marks >= 60 && marks < 70) {
//         return "C Grade";
//     } else if (marks >= 50 && marks < 60) {
//         return "D Grade";
//     } else {
//         return "Fail";
//     }
// }

// console.log(CalculateGrade(prompt("Enter marks: ")));

// // Q7
// let numArray = [10, 25, 30, 45, 50, 65, 70];
// let sum = 0;

// for (let i = 0; i < numArray.length; i++) {
//     if(numArray[i] > 30){
//         console.log(numArray[i]);
//     }
//     sum = sum + numArray[i];
// }
// console.log("The sum is: " + sum);
// console.log("The average is: " + (sum/(numArray.length)));

// // Q8
// let myString = "javascript";

// for (let i = 0; i < myString.length; i++) {
//     console.log(myString[i]);
// }

// // Q9
// let numberArray = [12, 45, 7, 89, 34, 2, 56];
// let largest = numberArray[0];
// let smallest = numberArray[0];

// for (let i = 0; i < numberArray.length; i++) {
//     if (numberArray[i] > largest) {
//         largest = numberArray[i];
//     }
//     if (numberArray[i] < smallest) {
//         smallest = numberArray[i];
//     }
// }
// console.log("Largest: " + largest);
// console.log("Smallest: " + smallest);