const botoes = document.querySelectorAll(".btn-proximo");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    const atual = document.querySelector(".ativo");
    const proximoId = "passo-" + botao.dataset.proximo;
    const proximo = document.getElementById(proximoId);

    if (atual) atual.classList.remove("ativo");
    if (proximo) proximo.classList.add("ativo");
  });
});