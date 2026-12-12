function geradorImpar() {
    
    let resultado = "";

    for (let numero = 101; numero <= 199; numero += 2) {
        resultado += numero + "\n";
    }

    alert("Números ímpares entre 101 e 199:\n" + resultado);

}