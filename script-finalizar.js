document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-pedido");
  const totalPedido = document.getElementById("total-pedido");
  const form = document.getElementById("form-finalizar");

  // Pega o carrinho do localStorage
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  let totalGeral = 0;
  lista.innerHTML = "";

  // Mostra cada item do carrinho com preço correto
  carrinho.forEach(item => {
    const totalItem = item.preco * item.quantidade;
    lista.innerHTML += `
      <div>${item.quantidade}x ${item.nome} — R$${totalItem.toFixed(2)}</div>
    `;
    totalGeral += totalItem;
  });

  // Mostra o total geral
  totalPedido.innerHTML = `<strong>Total Geral: R$${totalGeral.toFixed(2)}</strong>`;

  // Mensagem de sucesso com card e fogos de artifício
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Limpa carrinho e formulário
    localStorage.removeItem("carrinho");
    form.reset();

    // Cria overlay escuro
    const overlay = document.createElement("div");
    overlay.classList.add("overlay-sucesso");
    document.body.appendChild(overlay);

    // Cria card central
    const card = document.createElement("div");
    card.classList.add("card-sucesso");
    card.innerHTML = `<span class="fechar-card">&times;</span><h2>🎉 Pedido realizado com sucesso! 🎉</h2>`;
    overlay.appendChild(card);

    // Função para criar partículas de fogo
    function criarFogo() {
      const cores = ["#ff3c3c", "#ff8c3c", "#fff63c", "#3cff56", "#3cafff", "#bb3cff"];
      const quantidadeParticulas = 8 + Math.floor(Math.random() * 5);
      const left = Math.random() * window.innerWidth;
      const top = Math.random() * window.innerHeight / 2;

      for (let i = 0; i < quantidadeParticulas; i++) {
        const p = document.createElement("span");
        p.classList.add("particula-fogo");
        p.style.background = cores[Math.floor(Math.random() * cores.length)];
        p.style.left = left + "px";
        p.style.top = top + "px";
        p.style.width = 4 + Math.random() * 4 + "px";
        p.style.height = p.style.width;

        const angle = Math.random() * 2 * Math.PI;
        const distance = 50 + Math.random() * 100;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        overlay.appendChild(p);

        p.animate([
          { transform: "translate(0,0)", opacity: 1 },
          { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
        ], {
          duration: 1000 + Math.random() * 500,
          easing: "ease-out"
        });

        setTimeout(() => p.remove(), 1500);
      }
    }

    // Criar fogos a cada 300ms
    const fogoInterval = setInterval(criarFogo, 300);

    // Fechar card ao clicar no "X"
    card.querySelector(".fechar-card").addEventListener("click", () => {
      clearInterval(fogoInterval);
      overlay.remove();
    });
  });
});
