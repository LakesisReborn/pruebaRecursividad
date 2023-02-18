//Carmen Ramírez García
//meter la constante LONGCADENA DENTRO LUEGO

function exitPermutaciones(cadenaBase) {
  const LONGCADENA = cadenaBase.length;
  let cadenaAlmacenaCasos = [];

  return permutacion(cadenaBase, cadenaAlmacenaCasos);

  function permutacion(cadenaBase, cadenaAlmacenaCasos) {
    let term1 = "r2d2";
    let term2 = "c3po";
    let subCadena = "";

    let condicionInicial =
      cadenaBase.includes(term1) && cadenaBase.includes(term2);

    //PRIMERO TRATO LA CADENA PARA ALMACENARLA EN UN ARRAY,separada por trozos

    if (cadenaBase.length <= LONGCADENA && condicionInicial) {
      if (
        cadenaBase.indexOf(term1) > 0 &&
        cadenaBase.indexOf(term1) < cadenaBase.indexOf(term2)
      ) {
        cadenaAlmacenaCasos.push(
          cadenaBase.substring(0, cadenaBase.indexOf(term1))
        );
        subCadena = cadenaBase.slice(cadenaBase.indexOf(term1));
      } else if (
        cadenaBase.indexOf(term2) > 0 &&
        cadenaBase.indexOf(term2) < cadenaBase.indexOf(term1)
      ) {
        cadenaAlmacenaCasos.push(
          cadenaBase.substring(0, cadenaBase.indexOf(term2))
        );
        subCadena = cadenaBase.slice(cadenaBase.indexOf(term2));
      } else if (cadenaBase.indexOf(term1) == 0) {
        cadenaAlmacenaCasos.push(term1);
        subCadena = cadenaBase.slice(term1.length);
      } else if (cadenaBase.indexOf(term2) == 0) {
        cadenaAlmacenaCasos.push(term2);
        subCadena = cadenaBase.slice(term2.length);
      }
    } else if (cadenaBase.length < LONGCADENA && cadenaBase.length != 0 && !condicionInicial) {
    
        cadenaAlmacenaCasos.push(
          cadenaBase.substring(0, cadenaBase.length)
        );
        subCadena = cadenaBase.slice(cadenaBase.length);
     
    }

    //returns
    if (subCadena.length > 0) {
      return permutacion(subCadena, cadenaAlmacenaCasos);
    } else if (subCadena.length == 0) {
      // almacenada toda la cadena en un array, comparo las combinaciones, cuento solo las que son pares validos, y hago las permutaciones y retorno el resultado

      return;
    }
  }
}

exitPermutaciones("𝑟2𝑑2𝑐3𝑝𝑎𝑎𝑎𝑎");
exitPermutaciones(" c3por2d2");
