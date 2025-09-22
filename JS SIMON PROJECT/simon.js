let gameseq=[];
let userseq=[];

let started=false;
let level=0;

let h2=document.querySelector("h2");

let btn=["yellow","red","purple","green"];

document.addEventListener("keypress",function(){
    if(started==false){
    console.log("Game started");
    started=true;
    }
    levelup();
});

function gameFlash(btn){
btn.classlist.add("flash");
setTimeout(function(){
    btn.classlist.remove("flash");
},250); 

}

function userFlash(btn){
btn.classlist.add("userflash");
setTimeout(function(){
    btn.classlist.remove("userflash");
},250); 

}

function levelup(){
level++;
h2.innerText=`Level ${level}`;

let randIdx=Math.floor(Math.random()*3);
let randColor=btn[randIdx];
let randBtn=document.querySelector(`.${randColor}`);
console.log(randIdx);
console.log(randColor);
console.log(randBtn);

gameFlash(randBtn);
}

function btnPress(){
    console.log(this);
   let btn=this;
   userFlash(btn);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}