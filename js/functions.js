// Genera un array di numeri casuali univoci
// quantita: quanti numeri generare
// min, max: intervallo di valori (inclusi)
function generaNumeriCasuali(quantita, min, max) {
  const numeri = new Set();
  while (numeri.size < quantita) {
    const casuale = Math.floor(Math.random() * (max - min + 1)) + min;
    numeri.add(casuale);
  }
  return Array.from(numeri);
}

// Confronta l'array originale con i tentativi dell'utente
// Restituisce un array con i numeri indovinati (intersezione)
function controllaIndovinati(originali, tentativi) {
  return originali.filter(function(num) {
    return tentativi.includes(num);
  });
}

// Mostra i numeri nella lista HTML
// numeri: array di numeri da visualizzare
// elementoLista: elemento DOM dove aggiungere gli li
function mostraNumeriInLista(numeri, elementoLista) {
  for (let i = 0; i < numeri.length; i++) {
    const numero = numeri[i];
    const li = document.createElement('li');
    li.textContent = numero;
    li.classList.add('fs-1', 'fw-bold');
    elementoLista.appendChild(li);
  }
}

// Avvia il countdown e gestisce la transizione quando il timer scade
// durata: secondi totali
// elementi: oggetto con gli elementi DOM da manipolare
// callback: funzione da eseguire quando il timer scade
function avviaCountdown(durata, elementi, callback) {
  let timerCorrente = durata;
  elementi.countdown.textContent = timerCorrente;
  
  const intervallo = setInterval(function() {
    timerCorrente--;
    elementi.countdown.textContent = timerCorrente;
    
    if (timerCorrente <= 0) {
      clearInterval(intervallo);
      callback();
    }
  }, 1000);
}

// Recupera i tentativi dagli input e li valida
// containerInput: elemento che contiene gli input
// elementoMessaggio: elemento dove mostrare eventuali errori
// Restituisce un array di numeri se validi, altrimenti null
function recuperaTentativiDaInput(containerInput, elementoMessaggio) {
  const inputFields = containerInput.querySelectorAll('input');
  const tentativiUtente = [];
  
  for (let i = 0; i < inputFields.length; i++) {
    const valore = inputFields[i].value;
    if (valore === '') {
      elementoMessaggio.textContent = 'Per favore, inserisci tutti i 5 numeri.';
      return null;
    }
    const numero = parseInt(valore, 10);
    if (isNaN(numero)) {
      elementoMessaggio.textContent = 'Inserisci solo numeri validi.';
      return null;
    }
    tentativiUtente.push(numero);
  }
  
  return tentativiUtente;
}

// Crea il messaggio di risultato in base ai numeri indovinati
// indovinati: array dei numeri indovinati
// Restituisce una stringa con il messaggio formattato
function creaMessaggioRisultato(indovinati) {
  const quantiIndovinati = indovinati.length;
  
  if (quantiIndovinati === 0) {
    return 'Non hai indovinato nessun numero. Riprova!';
  } else if (quantiIndovinati === 1) {
    return 'Hai indovinato 1 numero: ' + indovinati[0] + '.';
  } else {
    return 'Hai indovinato ' + quantiIndovinati + ' numeri: ' + indovinati.join(', ') + '.';
  }
}