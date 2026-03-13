function estPremier(n) {
    if (n <= 1) {
        return false;
    }
    
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false; 
        }
    }
    
    return true; 
}

console.log("=== NOMBRES PREMIERS ENTRE 1 ET 100 ===\n");

let compteur = 0;
const premiers = [];

for (let i = 1; i <= 100; i++) {
    if (estPremier(i)) {
        premiers.push(i);
        compteur++;
    }
}

console.log("Nombres premiers trouvés :");
console.log(premiers.join(", "));
console.log(`\nTotal : ${compteur} nombres premiers`);
console.log("\n=== PREMIER NOMBRE PREMIER > 500 ===\n");

let nombre = 501;
let trouve = false;

while (!trouve) {
    if (estPremier(nombre)) {
        trouve = true;
        console.log(`Le premier nombre premier supérieur à 500 est : ${nombre}`);
    } else {
        nombre++;
    }
}

console.log("\nVérification :");
console.log(`${nombre} n'est divisible que par 1 et par lui-même`);