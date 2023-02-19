//Carmen Ramírez García

function exitTranslateASCII(cadenaAscii) {
  let piece = "";
  if (typeof cadenaAscii != "string") {
    throw TypeError("No es codigo ASCII");
  }
  return translateASCII(cadenaAscii, piece);

  function translateASCII(cadenaAscii, piece) {
    let subASCII = "";

    subASCII = parseInt(String(cadenaAscii).substring(0, 2));
    let ofTwo = parseInt(subASCII) >= 32 && parseInt(subASCII) <= 99;

    if (ofTwo) {
      piece += String.fromCharCode(parseInt(subASCII));
      subASCII = String(cadenaAscii).slice(2);
    } else {
      subASCII = parseInt(String(cadenaAscii).substring(0, 3));
      if (parseInt(subASCII) >= 100 && parseInt(subASCII) <= 255) {
        piece += String.fromCharCode(parseInt(subASCII));
        subASCII = String(cadenaAscii).slice(3);
      }
    }

    if (cadenaAscii.length == 0) {
      return String("Cadena vacía");
    }
    if (String(subASCII).length >= 2) {
      if (String(subASCII).length >= 3) {
        return translateASCII(subASCII, piece);
      }
      return translateASCII(subASCII, piece);
    } else {
      piece += String.fromCharCode(parseInt(subASCII));
      return String(piece);
    }
  }
}
try {
  console.log("texto 0: ");
  console.log(exitTranslateASCII(""));
  console.log("--------");
  console.log("texto 1: ");
  console.log(exitTranslateASCII("1221019811497"));
  console.log("--------");
  console.log("texto 2: ");
  console.log(exitTranslateASCII("1145010050"));
  console.log("--------");
  console.log("texto 3:");
  console.log(
    exitTranslateASCII(
      "8211798121321051153211411798981051151043332807280321051153211210411297110116971151161059933"
    )
  );
  console.log("--------");
  console.log("texto 4: ");
  console.log(
    exitTranslateASCII(
      "66101102111114101321151111021161199711410132999711032981013211410111711597981081013210511632102105114115116321049711532116111329810132117115979810810146"
    )
  );
  console.log("--------");
  console.log("texto 5: ");
  console.log(
    exitTranslateASCII(
      "6711110010132105115321081051071013210411710911111446328710410111032121111117321049711810132116111321011201121089710511032105116443210511639115329897100"
    )
  );
  console.log("--------");
  console.log("texto 6: ");
  console.log(exitTranslateASCII(342342));
  console.log("--------");
  console.log("texto 7: ");
  console.log(exitTranslateASCII("adfdsad"));
  console.log("--------");
} catch (e) {
  console.log(`Error: ${e.message}`);
}
