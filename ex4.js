function analyserNotes(notes) {
    console.log("Notes :", notes);
    
    let somme = 0;
    let max = notes[0];
    let min = notes[0];
    let compteurs = [0, 0, 0, 0, 0, 0]; 

    for (let i = 0; i < notes.length; i++) {
        let note = notes[i];

        somme += note;
        if (note > max) max = note;
        if (note < min) min = note;

        if (note < 10) compteurs[0]++;
        else if (note <= 11) compteurs[1]++;
        else if (note <= 13) compteurs[2]++;
        else if (note <= 15) compteurs[3]++;
        else if (note <= 17) compteurs[4]++;
        else compteurs[5]++;
    }
    
    let moyenne = somme / notes.length;

    console.log(`Moyenne : ${moyenne.toFixed(2)}`);
    console.log(`Max : ${max}, Min : ${min}`);
    console.log("\nMentions :");
    console.log(`- Insuffisant (<10) : ${compteurs[0]}`);
    console.log(`- Passable (10-11) : ${compteurs[1]}`);
    console.log(`- Assez Bien (12-13) : ${compteurs[2]}`);
    console.log(`- Bien (14-15) : ${compteurs[3]}`);
    console.log(`- Très Bien (16-17) : ${compteurs[4]}`);
    console.log(`- Excellent (18-20) : ${compteurs[5]}`);
    
    let reussite = notes.length - compteurs[0];
    let pourcentage = (reussite / notes.length) * 100;
    
    if (pourcentage > 50) {
        console.log(`\n Classe en réussite (${pourcentage.toFixed(1)}% ≥ 10)`);
    } else {
        console.log(`\n Classe en difficulté (${pourcentage.toFixed(1)}% ≥ 10)`);
    }
}

const notes = [12, 7, 18, 5, 14, 9, 20, 3, 11, 16];
analyserNotes(notes);