const prompt= require('prompt-sync')();
let day= parseInt(prompt("Enter a number 1-7"))
if(day == 1)
{
    console.log("It's Monday")
}
else if(day == 2)
{
    console.log("It's Tuesday")
}
else if(day == 3)
{
    console.log("It's Wednesday")
}
else if(day == 4)
{
    console.log("It's Thursday")
}
else if(day == 5)
{
    console.log("It's Friday")
}
else if(day == 6)
{
    console.log("it's Saturday")
}
else if(day == 7)
{
    console.log("It's Sunday")
}
else
{
    console.log("invald")
}