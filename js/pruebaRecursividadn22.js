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
      let newAcumuloCombinaciones = [];

      if (muestra.length == LONGITUD) {
        if (muestra.includes("c3por2d2")) {
          newAcumuloCombinaciones = acumulocombinaciones;          
          console.log(acumulocombinaciones);
          newAcumuloCombinaciones.push(muestra);
        } else if (muestra.includes("r2d2c3po")) {
          newAcumuloCombinaciones = acumulocombinaciones;
          newAcumuloCombinaciones.push(muestra);
        }
      }
      
    }

    for (let i = 0; i < cadenaInterior.length; i++) {
      let nuevaMuestra = muestra + cadenaInterior.charAt(i);
      let nuevaCadena =
        cadenaInterior.substring(0, i) + cadenaInterior.substring(i + 1);

        

      permutaciones(nuevaMuestra, nuevaCadena, acumulocombinaciones);
    }
  }
}

try {
  //console.log(exitPermutaciones("DAD"));
  console.log(exitPermutaciones("c3por2d2a"));
  //console.log(exitPermutaciones("c3por2d2dldidr2dw"));
} catch (e) {
  console.log(`Error:${e.message}`);
}
