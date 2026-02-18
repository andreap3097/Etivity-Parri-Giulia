// Dichiaro una variabile chiamata "meteo"
// e le assegno il valore "piove".
// Può contenere anche "nuvoloso" o altri valori.

let meteo = "piove"; // può essere "nuvoloso", "piove" o altro

// Controllo se il valore della variabile meteo è esattamente "nuvoloso"

if (meteo === "nuvoloso") {

    // Se la condizione è vera, stampo questo messaggio nella console
    console.log("Porta l’ombrello con te");

    // Se la prima condizione è falsa, controllo se meteo è "piove"
    // essendo meteo impostata a "piove" la condizione si verifica e uscirà il messaggio "Apri l' ombrello"
    
} else if (meteo === "piove") {
    console.log("Apri l’ombrello");

    // Se nessuna delle condizioni precedenti è vera viene eseguito questo ultimo blocco
} else {
    
        // Eseguo questo blocco di codice
    console.log("Lascia l’ombrello a casa");
}

