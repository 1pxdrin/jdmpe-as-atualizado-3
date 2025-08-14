// -------------------- Filtro de Produtos --------------------
function aplicarFiltro() {
  const marca = document.getElementById('filtro-marca').value.toLowerCase();
  const veiculo = document.getElementById('filtro-veiculo').value.toLowerCase();
  const produtos = document.querySelectorAll('.produto');

  produtos.forEach(produto => {
    const nomeProduto = produto.querySelector('h3').textContent.toLowerCase();
    const descricao = produto.querySelector('p').textContent.toLowerCase();
    if (
      (!marca || nomeProduto.includes(marca) || descricao.includes(marca)) &&
      (!veiculo || nomeProduto.includes(veiculo) || descricao.includes(veiculo))
    ) {
      produto.style.display = 'block';
    } else {
      produto.style.display = 'none';
    }
  });
}

// -------------------- Cookie Consent --------------------
function acceptCookies() {
  document.getElementById("cookie-consent").style.display = "none";
  localStorage.setItem("cookiesAccepted", "true");
}

function declineCookies() {
  document.getElementById("cookie-consent").style.display = "none";
  localStorage.setItem("cookiesAccepted", "false");
}

window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem("cookiesAccepted") === "true") {
    document.getElementById("cookie-consent").style.display = "none";
  }

  // -------------------- Login --------------------
  document.querySelector('.login-area').addEventListener('click', () => {
    alert("Área de login em desenvolvimento.");
  });

  // -------------------- Carrinho --------------------
  document.querySelector('[title="Carrinho"]').addEventListener('click', abrirCarrinho);

  // -------------------- Pesquisar --------------------
  document.querySelector('[title="Pesquisar"]').addEventListener('click', () => {
    const termo = prompt("Digite o que deseja buscar:");
    if (termo) {
      alert(`Você buscou por: ${termo}`);
    }
  });

  // -------------------- Botões Comprar --------------------
  const botoes = document.querySelectorAll('.btn-comprar');
  botoes.forEach(botao => {
    const nome = botao.closest('.produto').querySelector('h3').textContent;
    const precoTexto = botao.closest('.produto').querySelector('.preco')?.textContent?.replace('R$ ', '') || "0";
    const preco = parseFloat(precoTexto.replace('.', '').replace(',', '.'));

    botao.addEventListener('click', () => {
      adicionarAoCarrinho(nome, preco);
    });
  });
});

// -------------------- Carrinho --------------------
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function atualizarCarrinho() {
  const lista = document.getElementById('itens-carrinho');
  const total = document.getElementById('total-carrinho');
  lista.innerHTML = '';
  let precoTotal = 0;

  carrinho.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.nome} - R$ ${item.preco.toFixed(2)}
      <button onclick="removerItem(${index})">Remover</button>
    `;
    lista.appendChild(li);
    precoTotal += item.preco;
  });

  total.textContent = `Total: R$ ${precoTotal.toFixed(2)}`;
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function removerItem(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

function adicionarAoCarrinho(nome, preco) {
  carrinho.push({ nome, preco });
  atualizarCarrinho();
  alert("Produto adicionado ao carrinho!");
}

function abrirCarrinho() {
  document.getElementById('carrinho-modal').style.display = 'flex';
  atualizarCarrinho();
}

function fecharCarrinho() {
  document.getElementById('carrinho-modal').style.display = 'none';
}

function finalizarCompra() {
  alert("Compra finalizada com sucesso!");
  carrinho = [];
  atualizarCarrinho();
  fecharCarrinho();
}
document.addEventListener('DOMContentLoaded', () => {
  const estrelas = document.querySelectorAll('.estrela');
  const comentario = document.querySelector('.comentario');

  const textosComentario = [
    'Avalie nossos produtos!',
    'Péssimo',
    'Ruim',
    'Regular',
    'Bom',
    'Excelente!'
  ];

  function atualizarEstrelas(nota) {
    estrelas.forEach(estrela => {
      const valor = Number(estrela.getAttribute('data-valor'));
      if (valor <= nota) {
        estrela.classList.add('filled');
      } else {
        estrela.classList.remove('filled');
      }
    });
    comentario.textContent = textosComentario[nota];
  }

  estrelas.forEach(estrela => {
    estrela.addEventListener('click', () => {
      const nota = Number(estrela.getAttribute('data-valor'));
      atualizarEstrelas(nota);
    });
  });

  atualizarEstrelas(0);
});
document.querySelectorAll('.toggle-text').forEach(link => {
  link.addEventListener('click', function(event) {
    event.preventDefault();

    const extraText = this.nextElementSibling; // seleciona o <p> extra-text seguinte
    if (extraText.style.display === 'none' || extraText.style.display === '') {
      extraText.style.display = 'block';
      this.textContent = 'Leia menos';
    } else {
      extraText.style.display = 'none';
      this.textContent = 'Leia mais';
    }
  });
});
