function mediaIdade(){
    var x = 0;
    let idade = parseInt(prompt("Digite a sua idade: "));
    let soma = 0;

    while(idade != 0){
        soma = soma + idade;
        x++;
        idade = parseInt(prompt("Digite outra idade: "));
    }

    if (x > 0){
        let media = soma / x;
        alert ("A média das idades são "+ media);
    } else {
        alert ("Nenhuma idade foi informada.");
    }
}