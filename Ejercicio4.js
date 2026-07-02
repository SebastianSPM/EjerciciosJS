//Ejercicio 4

const ventas = [
    120000,
    95000,
    150000,
    80000,
    200000
]
let cantidadDias = 5;
let i = 0;
let sumaTotalVentas = 0;
let total = 0;

while(i <= ventas.length -1){
    sumaTotalVentas = sumaTotalVentas + ventas[i]
    i++;
    
}

total = sumaTotalVentas / cantidadDias;

console.log("\n------------");
console.log(" --VENTAS-- ");
console.log("------------\n");
console.log("TOTAL DE VENTAS: ", ventas.length);
console.log("CANTIDAD DE DÍAS: ", cantidadDias);
console.log("TOTAL: ", total);
