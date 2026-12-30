let menu = document.getElementById("menu");
let btn = document.getElementById("btn");
btn.addEventListener("click", function() {
    if (menu.style.visibility === "hidden") 
        {
        menu.style.visibility = "visible";
    }
     else 
        {
        menu.style.visibility = "hidden";
    }
});