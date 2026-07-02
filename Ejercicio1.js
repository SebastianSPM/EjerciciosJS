let numero1 = 7;

//Ejercicio 1
if((numero1 % 3 == 0) && (numero1 % 5 == 0)){
    console.log("Fizzbuzz");
}else if(numero1 % 3 == 0){
    console.log("Fizz");
}else if(numero1 % 5 == 0){
    console.log("Buzz");
}else{
    console.log("numero: " + numero1);
}
