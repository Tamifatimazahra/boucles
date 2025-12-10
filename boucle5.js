const prompt = require("prompt-sync")();

let n = Number(prompt("ecrire un entier : "));
let i;
for(i=2;i<=n;i++){
    
    if( n % i===0){ 
      break;
    }

    } if (i===n){
        console.log("nbr premier");
        
    } else {
        console.log("pas premier");
        
    }


// const prompt = require("prompt-sync")();

// let n = Number(prompt("ecrire un entier : "));
// let i;

// for (i = 2; i < n; i++) {
//     if (n % i === 0) {
//         break;
//     }
// }

// if (i === n) {
//     console.log("nbr premier");
// } else {
//     console.log("pas premier");
// }


