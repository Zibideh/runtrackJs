function estPremier(n) {
  if (n < 2) return false;

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }

  return true;
}

function sommeNombresPremiers(a, b) {
  if (estPremier(a) && estPremier(b)) {
    return a + b;
  } else {
    return false;
  }
}
console.log(sommeNombresPremiers(3, 7));     // 10 (car 3 et 7 sont premiers)
console.log(sommeNombresPremiers(4, 5));    // false (4 n'est pas premier)
console.log(sommeNombresPremiers(11, 13)); // 24