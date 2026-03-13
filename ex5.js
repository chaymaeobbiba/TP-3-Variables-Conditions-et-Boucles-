function convertirSecondes(secondes) {
    const jours = Math.floor(secondes / 86400);        
    const resteJours = secondes % 86400;
    
    const heures = Math.floor(resteJours / 3600);      
    const resteHeures = resteJours % 3600;
    
    const minutes = Math.floor(resteHeures / 60);
    const secondesRestantes = resteHeures % 60;
    
    const parties = [];
    
    if (jours > 0) {
        parties.push(`${jours} jour${jours > 1 ? 's' : ''}`);
    }
    if (heures > 0) {
        parties.push(`${heures} heure${heures > 1 ? 's' : ''}`);
    }
    if (minutes > 0) {
        parties.push(`${minutes} minute${minutes > 1 ? 's' : ''}`);
    }
    if (secondesRestantes > 0 || parties.length === 0) {
        parties.push(`${secondesRestantes} seconde${secondesRestantes > 1 ? 's' : ''}`);
    }

    let message;
    if (parties.length === 1) {
        message = parties[0];
    } else {
        const debut = parties.slice(0, -1).join(', ');
        const fin = parties[parties.length - 1];
        message = debut + ' et ' + fin;
    }
    
    console.log(`${secondes} secondes = ${message}`);
}

console.log("=== CONVERTISSEUR SECONDES → FORMAT LISIBLE ===\n");

const tests = [45, 130, 3725, 90061, 172800];
tests.forEach(secondes => convertirSecondes(secondes));