const prompt= require('prompt-sync')();
let income = parseInt(prompt("Enter your income"))
if(income >= 0 && income <= 10000)
{
    console.log("You do not have to pay a income tax")
}
else if(income >= 10001 && income <= 30000)
{
    console.log("You have to pay 10% income tax")
}
else if(income >= 30001 && income <= 60000)
{
    console.log("You have to pay a 20% income tax")
}
else if(income >= 60001 && income <= 100000)
{
    console.log("You have to pay a 30% income tax")
}
else
{
    console.log("You have to pay a 40% income tax")
}