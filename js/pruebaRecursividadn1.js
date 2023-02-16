//Carmen Ramírez García

function exitTranslateASCII(cadenaAscii) {
 
 
  let piece=[];

  function translateASCII( cadenaAscii)
  let subASCII = 0;
  if (String(cadenaAscii).length > 0) {
    
    console.log(String(cadenaAscii));
    subASCII = parseInt(String(cadenaAscii).substring(0, 2));
    let ofTwo = subASCII >= 32 && subASCII <= 99;

    if (ofTwo) {
      piece.push( String.fromCharCode(subASCII));
      console.log(piece);
      subASCII = parseInt(String(cadenaAscii).slice(2));
   
    } else {
      subASCII = parseInt(String(cadenaAscii).substring(0, 3));

      if (subASCII >= 100 && subASCII <= 255) {
        piece.push(String.fromCharCode(subASCII));
        console.log("letra:"+piece);
        subASCII = parseInt(String(cadenaAscii).slice(3));
    
        
      }
     
    }

    translateASCII(subASCII,piece);
    

    if ((String(subASCII).length <=2)) {
      
      return String(piece);
    }
    
  }
}

console.log("texto 1: " +  exitTranslateASCII(1221019811497));




/*console.log("texto 2: "+translateASCII(1145010050));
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
);*/
