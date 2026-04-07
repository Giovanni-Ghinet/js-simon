// Script principale per la logica del gioco

// Attendo che il DOM sia completamente caricato
document.addEventListener('DOMContentLoaded', function() {
  // Riferimenti agli elementi del DOM
  const countdownEl = document.getElementById('countdown');
  const numbersList = document.getElementById('numbers-list');
  const answersForm = document.getElementById('answers-form');
  const inputGroup = document.getElementById('input-group');
  const messageEl = document.getElementById('message');
  const instructionsEl = document.getElementById('instructions');

  // Parametri del gioco (costanti)
  const durataTimer = 30;
  const quantitaNumeri = 5;
  const minNumero = 1;
  const maxNumero = 50;

  // Variabile per memorizzare i numeri originali
  let numeriOriginali = [];

  // 1. Genero i numeri casuali
  numeriOriginali = generaNumeriCasuali(quantitaNumeri, minNumero, maxNumero);

  // 2. Mostro i numeri nella lista
  mostraNumeriInLista(numeriOriginali, numbersList);

  // 3. Avvio il countdown
  const elementiCountdown = {
    countdown: countdownEl
  };
  
  avviaCountdown(durataTimer, elementiCountdown, function() {
    // Nascondo i numeri
    numbersList.classList.add('d-none');
    // Mostro il modulo di inserimento
    answersForm.classList.remove('d-none');
    // Cambio il messaggio di istruzione
    instructionsEl.textContent = 'Inserisci i numeri che hai memorizzato (in qualsiasi ordine)';
  });

  // 4. Gestione dell'invio del form
  answersForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Recupero i tentativi dell'utente
    const tentativiUtente = recuperaTentativiDaInput(inputGroup, messageEl);
    
    // Se la validazione fallisce, esco
    if (tentativiUtente === null) {
      return;
    }
    
    // Controllo quali numeri sono stati indovinati
    const indovinati = controllaIndovinati(numeriOriginali, tentativiUtente);
    
    // Preparo e mostro il messaggio
    const messaggio = creaMessaggioRisultato(indovinati);
    messageEl.textContent = messaggio;
    
    // Disabilito il bottone per evitare doppi invii
    const bottone = answersForm.querySelector('button');
    bottone.disabled = true;
  });
});