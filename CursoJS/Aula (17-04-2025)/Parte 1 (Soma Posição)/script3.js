let numero = [], posicao, x, y
for (let i = 0; i < 8; i++){
    numero[i] = parseInt(prompt("Digite um valor para "+ (i + 1)))
}
x = parseInt(prompt("Digite um número para posição X (entre 1 e 8) "))
y = parseInt(prompt("Digite um número para posição Y (entre 1 e 8) "))

x -= 1
y -= 1

posicao = numero[x] + numero[y]
alert ("O resultado da soma é "+ posicao+ "\n")