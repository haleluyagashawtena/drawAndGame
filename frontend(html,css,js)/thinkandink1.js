let playernums = document.querySelector("#np");
let box1=document.querySelector(".box1");


playernums.addEventListener("input",function(event){
let pnums=event.target.value;
let input=document.querySelectorAll(".nameInput");
input.forEach(function(inp){
    inp.remove();
});

for(let i=0;i<pnums;i++){
    let newnameinput=document.createElement("input");
    newnameinput.type="text";
    newnameinput.placeholder=`enter player ${i+1}'s name`;
    newnameinput.classList.add("nameInput");
    box1.append(newnameinput);


}

});