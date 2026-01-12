function tri(numbers, order) {
  if (order === "asc") {
    return numbers.sort((a, b) => a - b);
  }
  else if (order === "desc") {
    return numbers.sort((a, b) => b - a);
  } else {
    console.log("Ordre invalide. Utilisez 'asc' ou 'desc'.");
    return numbers;
  }
}

// Exemple d'utilisation
const tableau = [8, 3, 12, 5, 1];

console.log("Tri ascendant :", tri(tableau, "asc"));   // [1, 3, 5, 8, 12]
console.log("Tri descendant :", tri(tableau, "desc")); // [12, 8, 5, 3, 1]
