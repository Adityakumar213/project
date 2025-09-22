let btn=document.querySelector("button");
console.dir(btn);

btn.addEventListener(click,a);
  let a=function(){
    alert("button was clicked" );
};


btn.addEventListener(click,b)

let b=function(){
    alert("not clicked" );
};