INSTRUCCIONES DE USO GENERAL
Prueba realizada en javascript usando el ide de Visual Studio Code.  Lo ejecuto sobre la consola del navegador. Para ejecutar uno u otro script, 
ir a inicio.html y introducir el nombre del script que se va a ejecutar, por ejemplo:
 <script src="js/pruebaRecursividadn22.js"></script>"


PRIMER EJERCICIO
El algoritmo en un primer término separa cada parte de la cadena en ASCII segun si es de 2 o 3 carácteres. Si es de este tamaño comprueba que estan en un rango de valor determinado para que sean válidos.
A medida que los valida los va incluyendo en una subCadena que es la traducción.
Para que no entre en bucle infinito hay unos casos al final, que valoran si tiene que seguir la recursividad. Lo último que valora es si la subcadena es menor a 2 y luego 3. Si se da la condicion para salir de la recursividad y hacer el return.

SEGUNDO EJERCICIO
Este me ha costado más.
En la función interna recursiva llamada permutaciones es donde genero todas las permutaciones posibles del string pasado como parametro. En esta función uso dos for's el primero según la longitud de la cadena original, donde voy selecionando chars. 
Pongo una condición de continuación de si este char esta incluido en el string str o no en esa posicion, cosa que indicaria que ya se paso por esa posicion. Si no se pasó, continuo y voy a la siguiente parte, donde selecciono una parte del string. Esta parte del string charsRestantes lo paso recursivamente a permutaciones dentro de un for (let permuta of permutaciones(charsRestantes)) y cada caso lo incluyo en el arrai de salida.
Cuando sale de esta función permutaciones trato el array resultante para seleccionar aquellos elementos que incluyan los terminos buscados, en este caso r2d2 y c3po. Los seleccionados los pongo en otro array definitivo que me servira para conseguir los datos para el return definitivo, que luego imprimo por consola.