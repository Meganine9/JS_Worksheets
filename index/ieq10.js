const prompt= require('prompt-sync')();
let credit = parseInt(prompt("Enter your Credit score"))
if(credit >= 800 && credit <= 850)
{
    console.log("Exceptional - Best rates available")
}
else if(credit >= 740 && credit <= 799)
{
    console.log("Very Good - Better than average")
}
else if(credit >= 670 && credit <= 739 )
{
    console.log("Good - Near or above average")
}
else if(credit >= 580 && credit <= 669)
{
    console.log("Fair - Below average")
}
else if(credit >= 300 && credit <= 579 )
{
    console.log("Poor - Credit may be denied")
}
else
{
    console.log("Invalid")
}