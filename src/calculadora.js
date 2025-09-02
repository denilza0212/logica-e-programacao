function somaDeDoisNumeros (valor1,valor2) {
const resultado = valor1+valor2;
return resultado; 
}

function calcularMediaDeDoisNumeros(valor1,valor2){
    // 1. soma de todos os valores
    const resultadoSomaDeDoisValores =  somaDeDoisNumeros (valor1,valor2);

    // 2. Dividi pela quantidade de numeros passados 
    const resultadoDaMediaDoisNumeros = resultadoSomaDeDoisValores / 2;

    // 3. Retornar o resultado de dois valores 
    return resultadoDaMediaDoisNumeros;

}

module.exports ={
    somaDeDoisNumeros
}

