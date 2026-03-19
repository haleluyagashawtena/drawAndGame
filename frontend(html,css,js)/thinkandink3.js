
let txtinput=document.querySelector(".txtinput");
let addbtn=document.querySelector(".addbtn");
let catagoryslct=document.querySelector("#catagoryslct");
let difficultyslct=document.querySelector("#difficultyslct");
let container=document.querySelector(".container21")



addbtn.addEventListener("click" , function(){
let inputvalue=txtinput.value;
let selectedcatagory=catagoryslct.value;
let selecteddifficulty=difficultyslct.value;
let y=document.querySelectorAll(".row");
if(y.length===0){
     for(let i=0;i<3;i++){
        let newin=document.createElement("div");
        newin.classList.add("row");
        newin.classList.add("grid4");
        container.appendChild(newin);
    }

}
 y=document.querySelectorAll(".row");



    y[0].textContent=inputvalue;
    y[1].textContent=selectedcatagory;
    y[2].textContent=selecteddifficulty;
    for(let i=0;i<3;i++){
        y[i].classList.remove("row");
    }




});

