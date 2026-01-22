let partenza = document.querySelector('.partenza')
let start = document.querySelector('.invia')
let secondi = 0
let numero = document.querySelector('.numero')
let timer = null
let clear = document.querySelector('.clear')
let pausa = document.querySelector('.pausa')
let inPausa = false

start.addEventListener('click', () => {
  secondi = Number(partenza.value)
  numero.textContent = secondi

  if(timer !== null) return;

  timer = setInterval( () => {
    secondi--
    numero.textContent = secondi;

    if (secondi <= 0) {
      clearInterval(timer)
      timer = null
      numero.textContent= "Fine!"
    }
  }, 1000)
})

clear.addEventListener('click', () => {
  clearInterval(timer)
  timer = null
  partenza.value=""
  numero.textContent = ""
})

pausa.addEventListener('click', () => {
  if (!timer && !inPausa) return
  if (!inPausa){
    clearInterval(timer)
    timer=null
    inPausa = true
    pausa.textContent = "Riprendi"
  } else {
    timer = setInterval ( () => {
      secondi--;
      numero.textContent = secondi

      if (secondi <= 0) {
        clearInterval(timer)
        timer = null
        numero.textContent ="Fine"
      }
    }, 1000)
    inPausa = false
    pausa.textContent = "Pausa"
  }
})