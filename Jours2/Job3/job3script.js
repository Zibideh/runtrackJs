let compteur = 0;
let button = document.getElementById("button");
let affichage = document.getElementById("compteur");

button.addEventListener("click", function () {
  compteur++;
  affichage.textContent = compteur;
});