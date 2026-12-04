var again = true;

while (again == true)
{
    let request = +prompt("Enter 1 to play |------| Enter any character to end");
    if (request != 1)
    {
        again = false;
    }
    
    else if (again == true)
    {
        const answer = Math.floor(Math.random()*100) + 1;

        for (let i = 0; i < 20; i++)
        {
            let guess = +prompt("Attempt number " + (i+1) + ". Enter the number: ");
            
            switch (true)
            {
                case guess === answer:
                    alert("Correct answer!");
                    flag = true;
                    break;
                case guess < answer:
                    alert("Incorrect answer, The correct answer is higher.");
                    continue;
                case guess > answer:
                    alert("Incorrect answer, The correct answer is lower.");
                    continue;
                default:
                    alert("Invalid input, Please enter a number.");
            }
        }
    }
}