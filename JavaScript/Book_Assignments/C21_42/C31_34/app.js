// // Q1
// console.log(new Date());

// // Q2
// console.log(new Date().getMonth());

// // Q3
// var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var today = dayNames[new Date().getDay()];
// alert("Today is " + today);

// // Q4
// if ((new Date().getDay()) == 0 || (new Date().getDay()) == 6){
//     console.log("It's Fun day")
// }

// // Q5
// if ((new Date().getDate()) > 16){
//     console.log("First fifteen days of the month");
// } else {
//     console.log("Last days of the month");
// }

// // Q6
// console.log("Current Date: " + (new Date()));
// console.log("Elapsed milliseconds since January 1, 1970: " + (new Date().getTime()));
// console.log("Elapsed minutes since January 1, 1970: " + ((new Date().getTime())/(1000*60)));

// // Q7
// if ((new Date().getHours()) > 11){
//     console.log("It's AM");
// } else {
//     console.log("It's PM");
// }

// // Q8
// var laterDate = new Date(2020, 11, 31);
// console.log("Later date: " + laterDate);

// // Q9
// let date = new Date();
// let ramadan1 = new Date(2015, 5, 18);
// let daysPassed = Math.floor((date.getTime() - ramadan1.getTime()) / (100 * 60 * 60 * 24));

// console.log(daysPassed + " days have passed since 1st Ramadan, 2015");

// // Q10
// let refDate = new Date(2015, 11, 5, 22, 7, 15);
// let difference = Math.floor((new Date().getTime()) - refDate.getTime());

// console.log("On reference date " + refDate + ", " + difference + " seconds had passed since beginning of 2015");

// // Q11
// let currentDate = new Date();
// let oneHourAgo = new Date(currentDate);
// oneHourAgo.setHours(oneHourAgo.getHours() - 1);

// console.log("current date: " + currentDate);
// console.log("1 hour ago, it was " + oneHourAgo);

// // Q12
// let dateBeforeHundredYears = new Date();
// dateBeforeHundredYears.setFullYear(dateBeforeHundredYears.getFullYear() - 100);

// alert("100 years back, it was " + dateBeforeHundredYears);

// // Q13
// let age = prompt("Enter your age:");
// let birthYear = new Date().getFullYear() - Number(age);

// console.log("Your age is " + age);
// console.log("Your birth year is " + birthYear);

// Q14
let customerName = prompt("Enter customer name:");
let currentMonth = prompt("Enter current month:");
let numberOfUnits = Number(prompt("Enter number of units:"));
let chargesPerUnit = Number(prompt("Enter charges per unit:"));
let latePaymentSurcharge = 350;

let netAmount = numberOfUnits * chargesPerUnit;
let grossAmount = netAmount + latePaymentSurcharge;

console.log("K-Electric Bill");
console.log("Customer Name: " + customerName);
console.log("Month: " + currentMonth);
console.log("Number of units: " + numberOfUnits);
console.log("Charges per unit: " + Math.round(chargesPerUnit));
console.log("Net Amount Payable (within Due Date): " + Math.round(netAmount));
console.log("Late Payment Surcharge: " + Math.round(latePaymentSurcharge));
console.log("Gross Amount Payable (after Due Date): " + Math.round(grossAmount));


//  END OF FILE