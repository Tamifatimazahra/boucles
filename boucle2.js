// const prompt=require("prompt-sync")();
// let nbr=prompt("ecrire un nbr :");
// if(nbr%1==0 && nbr%nbr==0) {
//     console.log("premier");
// }
// else {
//     console.log("non promier!");
// }


// const prompt = require("prompt-sync")();
// let nbr=Number("entrer un nbr : ");
// if(nbr<= 1){
//     console.log ("non premier")
// }

const prompt = require("prompt-sync")();
let nbr = parseInt(prompt("entrer une nombre entier:"));
let CT = 0;

for (let i =0 ; i <= nbr; i++) {
  if (nbr % i === 0) CT++;
}
CT === 2 ? console.log("premier") : console.log("pas premier");
