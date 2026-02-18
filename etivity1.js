// Dichiaro una variabile chiamata "meteo"
// e le assegno il valore "piove".
// Può contenere anche "nuvoloso" o altri valori.

let meteo = "piove"; 

// Controllo se il valore della variabile meteo è esattamente "nuvoloso"

if (meteo === "nuvoloso") {

    // Se la condizione è vera, invio  messaggio "Porta l’ombrello con te"
    console.log("Porta l’ombrello con te");

    // Se la prima condizione è falsa, controllo se meteo è uguale a "piove"
      
} else if (meteo === "piove") {
    // essendo meteo impostata a "piove" la condizione si verifica e uscirà il messaggio "Apri l' ombrello"
    console.log("Apri l’ombrello");

    // Se nessuna delle condizioni precedenti è vera viene eseguito questo ultimo blocco
} else {
    
       console.log("Lascia l’ombrello a casa");
}

