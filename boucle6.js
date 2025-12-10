const prompt = require("prompt-sync")();
let base =Number(prompt("entrer la base:"));
let exposant=Number(prompt("entrer un exposant :"))
let resultat=1;
let i=1;
while(i<=exposant){
    resultat=resultat*base;i++

}
console.log(resultat);

