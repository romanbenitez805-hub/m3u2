let numeros = [10, 23, 45, 67, 89, 12, 34, 56, 78, 90];
let mayor = [0];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > mayor) {
        mayor = numeros[i]; // actualizamos si encontramos uno más grande
    }
}

for (let i = 0; i < numeros.length; i++) {
  let mensaje = `El número ${numeros[i]}`;
  mensaje += numeros[i] === mayor ? " es el mayor." : " no es el mayor.";
  console.log(mensaje);
}


