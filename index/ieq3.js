const prompt= require('prompt-sync')();
let age = parseInt(prompt("Enter an age"))
if(age >= 0 && age <= 12)
{
    console.log("That is a child")
}
else if(age >= 13 && age <= 19)
{
    console.log("That is a teen")
}
else if(age >= 20 && age <= 59)
{
    console.log("That is a Adult")
}
else{
    console.log("That is a Senior")
}