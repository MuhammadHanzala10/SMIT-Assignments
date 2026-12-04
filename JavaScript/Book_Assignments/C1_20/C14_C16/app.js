// Q1
let studentNamesLit = [];

// Q2
let studentNamesObj = new Array();

// Q3
let stringArray = ["string1", "string2", "string3"];

// Q4
let numberArray = [1, 2, 3, 4, 5];

// Q5
let booleanArray = [true, false, true, false];

// Q6
let mixedArray = ["string", 1, true, null, undefined];

// Q7
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// Q8
let studentNames = ["Micheal", "John", "Tony"];
let studentScores = [320, 230, 480];

for (let i = 0; i < studentNames.length; i++)
{
    console.log("score of " + studentNames[i] + " is " + studentScores[i] + ". Percentage: " + (studentScores[i] / 500 * 100) + "%");
}

// Q9
let colorNames = ["Red", "Green", "Blue"];
console.log(colorNames);

let newColor = prompt("Enter a color to add at the beginning: ");
colorNames.unshift(newColor);
console.log(colorNames);

newColor = prompt("Enter a color to add to the end: ");
colorNames.push(newColor);
console.log(colorNames);

colorNames.unshift("Purple", "Orange");
console.log(colorNames);

colorNames.shift();
console.log(colorNames);

colorNames.pop();
console.log(colorNames);

let indexToAdd = +prompt("Enter the index to add a color: ");
let colorNum = +prompt("Enter the number of colors to add: ");
colorNames.splice(indexToAdd, colorNum);
console.log(colorNames);

// Q10
let studentScore = [320, 230, 480, 120];
console.log(studentScore.sort());

// Q11
let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = cities.slice(2, 4);
console.log(selectedCities);

// Q12
let arr = ["This", "is", "my", "cat"];
console.log(arr.join(" "));

// Q13
let devices = ["Keyboard", "Mouse", "Printer", "Monitor"];

for (let i = 0; i < devices.length; i++)
{
    console.log("Out: " + devices[i]);
}

// Q14
let devices2 = ["Keyboard", "Mouse", "Printer", "Monitor"];
for (let i = devices2.length - 1; i >= 0; i--)
{
    console.log("Out: " + devices2[i]);
}

// Q15
let phoneManufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (let i = 0; i < phoneManufacturers.length; i++)
{
    document.write("<option>" + phoneManufacturers[i] + "</option>");
}
document.write("</select>");