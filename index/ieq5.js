const prompt= require('prompt-sync')();
let color = prompt("Enter color")
if(color == "red")
{
    console.log("Stop")
}
else if(color == "yellow")
{
    console.log("yeld")
}
else if(color == "green")
{
    console.log("go")
}
else{
    console.log("Invald")
}