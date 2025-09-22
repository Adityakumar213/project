
// function dice(){
//    let x= Math.floor(Math.random()*6)+1;
//    console.log(x);
// }

// dice();

// function printinfo(name,age){
//     console.log(name,age);
// }

// printinfo("adii",22);

let arr=[2,4,7,11,3,6,10,9]

let even=arr.filter((el)=>{
    return el % 2==0;
});



arr.every((el)=>{
   el%2==0;
});
