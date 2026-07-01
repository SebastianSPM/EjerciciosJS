let numero1 = 7;

if((numero1 % 3 == 0) && (numero1 % 5 == 0)){
    console.log("Fizzbuzz");
}else if(numero1 % 3 == 0){
    console.log("Fizz");
}else if(numero1 % 5 == 0){
    console.log("Buzz");
}else{
    console.log("numero: " + numero1);
}

for(let numero = 1; numero <= 10; numero+=1){
    console.log(numero1,"X",numero," = ",numero1 * numero);
}

let incremento = 1;

while(incremento <= 20){

    if(incremento % 2 == 0){
        console.log("PERSONA A = ", incremento);
    }else{
        console.log("PERSONA B = ", incremento);
    }

    incremento+=1
}