const prompt= require('prompt-sync')();
let Temp = parseInt(prompt("Enter an Temperture in Celcus"))
if(Temp < 0)
{
    console.log("Ice (Solid)")
}
else if(Temp >= 0 && Temp <= 99)
{
    console.log("Water (Liquid)")
}

else{
    console.log("Steam (Gas)")
}