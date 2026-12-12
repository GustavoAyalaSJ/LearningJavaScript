function tabuada() {
    let numero = parseInt(prompt("Digite um número:"));
    let resultado = "";

    for (let i = 0; i <= 10; i++) {
        resultado += i + " x " + numero + " = " + (i * numero) + "\n";
    }

    alert("Tabuada do " + numero + ":\n\n" + resultado);
}
