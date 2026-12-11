//Carmen Ramírez García

function exitPermutaciones(cadena) {
  let permutacionesTotal = [];
  let subPermutaciones = [];
  let expresionIncluida1 = "c3po";
  let expresionIncluida2 = "r2d2";

  let permutaciones = (str) => {
    if (!str || typeof str !== "string") {
      return "No es un string";
    } else if (str.length < 2) {
      return str;
    }

    let arraiPermutaciones = [];

    for (let i = 0; i < str.length; i++) {
      let char = str[i];

      if (str.indexOf(char) != i) continue;

      let charsRestantes = str.slice(0, i) + str.slice(i + 1, str.length);

      for (let permuta of permutaciones(charsRestantes)) {
        arraiPermutaciones.push(char + permuta);
      }
    }
    return arraiPermutaciones;
  };
  permutacionesTotal = permutaciones(cadena);

  for (let y = 0; y < permutacionesTotal.length; y++) {
    if (
      permutacionesTotal[y].includes(expresionIncluida1) &&
      permutacionesTotal[y].includes(expresionIncluida2)
    ) {
      subPermutaciones.push(permutacionesTotal[y]);
    }
  }

  console.log(subPermutaciones);

  let salida = "";
  if (subPermutaciones.length == 0) {
    salida = "F(" + cadena + ")=0";
  } else {
    let st = "";

    for (let p = 0; p < subPermutaciones.length; p++) {
      st += subPermutaciones[p];
      if (p < subPermutaciones.length - 1) {
        st += " and ";
      }
    }

    salida =
      "F(" +
      cadena +
      ")=" +
      subPermutaciones.length +
      "[→ hay " +
      subPermutaciones.length +
      " permutaciones únicas: " +
      st +
      "]";
  }
  return salida;
}

try {

  console.log(exitPermutaciones("holc3por2d2kjljc3po"));
  console.log(exitPermutaciones("DAD"));
  console.log(exitPermutaciones("c3por2d2a"));
  console.log(exitPermutaciones("c3por2d2"));
  console.log(exitPermutaciones("2dc3r2apo"));
  console.log(exitPermutaciones("2dc3r2apo3"));
 // console.log(exitPermutaciones(3234143));
  //console.log(exitPermutaciones("c3por2d2dldidr2dw"));
} catch (e) {
  console.log(`Error:${e.message}`);
}
