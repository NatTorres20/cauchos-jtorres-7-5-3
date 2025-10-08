const btnActual = document.getElementById("btn-actual");
const btnVersiones = document.getElementById("btn-versiones");
const formato = document.getElementById("formato-actual");
const versiones = document.getElementById("versiones");

// Mostrar formato actual
btnActual.addEventListener("click", () => {
  formato.classList.toggle("oculto");
  versiones.classList.add("oculto");
});

// Mostrar versiones anteriores
btnVersiones.addEventListener("click", () => {
  versiones.classList.toggle("oculto");
  formato.classList.add("oculto");
});
