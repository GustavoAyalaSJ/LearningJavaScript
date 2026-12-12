function somaImpar(){

    let soma = 0

    for (let i = 1; i < 500; i+=2){
        if (i % 3 == 0){
            soma+=i;
        }
    }

    alert ("A soma dos números ímpares múltiplos de 3 entre 1 e 500 é: "+ soma);
}