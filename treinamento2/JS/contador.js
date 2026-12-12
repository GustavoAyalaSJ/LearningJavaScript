function incrementar(){
    const increase = document.getElementById("numero");
    const warningMessage = document.getElementById("mensagem");

    let contador = Number(increase.textContent);

    contador++
    increase.textContent = contador;

    if(contador > 5){
        warningMessage.textContent = "Aviso! Contador não poderá passar de 5 cliques."
        return;
    }


}