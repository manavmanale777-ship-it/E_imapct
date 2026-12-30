let btn1 = document.getElementById("button_2");
let btn2 = document.getElementById("button_4");
let btn3 = document.getElementById("button_3");
let btn4 = document.getElementById("button_5");
let card1 = document.querySelector(".Card_1");
let card2 = document.querySelector(".Card_2");
let card3 = document.querySelector(".Card_3");

btn1.addEventListener("click", function()
{
    document.querySelector(".card_2").style.zIndex = "4";
});

btn2.addEventListener("click", function()
{
    document.querySelector(".card_3").style.zIndex = "5";
});

btn3.addEventListener("click", function()
{
    document.querySelector(".card_1").style.zIndex = "7";
});

btn4.addEventListener("click", function()
{
    document.querySelector(".card_2").style.zIndex = "6";
});