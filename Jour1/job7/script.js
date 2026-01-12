function jourTravaille(date) {
  const joursFeries2024 = [
    "2024-01-01", // Jour de l'An
    "2024-04-01", // Lundi de Pâques
    "2024-05-01", // Fête du Travail
    "2024-05-08", // Victoire 1945
    "2024-05-09", // Ascension
    "2024-05-20", // Lundi de Pentecôte
    "2024-07-14", // Fête Nationale
    "2024-08-15", // Assomption
    "2024-11-01", // Toussaint
    "2024-11-11", // Armistice
    "2024-12-25"  // Noël
  ];

   const dateString = date.toISOString().split('T')[0];

    const jours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
    const mois = ["janvier", "février", "mars", "avril", "mai", "juin","juillet", "août", "septembre", "octobre", "novembre", "décembre"];

    const jour = jours[date.getDay()];
    const nomMois = mois[date.getMonth()];
    const numJour = date.getDate();
    const annee = date.getFullYear();

     if (joursFeries2024.includes(dateString)) {
           console.log(`Le numJour{nomMois} annee est un jour férié.`);
           }
          else if (jour === "samedi" || jour === "dimanche") {
           console.log(`Non, le{numJour} nomMois{annee} est un week-end.`);
         } else {
           console.log(`Oui, le numJour{nomMois} ${annee} est un jour travaillé.`);
         }
       }


jourTravaille(new Date("2024-12-15"));