function calculerSalaireNet(salaireBrut, anciennete, tempsPartiel, pays) {
    console.log("=== CALCUL DU SALAIRE NET ===\n");

    console.log(`Pays : ${pays}`);
    console.log(`Salaire brut : ${salaireBrut} €`);
    console.log(`Ancienneté : ${anciennete} ans`);
    console.log(`Temps partiel : ${tempsPartiel ? "Oui" : "Non"}\n`);

    let prime = 0;
    if (anciennete < 2) {
        prime = 0;
        console.log("Prime : Pas de prime (moins de 2 ans)");
    } else if (anciennete <= 5) {
        prime = 100;
        console.log("Prime : 100 € (entre 2 et 5 ans)");
    } else {
        prime = 250;
        console.log("Prime : 250 € (plus de 5 ans)");
    }

    let salaireAvecPrime = salaireBrut + prime;
    console.log(`Salaire avec prime : ${salaireAvecPrime} €`);

    let baseCalcul = salaireAvecPrime;
    if (tempsPartiel) {
        baseCalcul = salaireAvecPrime / 2;
        console.log(`Temps partiel : /2 → ${baseCalcul} €`);
    }

    let cotisations = 0;
    let reste = baseCalcul;

    let tranche1 = Math.min(reste, 1500);
    let cotisation1 = tranche1 * 0.10;
    cotisations += cotisation1;
    console.log(`Tranche 1 (0-1500€) : ${tranche1}€ × 10% = ${cotisation1.toFixed(2)}€`);
    reste -= tranche1;

    if (reste > 0) {
        let tranche2 = Math.min(reste, 1500);
        let cotisation2 = tranche2 * 0.20;
        cotisations += cotisation2;
        console.log(`Tranche 2 (1501-3000€) : ${tranche2}€ × 20% = ${cotisation2.toFixed(2)}€`);
        reste -= tranche2;
    }

    if (reste > 0) {
        let cotisation3 = reste * 0.30;
        cotisations += cotisation3;
        console.log(`Tranche 3 (>3000€) : ${reste}€ × 30% = ${cotisation3.toFixed(2)}€`);
    }
    
    let salaireNet = baseCalcul - cotisations;
    
    console.log(`\n=== RÉSULTAT POUR ${pays.toUpperCase()} ===`);
    console.log(`Cotisations totales : ${cotisations.toFixed(2)} €`);
    console.log(`SALAIRE NET : ${salaireNet.toFixed(2)} €`);
}

console.log("🇫🇷 TEST 1 : France");
calculerSalaireNet(2800, 4, false, "France");

console.log("\n" + "-".repeat(50) + "\n");
console.log("🇧🇪 TEST 2 : Belgique");
calculerSalaireNet(2800, 4, false, "Belgique");

console.log("\n" + "-".repeat(50) + "\n");
console.log("🇨🇭 TEST 3 : Suisse");
calculerSalaireNet(4000, 6, true, "Suisse");

console.log("\n" + "-".repeat(50) + "\n");
console.log("🇨🇦 TEST 4 : Canada");
calculerSalaireNet(3500, 2, false, "Canada");
console.log("=== TEST EXERCICE 2 ===\n");
calculerSalaireNet(2800, 4, false, "France");