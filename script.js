// script.js - versão atualizada e corrigida
let carrinho = [];

/* === util: encontra o container onde injetamos HTML === */
function getContentContainer() {
  return document.getElementById('content')
      || document.getElementById('conteudo')
      || document.querySelector('main')
      || document.querySelector('#main')
      || document.body;
}

/* === atualiza contador (se existir) === */
function atualizarContador() {
  const contador = document.getElementById('contador') || document.getElementById('cart-count');
  if (contador) contador.textContent = carrinho.length;
}

/* === ativa botões nos cards de produto (quando a página produtos for carregada) === */
function ativarBotoesProduto() {
  const produtos = Array.from(document.querySelectorAll('.item, .produto-card, .prod-item'));
  produtos.forEach(prod => {
    if (prod.querySelector('.btn-add')) return;

    const texto = (prod.querySelector('p') && prod.querySelector('p').textContent)
                  || prod.dataset.nome
                  || prod.getAttribute('data-nome')
                  || 'Produto';
    let nome = texto;
    let preco = 0;

    const precoMatch = texto.match(/R\$\s*([\d\.]+,\d{2}|\d+,\d{2}|\d+(\.\d+)?)/);
    if (precoMatch) {
      preco = parseFloat(precoMatch[1].replace('.', '').replace(',', '.'));
    } else if (prod.dataset.preco) {
      preco = parseFloat(String(prod.dataset.preco).replace(',', '.')) || 0;
    }

    const botao = document.createElement('button');
    botao.textContent = 'Adicionar ao Carrinho';
    botao.className = 'btn-add';
    botao.addEventListener('click', () => {
      carrinho.push({ nome, preco });
      atualizarContador();
      alert(`${nome} adicionado ao carrinho!`);
    });
    prod.appendChild(botao);
  });
}

/* === mostra carrinho (quando a página carrinho for carregada) === */
function mostrarCarrinho() {
  const divCarrinho = document.getElementById('itens-carrinho');
  const totalDiv = document.getElementById('total') || document.getElementById('total-carrinho');
  const finalizarBtn = document.getElementById('finalizar-btn');

  if (!divCarrinho) return;

  // Carrinho vazio (SEM mensagem visível)
  if (carrinho.length === 0) {
    divCarrinho.innerHTML = "";  
    if (totalDiv) totalDiv.textContent = '';
    if (finalizarBtn) finalizarBtn.style.display = 'none';
    return;
  }

  divCarrinho.innerHTML = '';
  const lista = document.createElement('ul');
  lista.style.listStyle = 'none';
  lista.style.padding = '0';
  let total = 0;

  carrinho.forEach((item, i) => {
    const li = document.createElement('li');
    li.style.display = 'flex';
    li.style.justifyContent = 'space-between';
    li.style.alignItems = 'center';
    li.style.margin = '8px auto';
    li.style.maxWidth = '420px';
    li.style.background = '#111';
    li.style.padding = '10px 14px';
    li.style.borderRadius = '8px';
    li.style.boxShadow = '0 0 8px rgba(255,165,0,0.2)';

    const spanNome = document.createElement('span');
    spanNome.textContent = item.nome;

    const rightBox = document.createElement('div');
    rightBox.style.display = 'flex';
    rightBox.style.alignItems = 'center';

    const spanPreco = document.createElement('span');
    spanPreco.textContent = (item.preco && item.preco > 0)
      ? `R$ ${item.preco.toFixed(2).replace('.', ',')}`
      : '';

    const remover = document.createElement('button');
    remover.textContent = 'Remover';
    remover.className = 'btn-remove';
    remover.style.marginLeft = '10px';
    remover.addEventListener('click', () => {
      carrinho.splice(i, 1);
      atualizarContador();
      mostrarCarrinho();
    });

    rightBox.appendChild(spanPreco);
    rightBox.appendChild(remover);

    li.appendChild(spanNome);
    li.appendChild(rightBox);
    lista.appendChild(li);

    total += (item.preco || 0);
  });

  divCarrinho.appendChild(lista);

  if (totalDiv) totalDiv.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;

  if (finalizarBtn) {
    finalizarBtn.style.display = 'inline-block';
    finalizarBtn.onclick = () => {
      alert('Compra finalizada com sucesso! 🍊');
      carrinho = [];
      atualizarContador();
      mostrarCarrinho();
    };
  }
}

/* === inicializa o formulário de contato === */
function initContato() {
  const form = document.getElementById('form-contato');
  const msg = document.getElementById('mensagem-enviada');

  if (!form) return;

  const formClone = form.cloneNode(true);
  form.parentNode.replaceChild(formClone, form);

  const actualForm = document.getElementById('form-contato');
  const actualMsg = document.getElementById('mensagem-enviada');

  actualForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (actualMsg) {
      actualMsg.style.display = 'block';
      actualMsg.classList.remove('mensagem-sumir');
    }
    actualForm.reset();

    setTimeout(() => {
      if (actualMsg) actualMsg.classList.add('mensagem-sumir');
    }, 2000);

    setTimeout(() => {
      if (actualMsg) actualMsg.style.display = 'none';
    }, 2700);
  });
}

/* === carregar páginas via fetch === */
function carregarPagina(pagina) {
  const content = getContentContainer();
  if (!pagina) return;
  
  fetch(pagina)
    .then(res => {
      if (!res.ok) throw new Error('Página não encontrada: ' + pagina);
      return res.text();
    })
    .then(html => {
      content.innerHTML = html;

      if (pagina.includes('produtos')) ativarBotoesProduto();
      if (pagina.includes('carrinho')) mostrarCarrinho();
      if (pagina.includes('contato')) initContato();

      atualizarContador();
    })
    .catch(err => {
      console.error(err);
      content.innerHTML = `<p style="color: #ffa64d;">Erro ao carregar ${pagina}</p>`;
    });
}

/* === inicialização === */
document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('[data-page]');
    if (!link) return;
    e.preventDefault();
    const pagina = link.getAttribute('data-page');
    carregarPagina(pagina);
  });
});

document.addEventListener("DOMContentLoaded", function() {
  const links = document.querySelectorAll(".nav-links a");

  links.forEach(function(link) {
    link.addEventListener("click", function(event) {
      const currentPage = window.location.pathname.split("/").pop();
      const targetPage = this.getAttribute("href");

      if (currentPage === targetPage) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(function() {
          window.location.reload();
        }, 300);
      }
    });
  });

  const botaoComprar = document.querySelector(".btn-comprar");
  if (botaoComprar) {
    botaoComprar.addEventListener("click", function() {
      window.location.href = "produtos.html";
    });
  }
});
