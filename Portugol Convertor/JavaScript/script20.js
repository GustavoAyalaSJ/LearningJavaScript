function FibonnaciVetores(){
    let primeiroTermo = [];
    let a = 0;
    let b = 1;
    let c;

    for (let i = 0; i < 20; i++){
        primeiroTermo[i] = a
        c = a + b;
        a = b;
        b = c
    }

    let resultado = "";
    for (let i = 0; i <20; i++){
        resultado+= primeiroTermo[i] + " ";
    }

    alert("Sequência de Fibonacci (20 primeiros termso):\n"+ resultado);
}