//Carmen Ramírez García
//meter la constante LONGCADENA DENTRO LUEGO

function exitPermutaciones(cadena) {
  const LONGCADENA = cadena.length;
  const TERM1 = "r2d2";
  const TERM2 = "c3po";
  let primeraFaseFinished = false;
  //console.log(LONGCADENA);
  //console.log(TERM1);
  //console.log(TERM2);  
  let arrai = [];

  return permutacion(cadena, arrai, primeraFaseFinished);

  function permutacion(cadenaBase, cadenaAlmacenaCasos, fase1) {
    let subCadena = "";

    let condicionInicial =
      cadenaBase.includes(TERM1) && cadenaBase.includes(TERM2);
    let condicionSegunda =
      cadenaBase.includes(TERM1) || cadenaBase.includes(TERM2);

    //PRIMERO TRATO LA CADENA PARA ALMACENARLA EN UN ARRAY,separada por substrings

    if (fase == false) {
      if (cadenaBase.length == LONGCADENA && !condicionInicial) {
        cadenaAlmacenaCasos = [];
        subCadena = "";
      } else if (
        cadenaBase.length <= LONGCADENA &&
        cadenaBase.length != 0 &&
        condicionSegunda
      ) {
        if (
          cadenaBase.indexOf(TERM1) > 0 &&
          cadenaBase.indexOf(TERM1) < cadenaBase.indexOf(TERM2)
        ) {
          cadenaAlmacenaCasos.push(
            cadenaBase.substring(0, cadenaBase.indexOf(TERM1))
          );
          subCadena = cadenaBase.slice(cadenaBase.indexOf(TERM1));
        } else if (
          cadenaBase.indexOf(TERM2) > 0 &&
          cadenaBase.indexOf(TERM2) < cadenaBase.indexOf(TERM1)
        ) {
          cadenaAlmacenaCasos.push(
            cadenaBase.substring(0, cadenaBase.indexOf(TERM2))
          );
          subCadena = cadenaBase.slice(cadenaBase.indexOf(TERM2));
        } else if (cadenaBase.indexOf(TERM1) == 0) {
          cadenaAlmacenaCasos.push(TERM1);
          subCadena = cadenaBase.slice(TERM1.length);
        } else if (cadenaBase.indexOf(TERM2) == 0) {
          cadenaAlmacenaCasos.push(TERM2);
          subCadena = cadenaBase.slice(TERM2.length);
        }
      } else if (
        cadenaBase.length < LONGCADENA &&
        cadenaBase.length != 0 &&
        !condicionSegunda
      ) {
        cadenaAlmacenaCasos.push(cadenaBase.substring(0, cadenaBase.length));
        subCadena = cadenaBase.slice(cadenaBase.length);
      }
    } else {







    }

    //returns
    if (subCadena.length > 0) {
      return permutacion(subCadena, cadenaAlmacenaCasos, fase1)
    } else if (subCadena.length == 0) {
      //comienza segunda parte
      console.log(subCadena);
      console.log(cadenaAlmacenaCasos); 
      fase1=true;    
      return permutacion(subCadena, cadenaAlmacenaCasos, fase1);
    } //else if (acabado=true) {

      // almacenada toda la cadena en un array, comparo las combinaciones, cuento solo las que son pares validos, y hago las permutaciones y retorno el resultado

      /*return "FINISH";
    */
  }
}

console.log(exitPermutaciones("𝑟2𝑑2𝑐3𝑝𝑎𝑎𝑎𝑎"));
console.log(exitPermutaciones(" c3por2d2"));
