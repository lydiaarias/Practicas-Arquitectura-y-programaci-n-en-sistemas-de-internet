import axios from "axios";

//ejercicio 1


//ejercicio 1
function sumaRecursiva(arr: number[]): number {

  if(arr.length===0){
    return 0;

  }else{
    let numero=0;
    numero=arr.at(arr.length-1) as number
    arr.pop();
    return numero+sumaRecursiva(arr);
  }
}

const numeros = [1, 2, 3, 4, 5];
const resultadoSuma = sumaRecursiva(numeros);
console.log(`La suma recursiva es: ${resultadoSuma}`); // Debería imprimir 15