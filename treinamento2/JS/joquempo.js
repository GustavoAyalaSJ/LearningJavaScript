function mapChoice(number) {
    switch (number) {
        case 1:
            return "Pedra";
        case 2:
            return "Papel";
        case 3:
            return "Tesoura";
        default:
            return null;
    }
}

function playGame() {
    const spanPlayer = document.getElementById("choicePlayer");
    const spanBot = document.getElementById("choiceBot");
    const spanResult = document.getElementById("resultado");

    const rawInput = prompt("Escolha: "+"\n"+"1 - Pedra"+"\n"+"2 - Papel"+"\n"+"3 - Tesoura");
    const playerNumber = parseInt(rawInput, 10);
    const playerChoice = mapChoice(playerNumber);

    if (!playerChoice) {
        spanPlayer.textContent = "Inválido";
        spanBot.textContent = "-";
        spanResult.textContent = "Algarismo fora do padrão! Encerrando o jogo.";
        return;
    }

    const botNumber = Math.floor(Math.random() * 3) + 1;
    const botChoice = mapChoice(botNumber);

    let outcome = "";
    if (playerChoice === botChoice) {
        outcome = "Empate!";
    } else if (
        (playerChoice === "Pedra" && botChoice === "Tesoura") ||
        (playerChoice === "Papel" && botChoice === "Pedra") ||
        (playerChoice === "Tesoura" && botChoice === "Papel")
    ) {
        outcome = "Você venceu!";
    } else {
        outcome = "Robô venceu!";
    }

    spanPlayer.textContent = playerChoice;
    spanBot.textContent = botChoice;
    spanResult.textContent = outcome;
}
