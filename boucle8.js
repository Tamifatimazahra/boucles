const prompt = require("prompt-sync")();

let ligne = Number(prompt("Ecrire un nombre de lignes : "));
let counter = 0;   
let nbr = 2;      
while (counter < ligne) {
    let i = 2;
    let compteur = 0;  

    
    while (i < nbr) {
        if (nbr % i === 0) {
            compteur++;  
        }
        i++;
    }

    if (compteur === 0) {
        console.log("*".repeat(nbr)); 
        counter++;                        
    }

    nbr++;  
}
