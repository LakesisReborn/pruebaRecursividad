//Carmen Ramírez García

function exitPermutaciones(cadena) {
  let permutacionesTotal = [];
  let subPermutaciones = [];
  let expresionIncluida1 = "AD";
  let expresionIncluida2 = "DAD";

  let permutaciones = (str) => {
    if (!str || typeof str !== "string") {
      return "Please enter a string";
    } else if (str.length < 2) {
      return str;
    }

    let arraiDePermutaciones = [];

    for (let i = 0; i < str.length; i++) {
      let char = str[i];

      let charsRestantes = str.slice(0, i) + str.slice(i + 1, str.length);

      for (let permutacion of permutaciones(charsRestantes)) {
        arraiDePermutaciones.push(char + permutacion);
      }
    }
    return arraiDePermutaciones;
  };
  permutacionesTotal = permutaciones(cadena);

  for (let y = 0; y < permutacionesTotal.length; y++) {
    if (
      permutacionesTotal[y].includes(expresionIncluida1) ||
      permutacionesTotal[y].includes(expresionIncluida2)
    ) {
      subPermutaciones.push(permutacionesTotal[y]);
    }
  }

  console.log(subPermutaciones);

  return permutaciones(cadena);
}

try {
  console.log(exitPermutaciones("DAD"));
  //console.log(permutaciones("ac3por2d2a"));
  //console.log(exitPermutaciones("c3por2d2dldidr2dw"));
} catch (e) {
  console.log(`Error:${e.message}`);
}
