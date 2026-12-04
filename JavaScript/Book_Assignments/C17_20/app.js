// Q1
let array2D = [["","",""],["","",""],["","",""]];

// Q2
let my2DArray = [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1]];

// Q3
for (let i = 1; i < 11; i++)
{
    console.log(i);
}

// Q4
let num = +prompt("Enter a number: ");
let len = +prompt("Enter length of multiplication table: ");

for (let i = 1; i < len + 1; i++)
{
    console.log(num * (i));
}

// Q5
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruits.length; i++)
{
    console.log("Element at index " + i + " is " + fruits[i]);
}

// Q6

for (let i = 0; i < 10; i++)
{
    console.log("Counting: ");
    console.log(i);

    console.log("Reverse Counting: ");
    console.log(10 - i);
}

for (let i = 0; i < 21; i += 2)
{
    console.log("Even:");
    console.log(i);

    console.log("Odd:");
    console.log(i + 1);

    console.log("Series:");
    console.log(i + "k");
}

// Q7
let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let search = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

for (let i = 0; i < A.length; i++)
{
    if (search === A[i])
    {
        console.log(search + " is available at index " + i + " in our bakery.");
    }
    else
    {
        console.log("We are sorry. " + search + " is not available in our bakery.");
    }
}

// Q8
A = [24, 53, 78, 91, 12];
let largest = A[0];

for (let i = 0; i < A.length-1; i++)
{
    if (A[i + 1] > largest)
    {
        largest = A[i + 1];
    }
}
console.log("The largest number is " + largest);

// Q9
A = [24, 53, 78, 91, 12];
let smallest = A[0];

for (let i = 0; i < A.length-1; i++)
{
    if (A[i + 1] < smallest)
    {
        smallest = A[i + 1];
    }
}
console.log("The smallest number is " + smallest);

// Q10
for (let i = 0; i < 21; i++)
{
    console.log(i * 5);
}


//                                                                             END OF FILE