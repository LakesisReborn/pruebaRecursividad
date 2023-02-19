//Carmen Ramírez García

function exitPermutaciones(cadena) {
  let resultado = "";
  let cumulo = [];
  const LONGITUD = cadena.length;
  console.log(LONGITUD);

  return permutaciones(resultado, cadena, cumulo);

  function permutaciones(muestra, cadenaInterior, acumulocombinaciones) {
    let subCumulo = [];
    let RegExpr = /c3po/g;
    if (cadenaInterior == null) {
      return "dadsf";
    }
    if (cadenaInterior.length == 0) {
      
    }
    if (muestra.length == LONGITUD) {
       acumulocombinaciones.push(muestra);
    }

    for (let i = 0; i < cadenaInterior.length; i++) {
      let nuevaMuestra = muestra + cadenaInterior.charAt(i);

      let nuevaCadena =
        cadenaInterior.slice(0, i) + cadenaInterior.slice(i + 1);
        console.log("cadena"+nuevaCadena);
        console.log("muestra"+nuevaMuestra);

      permutaciones(nuevaMuestra, nuevaCadena, acumulocombinaciones);
    }

    console.log(acumulocombinaciones);

    //return subCumulo;
  }
}

try {
  
  console.log(exitPermutaciones("DAD"));
  //console.log(exitPermutaciones(" c3por2d2"));
} catch (e) {
  console.log(`Error:${e.message}`);
}
