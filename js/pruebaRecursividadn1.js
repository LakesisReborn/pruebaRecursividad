//Carmen Ramírez García

function translateASCII(cadenaAscii) {
  if (cadenaAscii > 0) {
    let subASCII = cadenaAscii.substr(0, 2);
    let piece;
    if (subASCII >= 32 && subASCII < 99) {
      piece = String.fromCharCode(subASCII);
      cadenaAscii = cadenaAscii.slice(0,1);
      return translateASCII(cadenaAscii);
    } else if (subASCII >= 100 && subASCII < 126) {
      subASCII = cadenaAscii.substr(0, 2);
      piece = String.fromCharCode(subASCII);
      cadenaAscii = cadenaAscii.slice(3);
      return translateASCII(cadenaAscii);
    }
  } else {
    return piece;
  }
    return "La cadena esta vacía";
}

console.log(translateASCII(20));
console.log(translateASCII(20));
console.log(translateASCII(20));
console.log(translateASCII(20));
console.log(translateASCII(20));


