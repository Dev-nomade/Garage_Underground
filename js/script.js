/* ============================================
   Garage Underground - JavaScript Externo
   Todas as funcionalidades do site
   ============================================ */

/* ---- 1. Menu Hamburguer (todas as paginas) ---- */
function toggleMenu(btn) {
  let navegacao = document.querySelector('.menu-links');
  navegacao.classList.toggle('open');
  let menuAberto = navegacao.classList.contains('open');
  if (menuAberto) {
    btn.innerHTML = '\u2715';
  } else {
    btn.innerHTML = '\u2630';
  }
}

/* ---- 2. Calcular Idade (funcao auxiliar reutilizada) ---- */
function calcularIdade(dataNascimento) {
  let hoje = new Date();
  let nasc = new Date(dataNascimento);
  let idade = hoje.getFullYear() - nasc.getFullYear();
  let mesAtual = hoje.getMonth();
  let mesNascimento = nasc.getMonth();
  let diaAtual = hoje.getDate();
  let diaNascimento = nasc.getDate();

  if (mesAtual < mesNascimento) {
    idade = idade - 1;
  } else if (mesAtual === mesNascimento && diaAtual < diaNascimento) {
    idade = idade - 1;
  }

  return idade;
}

/* ---- 3. Filtro por Categoria (index.html) ---- */
function filterCards(categoria, botaoClicado) {
  let todosOsCards = document.querySelectorAll('.grade-cards .cartao');
  let todosOsBotoes = document.querySelectorAll('.botao-filtro');

  todosOsCards.forEach(function(card) {
    let categoriaDoCard = card.getAttribute('data-category');

    if (categoria === 'todos') {
      card.style.display = '';
    } else if (categoriaDoCard === categoria) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });

  todosOsBotoes.forEach(function(botao) {
    botao.style.background = 'transparent';
    botao.style.color = '#a855f7';
  });

  botaoClicado.style.background = '#a855f7';
  botaoClicado.style.color = '#fff';
}

/* ---- 4. Cadastro com Verificacao de Idade (cadastro.html) ---- */
function cadastrar(evento) {
  evento.preventDefault();

  let dataNascimento = document.getElementById('dataNascimento').value;
  let avisoErro = document.getElementById('ageWarning');
  let avisoSucesso = document.getElementById('ageSuccess');

  avisoErro.style.display = 'none';
  avisoSucesso.style.display = 'none';

  if (!dataNascimento) {
    avisoErro.textContent = 'Informe sua data de nascimento.';
    avisoErro.style.display = 'block';
    return false;
  }

  let idadeDoCliente = calcularIdade(dataNascimento);

  if (idadeDoCliente < 18) {
    avisoErro.style.display = 'block';
    return false;
  }

  avisoSucesso.style.display = 'block';
  return false;
}

/* ---- 5. Selecao de Veiculo (reserva.html) ---- */
let precoSelecionado = 800;
let nomeSelecionado = 'VW Gol Quadrado Turbo';

function selectCar(cardClicado, nomeDoCarro, precoDaDiaria) {
  let todosOsCards = document.querySelectorAll('.car-select-card');

  todosOsCards.forEach(function(card) {
    card.classList.remove('selected');
  });

  cardClicado.classList.add('selected');

  precoSelecionado = precoDaDiaria;
  nomeSelecionado = nomeDoCarro;

  let resumoCarro = document.getElementById('sumCar');
  let resumoDiaria = document.getElementById('sumDaily');

  resumoCarro.textContent = nomeDoCarro;
  resumoDiaria.textContent = 'R$ ' + precoDaDiaria.toLocaleString('pt-BR');

  calcularReserva();
}

/* ---- 6. Calculo da Reserva (reserva.html) ---- */
function calcularReserva() {
  let dataRetirada = document.getElementById('dataRetirada').value;
  let dataDevolucao = document.getElementById('dataDevolucao').value;
  let campoDias = document.getElementById('sumDays');
  let campoTotal = document.getElementById('sumTotal');

  if (!dataRetirada || !dataDevolucao) {
    campoDias.textContent = '-';
    campoTotal.textContent = 'R$ 0';
    return;
  }

  let dataInicio = new Date(dataRetirada + 'T00:00:00');
  let dataFim = new Date(dataDevolucao + 'T00:00:00');

  let diferencaEmMilissegundos = dataFim - dataInicio;
  let milissegundosPorDia = 1000 * 60 * 60 * 24;
  let quantidadeDeDias = Math.ceil(diferencaEmMilissegundos / milissegundosPorDia);

  if (quantidadeDeDias < 0) {
    campoDias.textContent = 'Data inválida';
    campoTotal.textContent = 'R$ 0';
    return;
  }

  if (quantidadeDeDias === 0) {
    quantidadeDeDias = 1;
  }

  let totalReserva = quantidadeDeDias * precoSelecionado;

  campoDias.textContent = quantidadeDeDias + ' dia(s)';
  campoTotal.textContent = 'R$ ' + totalReserva.toLocaleString('pt-BR');
}

/* ---- 7. Validacao e Envio da Reserva (reserva.html) ---- */
function enviarReserva(evento) {
  evento.preventDefault();

  let nomeDoCliente = document.getElementById('nomeReserva').value.trim();
  let dataRetirada = document.getElementById('dataRetirada').value;
  let dataDevolucao = document.getElementById('dataDevolucao').value;

  if (!nomeDoCliente) {
    alert('Por favor, preencha seu nome.');
    return false;
  }

  if (!dataRetirada || !dataDevolucao) {
    alert('Por favor, selecione as datas de retirada e devolução.');
    return false;
  }

  let dataDeRetirada = new Date(dataRetirada + 'T00:00:00');
  let dataDeDevolucao = new Date(dataDevolucao + 'T00:00:00');
  let hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (dataDeRetirada < hoje) {
    alert('A data de retirada não pode ser anterior a hoje.');
    return false;
  }

  if (dataDeDevolucao < dataDeRetirada) {
    alert('A data de devolução deve ser igual ou posterior à data de retirada.');
    return false;
  }

  let mensagemSucesso = document.getElementById('reservaSuccess');
  mensagemSucesso.style.display = 'block';
  return false;
}

