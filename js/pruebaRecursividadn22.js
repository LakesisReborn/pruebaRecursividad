//Carmen Ramírez García

function exitPermutaciones(cadena) {
  let resultado = "";
  let cumulo = [];
  const LONGITUD = cadena.length;

  return permutaciones(resultado, cadena, cumulo);

  function permutaciones(muestra, cadenaInterior, acumulocombinaciones) {
    if (cadenaInterior.length == null) {
      return;
    }
    if (cadenaInterior.length == 0) {
      if (muestra.length == LONGITUD) {
        if (
          muestra.includes("c3por2d2") &&
          !acumulocombinaciones.includes("c3por2d2")
        ) {
          acumulocombinaciones.push(muestra);
        } else if (
          muestra.includes("r2d2c3po") &&
          !acumulocombinaciones.includes("r2d2c3po")
        ) {
          acumulocombinaciones.push(muestra);
        }
      }
      console.log(acumulocombinaciones);
    }

    for (let i = 0; i < cadenaInterior.length; i++) {
      let nuevaMuestra = muestra + cadenaInterior.charAt(i);

      let nuevaCadena =
        cadenaInterior.slice(0, i) + cadenaInterior.slice(i + 1);

      
      permutaciones(nuevaMuestra, nuevaCadena, acumulocombinaciones);
      
    }
  }
}

try {
  //console.log(exitPermutaciones("DAD"));
  console.log(exitPermutaciones("c3por2d2"));
  //console.log(exitPermutaciones("c3por2d2dldidr2dw"));
} catch (e) {
  console.log(`Error:${e.message}`);
}
