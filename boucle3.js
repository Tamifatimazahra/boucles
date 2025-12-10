const prompt = require("prompt-sync")();
let somme=0;
let max =0;
while(true){
    let n =Number(prompt("entre le nomber : "))
    if (n==0){
        break;
    } 
   else if (n<100){
    somme+=n
max=Math.max(n)
    }
}
console.log (somme)
console.log (max)