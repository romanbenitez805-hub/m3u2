let productos = ["laptop", "telefono", "tablet", "monitor"];
let precios = [1000000, 500000, 300000, 4000000];
let disponibles = [true, true, false, true];

for (let i = 0; i < productos.length; i++) {
    console.log(`El ${productos[i]} cuesta $${precios[i]} y su disponibilidad es ${disponibles[i]}.`);
}
