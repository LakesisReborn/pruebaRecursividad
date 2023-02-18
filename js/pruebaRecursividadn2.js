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
      cadenaBase.includes(term1) || cadenaBase.includes(term2);

    //PRIMERO TRATO LA CADENA PARA ALMACENARLA EN UN ARRAY,separada por trozos
    if (!condicionInicial) {
      cadenaAlmacenaCasos = [];
    } else {
      if (cadenaBase.length <= LONGCADENA && cadenaBase.length != 0) {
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
      } else {
        return cadenaAlmacenaCasos;
      }
      //returns
      if (cadenaBase.length == 0) {
        return String("Cadena vacía");
      } else if (subCadena.length > 0) {
        return permutacion(subCadena, cadenaAlmacenaCasos);
      } else if (subCadena.length == 0) {
        //hago las permutaciones y escribo el resultado por consola

        return;
      }
    }
  }
}

exitPermutaciones("𝑟2𝑑2𝑐3𝑝𝑎𝑎𝑎𝑎");
exitPermutaciones(" c3por2d2");
