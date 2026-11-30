// Q1
let myChar = prompt("Enter a character: ");
let charcode = char.charCodeAt(0);

if(charcode >= 48 && charcode <= 57)
{
    console.log("Input is a number");
}
else if(charcode >= 65 && charcode <= 90)
{
    console.log("Input is an uppercase letter");
}
else if(charcode >= 97 && charcode <= 122)
{
    console.log("Input is a lowercase letter");
}
else
{
    console.log("Invalid input");
}

// Q2
let num1 = +prompt("Enter 1st number: ");
let num2 = +prompt("Enter 2nd number: ");

if (num1 > num2)
{
    console.log(num1);
}
else if (num1 < num2)
{
    console.log(num2);
}
else
{
    console.log("Numbers are equal");
}

// Q3
let number = +prompt("Enter a number: ");

if (number > 0)
{
    console.log("Positive");
}
else if (number < 0)
{
    console.log("Negative");
}
else
{
    console.log("Number is zero");
}

// Q4
let chara = prompt("Enter a character: ");

if (chara == 'a' || chara == 'e' || chara == 'i' || chara == 'o' || chara == 'u')
{
    console.log("Character is a vowel")
}

// Q5
let correctPassword = "abc123";
let enteredPassword = prompt("Enter your password:");

if (enteredPassword === null || enteredPassword === "")
{
    alert("Please enter your password");
}
else if (enteredPassword === correctPassword)
{
    alert("Correct! The password you entered matches the original password.");
}
else
{
    alert("Incorrect password");
}

// Q6
var greeting;
var hour = 13;

if (hour > 18)
{
    greeting = "Good day";
}
else
{
    greeting = "Good evening";
}

// Q7
let time = +prompt("Enter the time: ");

if (time >= 0000 && time < 1200)
{
    console.log("Good morning!");
}
else if (time >= 1200 && time < 1700)
{
    console.log("Good afternoon!");
}
else if (time >= 1700 && time < 2100)
{
    console.log("Good evening!");
}
else if (time >= 2100 && time < 2400)
{
    console.log("Good night!");
}