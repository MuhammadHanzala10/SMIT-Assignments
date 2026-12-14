// Q1
function DisplayDate(){
    console.log("Current Date: " + new Date);
}


// Q2
function NameDisplay(){
    let firstName = prompt("Enter first name: ");
    let LastName = prompt("Enter last name: ");

    console.log("Greetings! " + firstName + " " + LastName)
}


// Q3
function Sum(){
    let num1 = +prompt("Enter first number: ")
    let num2 = +prompt("Enter second number: ")

    return (num1 + num2);
}


// Q4
function Calculator(num1, num2, operator){
    switch(operator){
        case "+":
            return (num1 + num2);
        case "-":
            return (num1 - num2);
        case "*":
            return (num1 * num2);
        case "/":
            return (num1 / num2);
        case "%":
            return (num1 % num2);
        default:
            return ("Invalid operation");
    }
}


// Q5
function Square(num){
    return (num**2);
}

// console.log(Square(+prompt("Enter number: ")));


// Q6
function Factorial(num){
    if (num == 0 || num == 1){
        return 1;
    }
    else if (num < 0){
        return NaN;
    }
    else{
        var result = 1;
        for (let i = 1; i <= num; i++){
        result = result * i;
        }
        return result;
    }
}

// console.log(Factorial(+prompt("Enter number: ")));


// Q7
function Counting(start, end){
    for (let i = start; i <= end; i++){
        console.log(i);
    }
}

// let start = +prompt("Enter start value: ");
// let end = +prompt("Enter end value: ");

// console.log(Counting(start, end));


// Q8
function Hypotenuse(base, perp){
    return (((base ** 2) + (perp ** 2)) ** 0.5);
}


// console.log(Hypotenuse(2, 4));


// Q9
function AreaTriangle(width, height){
    return (width * height);
}

// // as values
// console.log(AreaTriangle(2, 4));

// // as variables
// let w = +prompt("Enter triangle width");
// let h = +prompt("Enter triangle height");

// console.log(AreaTriangle(w, h));


// Q10
function isPalindrome(text){
    text = text.toLowerCase();

    let cleanedText = "";
    for (let i = 0; i < text.length; i++){
        let character = text[i];

        if ((character >= "a" && character <= "z") ||
            (character >= "0" && character <= "9")){
            cleanedText += character;
        }
    }

    let start = 0;
    let end = cleanedText.length - 1;

    while (start < end){
        if (cleanedText[start] !== cleanedText[end]){
            return false;
        }
        start++;
        end--;
    }

    return true;
}

// console.log(isPalindrome(prompt("Enter text to check: ")));


// Q11
