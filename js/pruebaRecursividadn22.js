//Carmen Ramírez García
//meter la constante LONGCADENA DENTRO LUEGO

function exitPermutaciones(cadena) {
  console.log(cadena);
  

  if (typeof cadena != "string") {
    throw TypeError("No es un string");
  
  }
  //const LONGCADENA = cadena.length;
  //let expresionRegular1 = /[r2d2c3po|c3por2d2]/g;
  let arraiInicial= cadena.match(/.{1}/g);
  console.log(arraiInicial);
  return permutacion(cadena);


  function permutacion(cadenaInterior) {
    let casosAlmacenados=[];
    console.log( cadenaInterior
      .split('')
      .reduce((a, c, i) =>
          a.concat(permutacion(cadenaInterior.slice(0, i) + cadenaInterior.slice(i + 1))
          .map(v => c + v))
          ,[]));

    console.log(casosAlmacenados);
  }
}

console.log(exitPermutaciones("𝑟2𝑑2𝑐3𝑝𝑎𝑎𝑎𝑎"));
console.log(exitPermutaciones(" c3por2d2"));
