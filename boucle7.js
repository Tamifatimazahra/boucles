const prompt = require("prompt-sync")();

let sum =0;
for(let i=0;i<=10;i++){
    let nbrs =parseInt(prompt("ecrire les nbr : "));
      
    if( nbrs<0){
    break;
 } else  {
    sum+=nbrs;
    console.log(sum);
    
 }
    
 }
 console.log(sum);
 