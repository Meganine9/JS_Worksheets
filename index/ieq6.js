const prompt= require('prompt-sync')();
let month = parseInt(prompt("Enter number 1-12"))
if(month == 1 ||month == 2 ||month == 12)
{
    console.log("Winter")
}
else if(month == 3 ||month == 4 || month == 5 )
{
    console.log("Spring")
}
else if(month == 6 ||month == 7 ||month == 8 )
{
    console.log("Summer")
}
else if(month == 9 ||month == 10 ||month == 11)
{
    console.log("Fall")
}
else{
    console.log("Invald")
}