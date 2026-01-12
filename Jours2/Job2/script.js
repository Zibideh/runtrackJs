let button = document.getElementById("button");
let article = null;

button.addEventListener("click", function () {
    showhide();
});

function showhide() {
    if (article === null) {
        article = document.createElement("article");
        article.innerText = "L'important n'est pas la chute, mais l'atterrissage.";
        document.body.appendChild(article);
    } else {
        article.remove();
        
    }
}