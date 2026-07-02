const ventas = [
    120000,
    95000,
    150000,
    80000,
    200000
]

let mayor = 0;

for (let i = 0; i <= ventas.length - 1; i++) {
    
    for (let j = 0; j <= i; j++) {
        if(ventas[i] > mayor){
            mayor = ventas[i]
        }
    }
    
}

console.log(mayor);






