let keys = [];
const konamiCode = [
  "ArrowUp", "ArrowUp",
  "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight",
  "ArrowLeft", "ArrowRight",
  "b", "a"
];
 
document.addEventListener("keydown", (event) => {
  keys.push(event.key);
  console.log(keys);
  
  // Ne garde que les dernières touche
  if (keys.length > konamiCode.length) {
    keys.shift();
  }

  if (JSON.stringify(keys) === JSON.stringify(konamiCode)) {
    document.body.classList.add("konami");


  }
});

