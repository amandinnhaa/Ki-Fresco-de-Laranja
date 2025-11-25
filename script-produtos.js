document.addEventListener("DOMContentLoaded", function() {
  // Script do botão de voltar
  const links = document.querySelectorAll(".nav-links a");
  links.forEach(function(link) {
    link.addEventListener("click", function(event) {
      const currentPage = window.location.pathname.split("/").pop();
      const targetPage = this.getAttribute("href");
      if (currentPage === targetPage) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => window.location.reload(), 300);
      }
    });
  });

  // ----------------------------
  // 🔸 SISTEMA DO MODAL
  // ----------------------------
  const modal = document.getElementById("modal-quantidade");
  const spanFechar = document.querySelector(".fechar");
  const nomeProduto = document.getElementById("produto-selecionado");
  const inputQuantidade = document.getElementById("quantidade");
  const confirmarBtn = document.getElementById("confirmar-adicao");

  let produtoAtual = null;

  // Abrir modal ao clicar em "Adicionar ao Carrinho"
  document.querySelectorAll(".add-carrinho").forEach(btn => {
    btn.addEventListener("click", e => {
      const card = e.target.closest(".produto-card");

      produtoAtual = {
        nome: card.dataset.nome,
        preco: parseFloat(card.dataset.preco)
      };

      nomeProduto.textContent = produtoAtual.nome;
      inputQuantidade.value = 1;

      modal.style.display = "flex";
    });
  });

  // Fechar modal
  spanFechar.onclick = () => modal.style.display = "none";
  window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

  // ----------------------------
  // 🔸 ADICIONAR AO CARRINHO
  // ----------------------------
  confirmarBtn.addEventListener("click", () => {
    const qtd = parseInt(inputQuantidade.value);

    // Buscar carrinho salvo ou iniciar vazio
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Verificar se já existe esse produto no carrinho
    let itemExistente = carrinho.find(item => item.nome === produtoAtual.nome);

    if (itemExistente) {
      // Só soma a quantidade
      itemExistente.quantidade += qtd;
    } else {
      // Adiciona um novo item
      carrinho.push({
        nome: produtoAtual.nome,
        preco: produtoAtual.preco,
        quantidade: qtd
      });
    }

    // Salvar novamente
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert(`${qtd}x ${produtoAtual.nome} adicionado(s) ao carrinho.`);

    modal.style.display = "none";
  });

});
