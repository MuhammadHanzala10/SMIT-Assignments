// Q1
let integer = +prompt("Enter an integer: ");
console.log("number: ", integer);
console.log("round off value: ", Math.round(integer));
console.log("floor value: ", Math.floor(integer));
console.log("ceil value: ", Math.ceil(integer));

// Q2
let negfloat = +prompt("Enter a negative floating point number: ");
console.log("round off value: ", Math.round(negfloat));
console.log("floor value: ", Math.floor(negfloat));
console.log("ceil value: ", Math.ceil(negfloat));

// Q3
console.log("absolute value of number: ", Math.abs(negfloat));

// Q4
    console.log("random dice value: ", Math.floor(Math.random() * 6) + 1);

// Q5
let coinSide = Math.round(Math.random());
if (coinSide === 0) {
    console.log("random coin value: Heads");
} else {
    console.log("random coin value: Tails");
}

// Q6
let randomNumber = Math.floor(Math.random() * 100) + 1;
console.log("random number between 1 and 100: ", randomNumber);

// Q7
let userWeight = prompt("Enter your weight in kilograms: ");

switch (userWeight.indexOf('k'))
{
    case -1:
        console.log("The weight of user is " + userWeight + " kilograms");
        break;
    default:
        console.log("The weight of the user is " + userWeight.slice(0, userWeight.indexOf('k')) + " kilograms");
        break;
}

// Q8
let randNumber = Math.floor(Math.random() * 10) + 1;
let guess = +prompt("Enter a number between 1 and 10")

if (randNumber == guess){
    console.log("Congratulations, you guessed correctly.");
} else {
    console.log("You guessed incorrectly.")
}