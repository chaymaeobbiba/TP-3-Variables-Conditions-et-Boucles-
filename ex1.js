function validerInscription(utilisateur) {
    let erreurs = [];
    
    if (!utilisateur.prenom || utilisateur.prenom.trim().length < 2) {
        erreurs.push("Le prénom doit contenir au moins 2 caractères.");
    }

    let age = parseInt(utilisateur.age, 10);
    if (isNaN(age) || !Number.isInteger(age) || age < 13 || age > 120) {
        erreurs.push("L'âge doit être un nombre entier entre 13 et 120 ans.");
    }
    
    if (!utilisateur.motDePasse || utilisateur.motDePasse.length < 8) {
        erreurs.push("Le mot de passe doit contenir au moins 8 caractères.");
    }
    
    if (utilisateur.motDePasse !== utilisateur.confirmationMotDePasse) {
        erreurs.push("La confirmation du mot de passe ne correspond pas.");
    }

    const paysAutorises = ["France", "Belgique", "Suisse", "Canada"];
    if (!paysAutorises.includes(utilisateur.pays)) {
        erreurs.push("Le pays doit être France, Belgique, Suisse ou Canada.");
    }
    
    console.log("=== RÉSULTAT DE LA VALIDATION ===");
    console.log("Données soumises :", utilisateur);
    
    if (erreurs.length === 0) {
        console.log(" Compte créé avec succès.");
    } else {
        console.log(" Erreurs de validation :");
        erreurs.forEach((erreur, index) => {
            console.log(`  ${index + 1}. ${erreur}`);
        });
    }
    console.log("================================\n");
    
    return erreurs;
}
console.log("=== TEST EXERCICE 1 ===\n");

const testUtilisateur = {
    prenom: "chaymae",
    age: 19,
    motDePasse: "chaymaeobbiba123",
    confirmationMotDePasse: "chaymaeobbiba123",
    pays: "France"
};

validerInscription(testUtilisateur);