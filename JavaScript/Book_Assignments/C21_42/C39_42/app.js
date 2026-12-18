// Q1
function Power(a, b){
    return (a**b);
}

// console.log(Power(2,4));

// Q2
function LeapYear(year){                        //Remove year from arguments and remove comment to test for current date
    // year = new Date().getFullYear();
    if ((year % 4) === 0){
        return true;
    }
    else{
        return false;
    }
}

// console.log(LeapYear(2026))

// Q3
function CalculateS(a, b, c){
    return (a + b + c) / 2;
}
function CalculateArea(a, b, c, S){
    return (S)*(S-a)*(S-b)*(S-c);
}

// a = 8;
// b = 7;
// c = 10;
// console.log(CalculateArea(a, b, c, CalculateS(a, b, c)));

// Q4
