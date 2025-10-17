const prompt= require('prompt-sync')();
let sy = parseInt(prompt("Enter your Systolic value"))
let di = parseInt(prompt("Enter your Diastolic value"))
if(sy < 120 && di < 80)
{
    console.log("Normal")
}
else if(sy >= 120 && sy <= 129 && di < 80)
{
    console.log("Elevated")
}
else if(sy >= 130 && sy <= 139 || di >= 80 && di <= 89)
{
    console.log("High BP Stage 1")
}
else if(sy >= 140 && sy <= 180 || di >= 90 && di <= 120)
{
    console.log("High BP Stage 2")
}
else if(si > 180 || di > 120)
{
    console.log("Hypertensive Crisis")
}