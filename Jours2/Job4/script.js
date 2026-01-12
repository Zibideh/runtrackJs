let textarea = document.getElementById("keylogger");

document.addEventListener("keydown", function (event) {
    let key = event.key;

                            // Vérifie si c’est une lettre de a à z (en minuscule ou majuscule)
    if (/^[a-zA-Z]$/.test(key)) {                                               
                              // Si le focus est sur le textarea → double ajout
       // if (document.activeElement === textarea) {
          //  textarea.value += key + key;
        //} else {
            textarea.value += key;
}
    });
