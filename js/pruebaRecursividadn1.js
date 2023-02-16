//Carmen Ramírez García

function translateASCII(cadenaAscii) {
  let piece = "La cadena está vacía";
  if (cadenaAscii > 0) {
    piece ="";
    let subASCII = cadenaAscii.substr(0, 2);

    if (subASCII >= 32 && subASCII < 99) {
      piece += String.fromCharCode(subASCII);
      cadenaAscii = cadenaAscii.slice(0, 1);
    } else if (subASCII >= 100 && subASCII < 126) {
      subASCII = cadenaAscii.substr(0, 2);
      piece += String.fromCharCode(subASCII);
      cadenaAscii = cadenaAscii.slice(0, 2);
    }
    return translateASCII(cadenaAscii);
  } else {
    return piece;
  }
}

console.log("texto 1: "+translateASCII(1221019811497));
console.log("texto 2: "+translateASCII(1145010050));
console.log("texto 3: "+
  translateASCII(
    70105114115116443211511110811810132116104101321121141119810810110946328410410111043211911410511610132116104101329911110010146
  )
);
console.log("texto 4: "+
  translateASCII(
    66101102111114101321151111021161199711410132999711032981013211410111711597981081013210511632102105114115116321049711532116111329810132117115979810810146
  )
);
console.log("texto 5: "+
  translateASCII(
    6711110010132105115321081051071013210411710911111446328710410111032121111117321049711810132116111321011201121089710511032105116443210511639115329897100
  )
);