/* ---- 8. Simulador de Aluguel com Desconto (simulador.html) ---- */
function calcularSimulador() {

  /* Pegar os valores do formulario */
  let campoVeiculo = document.getElementById('simCarro');
  let precoDaDiaria = parseInt(campoVeiculo.value);
  let quantidadeDeDias = parseInt(document.getElementById('simDias').value) || 0;
  let dataNascimento = document.getElementById('simNascimento').value;
  let avisoDeIdade = document.getElementById('idadeAviso');

  /* Pegar o nome do carro selecionado */
  let opcaoSelecionada = campoVeiculo.options[campoVeiculo.selectedIndex].text;
  let nomeDoCarro = opcaoSelecionada.split(' — ')[0];

  /* Verificar se informou a data de nascimento */
  if (!dataNascimento) {
    avisoDeIdade.style.display = 'block';
    avisoDeIdade.textContent = 'Informe sua data de nascimento.';
    return;
  }

  /* Verificar se é menor de 18 anos */
  let idadeDoCliente = calcularIdade(dataNascimento);

  if (idadeDoCliente < 18) {
    avisoDeIdade.style.display = 'block';
    avisoDeIdade.textContent = 'Aviso: Menor de 18 anos não pode alugar veículos.';
    return;
  }

  avisoDeIdade.style.display = 'none';

  /* Minimo de 1 dia */
  if (quantidadeDeDias < 1) {
    quantidadeDeDias = 1;
  }

  /* Calculo de desconto por periodo */
  let porcentagemDesconto = 0;
  let textoDesconto = '';

  if (quantidadeDeDias >= 30) {
    porcentagemDesconto = 0.20;
    textoDesconto = '20% (30+ dias)';
  } else if (quantidadeDeDias >= 14) {
    porcentagemDesconto = 0.12;
    textoDesconto = '12% (14+ dias)';
  } else if (quantidadeDeDias >= 7) {
    porcentagemDesconto = 0.08;
    textoDesconto = '8% (7+ dias)';
  }

  /* Total = valor diario x dias - desconto */
  let subtotal = precoDaDiaria * quantidadeDeDias;
  let valorDoDesconto = subtotal * porcentagemDesconto;
  let totalFinal = subtotal - valorDoDesconto;

  /* Mostrar os resultados na tela */
  let resultadoCarro = document.getElementById('resCarro');
  let resultadoDiaria = document.getElementById('resDiaria');
  let resultadoDias = document.getElementById('resDias');
  let resultadoTotal = document.getElementById('resTotal');
  let linhaDesconto = document.getElementById('resDescontoRow');
  let resultadoDesconto = document.getElementById('resDesconto');

  resultadoCarro.textContent = nomeDoCarro;
  resultadoDiaria.textContent = 'R$ ' + precoDaDiaria;
  resultadoDias.textContent = quantidadeDeDias + ' dia(s)';

  if (porcentagemDesconto > 0) {
    linhaDesconto.style.display = 'flex';
    resultadoDesconto.textContent = '-R$ ' + valorDoDesconto.toLocaleString('pt-BR') + ' (' + textoDesconto + ')';
  } else {
    linhaDesconto.style.display = 'none';
  }

  resultadoTotal.textContent = 'R$ ' + totalFinal.toLocaleString('pt-BR');
}

/* ---- 9. Inicializacao ao Carregar a Pagina ---- */
(function() {

  /* --- Navbar muda de estilo ao rolar a pagina --- */
  let barraDeNavegacao = document.querySelector('.barra-navegacao');

  if (barraDeNavegacao) {
    window.addEventListener('scroll', function() {
      let posicaoDoScroll = window.scrollY;

      if (posicaoDoScroll > 60) {
        barraDeNavegacao.classList.add('scrolled');
      } else {
        barraDeNavegacao.classList.remove('scrolled');
      }
    });
  }

  /* --- Video toca automaticamente no celular --- */
  let videoDoHero = document.querySelector('.hero-video');

  if (videoDoHero) {
    videoDoHero.muted = true;
    videoDoHero.setAttribute('playsinline', '');

    let tentativaDePlay = videoDoHero.play();

    if (tentativaDePlay !== undefined) {
      tentativaDePlay.catch(function() {
        document.addEventListener('touchstart', function tocarVideo() {
          videoDoHero.play();
          document.removeEventListener('touchstart', tocarVideo);
        }, { once: true });
      });
    }
  }

  /* --- Bloquear datas anteriores a hoje na reserva --- */
  let campoDataRetirada = document.getElementById('dataRetirada');
  let campoDataDevolucao = document.getElementById('dataDevolucao');

  if (campoDataRetirada && campoDataDevolucao) {
    let hoje = new Date();
    let dia = String(hoje.getDate()).padStart(2, '0');
    let mes = String(hoje.getMonth() + 1).padStart(2, '0');
    let ano = hoje.getFullYear();
    let dataMinima = ano + '-' + mes + '-' + dia;

    campoDataRetirada.setAttribute('min', dataMinima);
    campoDataDevolucao.setAttribute('min', dataMinima);
  }

})();
