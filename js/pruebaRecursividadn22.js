//Carmen Ramírez García

function exitPermutaciones(cadena){

  

  let permutaciones = (str) => {
    if (!str || typeof str !== "string"){
      return "Please enter a string"
    } else if (str.length < 2 ){
      return str
    }
  
    let arraiDePermutaciones = [] 
     
    for (let i = 0; i < str.length; i++){
      let char = str[i]
  
      let charsRestantes = str.slice(0, i) + str.slice(i + 1, str.length)
  
      for (let permutacion of permutaciones(charsRestantes)){
        arraiDePermutaciones.push(char + permutacion) }
    }
    return arraiDePermutaciones
  }
  
  return permutaciones(cadena);
 

}



try {
    console.log(exitPermutaciones("DAD"));
  //console.log(permutaciones("ac3por2d2a"));
  //console.log(exitPermutaciones("c3por2d2dldidr2dw"));
} catch (e) {
  console.log(`Error:${e.message}`);
}
