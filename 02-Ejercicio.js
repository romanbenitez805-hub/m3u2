 let distancia = 2500000; 

let transporte;

if (distancia <= 1000) {
  transporte = "a pie";
} else if (distancia <= 10000) {
  transporte = "en bicicleta";
} else if (distancia <= 30000) {
  transporte = "en colectivo";
} else if (distancia <= 100000) {
  transporte = "en auto";
} else {
  transporte = "en avión";
}

console.log(`Para recorrer ${distancia} metros, el medio de transporte más adecuado es ${transporte}.`);
