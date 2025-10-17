const prompt= require('prompt-sync')();
let BMI = parseInt(prompt("Enter an BMI index"))
if(BMI < 18.5)
{
    console.log("You are underweight")
}
else if(BMI >= 18.5 && BMI <= 24.9)
{
    console.log("You have Normal weight")
}
else if(BMI >= 25 && BMI <= 29.9)
{
    console.log("You are overweight")
}
else{
    console.log("You are obese")
}