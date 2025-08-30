function change_click()
{
    var custome_div =document.getElementById("custome_div");
    var all_custome_div =document.getElementById("all_custome_div");

    custome_div.style.display="block" ;
    all_custome_div.style.display="block" ;
    
    
    // if(custome_div.style.display=="none")
    // {
    //    custome_div.style.display="block" ;
    // }
    // else
    // {
    //     custome_div.style.display="none"; 
    // }

    // if(all_custome_div.style.display=="none")
    // {
    //    all_custome_div.style.display="block" ;
    // }
    // else
    // {
    //     all_custome_div.style.display="none"; 
    // }

}

function remove_click()
{
    var custome_div =document.getElementById("custome_div");
    var all_custome_div =document.getElementById("all_custome_div");

    custome_div.style.display="none" ;
    all_custome_div.style.display="none" ;
}
   

function darkmode()
{

    var dark="css/darkmode.css";
    document.getElementById("theme").setAttribute("href",dark);
    window.localStorage.setItem("mode",dark);
   

}

function lightmode()
{

    var light="css/lightmode.css";
    document.getElementById("theme").setAttribute("href",light);
    window.localStorage.setItem("mode",light);
}
var mode=window.localStorage.getItem("mode");
if(mode)
{
    document.getElementById("theme").setAttribute("href",mode);
}

document.getElementById("changecolor").addEventListener("input",function(e)
{

    document.documentElement.style.setProperty("--thirdcolor",e.target.value);
    
     window.localStorage.setItem("color",e.target.value);
    
})
var savedcolor=window.localStorage.getItem("color");
if(savedcolor)
{

    document.documentElement.style.setProperty("--thirdcolor",savedcolor);
}



