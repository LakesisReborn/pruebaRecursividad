//Carmen Ramírez García

function exitTranslateASCII(cadenaAscii) {
  let piece = "";

  let translateASCII = (cadenaAscii, piece) => {
    let subASCII="";

    console.log(String(cadenaAscii).length);

    subASCII = parseInt(String(cadenaAscii).substring(0, 2));
    let ofTwo = parseInt(subASCII) >= 32 && parseInt(subASCII) <= 99;

    if (ofTwo) {
      piece += String.fromCharCode(parseInt(subASCII));
      subASCII = String(cadenaAscii).slice(2);
      console.log(piece);
      console.log(subASCII);
    } else {
      subASCII = parseInt(String(cadenaAscii).substring(0, 3));

      if (parseInt(subASCII) >= 100 && parseInt(subASCII) <= 255) {
        piece += String.fromCharCode(parseInt(subASCII));
        subASCII = String(cadenaAscii).slice(3);
        console.log(piece);
        console.log(subASCII);
      }
      if (String(subASCII).length == 2 || String(subASCII).length == 3) {
        piece += String.fromCharCode(parseInt(subASCII));
        console.log(piece);
        console.log(subASCII);
        return piece;
      }
    }

    if (String(subASCII).length >= 3) {
      translateASCII(subASCII, piece);
    }
  };

  return translateASCII(cadenaAscii, piece);
}

console.log("texto 1: " + exitTranslateASCII("1221019811497"));
console.log("--------");
console.log("texto 2: " + exitTranslateASCII("1145010050"));
console.log("--------");
console.log(
  "texto 3: " +
    exitTranslateASCII(
      "70105114115116443211511110811810132116104101321121141119810810110946328410410111043211911410511610132116104101329911110010146"
    )
);
console.log("--------");
console.log(
  "texto 4: " +
    exitTranslateASCII(
      "66101102111114101321151111021161199711410132999711032981013211410111711597981081013210511632102105114115116321049711532116111329810132117115979810810146"
    )
);
console.log("--------");
console.log(
  "texto 5: " +
    exitTranslateASCII(
      "6711110010132105115321081051071013210411710911111446328710410111032121111117321049711810132116111321011201121089710511032105116443210511639115329897100"
    )
);
console.log("--------");
