function mostrarTabuada() {
  const valor = document.getElementById("valor1").value;
  const resultado = document.getElementById("resultado");
  const numero = parseInt(valor);

  // Gera a tabuada usando innerHTML
  let tabuadaHTML = `<h2>Tabuada do ${numero}</h2><ul>`;
  for (let i = 1; i <= 10; i++) {
    tabuadaHTML += `<li>${numero} x ${i} = ${numero * i}</li>`;
  }
  tabuadaHTML += `</ul>`;

  resultado.innerHTML = tabuadaHTML;
}
