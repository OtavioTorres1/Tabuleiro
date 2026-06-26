// tabuleiro.js — versão final com snake-like + sprites + eventos por personagem + animação em bônus

const casas = 56;

// lê os índices dos personagens selecionados (0..5) que o menu salvou
const selectedIndices = JSON.parse(localStorage.getItem('selectedIndices')) || [0, 1, 2];

// número de jogadores = quantos personagens foram selecionados
const numPlayers = selectedIndices.length;

// posições e estado por jogador (tamanho dinâmico)
let posicoes = Array(numPlayers).fill(0);
let jogadorAtual = 0;
let pularJogador = Array(numPlayers).fill(false);

// cria tabuleiro snake-like
const tabuleiro = document.getElementById("tabuleiro");
const linhas = 7;
const colunas = 8;
tabuleiro.style.display = "grid";
tabuleiro.style.gridTemplateColumns = `repeat(${colunas}, 70px)`;

// gera as casas em ordem snake-like
for (let i = 0; i < linhas; i++) {
  for (let j = 0; j < colunas; j++) {
    const div = document.createElement("div");
    div.classList.add("casa");

    let index;
    if (i % 2 === 0) {
      index = i * colunas + j; // linha par → esquerda → direita
    } else {
      index = i * colunas + (colunas - 1 - j); // linha ímpar → direita → esquerda
    }

    div.setAttribute("id", "casa-" + index);
    tabuleiro.appendChild(div);
  }
}

// mapeamento de índices de personagem (0..5) para caminhos de sprite
const spritePaths = {
  0: 'images/Sprite1_MaeSolteira.png',
  1: 'images/Sprite1_Trans.png',
  2: 'images/Sprite1_Obeso.png',
  3: 'images/Sprite1_Idoso.png',
  4: 'images/Sprite1_MN.png',
  5: 'images/Sprite1_Estrangeira.png'
};

// casas que são de evento
const casasDeEvento = [2, 5, 10, 13, 18, 21, 26, 29, 34, 37, 42, 45, 50, 53];

// desenha bonecos no tabuleiro usando os sprites
function desenharBonecos() {
  document.querySelectorAll(".casa").forEach(c => c.innerHTML = "");

  for (let i = 0; i < posicoes.length; i++) {
    const casa = document.getElementById("casa-" + posicoes[i]);
    if (casa) {
      const charIndex = selectedIndices[i];
      const src = spritePaths[charIndex] || 'images/placeholder.jpg';
      const img = document.createElement("img");
      img.src = src;
      img.className = "sprite-boneco";
      casa.appendChild(img);
    }
  }
}

// animação de movimento normal (pelo dado)
async function animarMovimento(jogador, passos) {
  for (let p = 0; p < passos; p++) {
    posicoes[jogador]++;
    if (posicoes[jogador] >= casas) {
      posicoes[jogador] = casas - 1;
      desenharBonecos();
      return;
    }
    desenharBonecos();
    await new Promise(r => setTimeout(r, 400));
  }
}

// animação de movimento para eventos (pode ir pra frente ou pra trás)
async function animarMovimentoEvento(jogador, delta) {
  let passos = Math.abs(delta);
  let direcao = delta > 0 ? 1 : -1;

  for (let p = 0; p < passos; p++) {
    posicoes[jogador] += direcao;
    if (posicoes[jogador] < 0) posicoes[jogador] = 0;
    if (posicoes[jogador] >= casas) posicoes[jogador] = casas - 1;
    desenharBonecos();
    await new Promise(r => setTimeout(r, 400));
  }
}

// eventos por personagem (desafios e benefícios)
const eventosPorPersonagem = {
  1: { // Pessoa trans
    desafios: [
      { descricao: "Sofre transfobia na escola → Volte 2 casas", efeito: async (j) => await animarMovimentoEvento(j, -2) },
      { descricao: "Dificuldade para achar empregos → Fique 1 rodada sem jogar", efeito: (j) => pularJogador[j] = true },
      { descricao: "É desrespeitada no banheiro público → Volte 3 casas", efeito: async (j) => await animarMovimentoEvento(j, -3) },
      { descricao: "Enfrenta burocracia com documentos → Perde a próxima jogada", efeito: (j) => pularJogador[j] = true }
    ],
    beneficios: [
      { descricao: "Celebra o Mês do Orgulho → Avance 2 casas", efeito: async (j) => await animarMovimentoEvento(j, +2) },
      { descricao: "Consegue tratamento no SUS → Avance 3 casas", efeito: async (j) => await animarMovimentoEvento(j, +3) },
      { descricao: "Faz parte de coletivo LGBTQIA+ → Jogue o dado novamente", efeito: (j) => {} },
      { descricao: "Recebe apoio da família → Avance 1 casa", efeito: async (j) => await animarMovimentoEvento(j, +1) }
    ]
  },
  4: { // Pessoa negra
    desafios: [
      { descricao: "Enfrenta racismo no trabalho → Volte 2 casas", efeito: async (j) => await animarMovimentoEvento(j, -2) },
      { descricao: "Mal atendida em um estabelecimento → Perde a próxima rodada", efeito: (j) => pularJogador[j] = true },
      { descricao: "Acusado injustamente em loja → Volte 3 casas", efeito: async (j) => await animarMovimentoEvento(j, -3) },
      { descricao: "Sofre racismo em seleção de emprego → Fique 1 rodada sem jogar", efeito: (j) => pularJogador[j] = true }
    ],
    beneficios: [
      { descricao: "Dia da Consciência Negra → Avance 2 casas", efeito: async (j) => await animarMovimentoEvento(j, +2) },
      { descricao: "Passa na universidade por cotas → Avance 3 casas", efeito: async (j) => await animarMovimentoEvento(j, +3) },
      { descricao: "Engajado em movimento cultural → Avance 1 casa", efeito: async (j) => await animarMovimentoEvento(j, +1) },
      { descricao: "Ganha promoção no trabalho → Jogue o dado novamente", efeito: (j) => {} }
    ]
  },
  0: { // Mãe solteira
    desafios: [
      { descricao: "Perde o dia cuidando dos filhos → Fique 1 rodada sem jogar", efeito: (j) => pularJogador[j] = true },
      { descricao: "Recebe críticas → Volte 1 casa", efeito: async (j) => await animarMovimentoEvento(j, -1) },
      { descricao: "Dificuldade em pagar contas → Volte 2 casas", efeito: async (j) => await animarMovimentoEvento(j, -2) },
      { descricao: "Sem vaga em creche → Perde a próxima rodada", efeito: (j) => pularJogador[j] = true }
    ],
    beneficios: [
      { descricao: "Recebe aumento salarial → Avance 3 casas", efeito: async (j) => await animarMovimentoEvento(j, +3) },
      { descricao: "Apoio de vizinhos/família → Avance 1 casa", efeito: async (j) => await animarMovimentoEvento(j, +1) },
      { descricao: "Consegue vaga em programa social → Avance 2 casas", efeito: async (j) => await animarMovimentoEvento(j, +2) },
      { descricao: "Filho se destaca na escola → Jogue o dado novamente", efeito: (j) => {} }
    ]
  },
  3: { // Idoso
    desafios: [
      { descricao: "Vulnerável a doenças → Fique 1 rodada sem jogar", efeito: (j) => pularJogador[j] = true },
      { descricao: "Sofre etarismo → Volte 2 casas", efeito: async (j) => await animarMovimentoEvento(j, -2) },
      { descricao: "Dificuldade de locomoção → Volte 3 casas", efeito: async (j) => await animarMovimentoEvento(j, -3) },
      { descricao: "Solidão → Perde a próxima rodada", efeito: (j) => pularJogador[j] = true }
    ],
    beneficios: [
      { descricao: "Conquista aposentadoria → Avance 3 casas", efeito: async (j) => await animarMovimentoEvento(j, +3) },
      { descricao: "Prioridade em serviços → Avance 2 casas", efeito: async (j) => await animarMovimentoEvento(j, +2) },
      { descricao: "Grupo de convivência → Jogue o dado novamente", efeito: (j) => {} },
      { descricao: "Recebe cuidado da família → Avance 1 casa", efeito: async (j) => await animarMovimentoEvento(j, +1) }
    ]
  },
  2: { // Pessoa obesa
    desafios: [
      { descricao: "Dificuldades no dia a dia → Volte 2 casas", efeito: async (j) => await animarMovimentoEvento(j, -2) },
      { descricao: "Depressão e compulsão → Fique 1 rodada sem jogar", efeito: (j) => pularJogador[j] = true },
      { descricao: "Sofre preconceito em entrevistas → Volte 3 casas", efeito: async (j) => await animarMovimentoEvento(j, -3) },
      { descricao: "Transporte público difícil → Perde a próxima rodada", efeito: (j) => pularJogador[j] = true }
    ],
    beneficios: [
      { descricao: "Consegue plano de saúde → Avance 3 casas", efeito: async (j) => await animarMovimentoEvento(j, +3) },
      { descricao: "Grupo de apoio → Avance 2 casas", efeito: async (j) => await animarMovimentoEvento(j, +2) },
      { descricao: "Descobre atividade física prazerosa → Avance 1 casa", efeito: async (j) => await animarMovimentoEvento(j, +1) },
      { descricao: "Amigos incentivam autoestima → Jogue o dado novamente", efeito: (j) => {} }
    ]
  },
  5: { // Estrangeira
    desafios: [
      { descricao: "É deportado → Volte 4 casas", efeito: async (j) => await animarMovimentoEvento(j, -4) },
      { descricao: "Barreira de idioma → Fique 1 rodada sem jogar", efeito: (j) => pularJogador[j] = true },
      { descricao: "Sofre xenofobia → Volte 2 casas", efeito: async (j) => await animarMovimentoEvento(j, -2) },
      { descricao: "Diploma não reconhecido → Perde a próxima rodada", efeito: (j) => pularJogador[j] = true }
    ],
    beneficios: [
      { descricao: "Conquista emprego → Avance 3 casas", efeito: async (j) => await animarMovimentoEvento(j, +3) },
      { descricao: "Aprende o idioma → Avance 2 casas", efeito: async (j) => await animarMovimentoEvento(j, +2) },
      { descricao: "É acolhido por comunidade → Avance 1 casa", efeito: async (j) => await animarMovimentoEvento(j, +1) },
      { descricao: "Regulariza documentos → Jogue o dado novamente", efeito: (j) => {} }
    ]
  }
};

// aplica evento sorteado do personagem
async function aplicarEventoPorPersonagem(jogador) {
  const personagemIndex = selectedIndices[jogador];
  const dadosPersonagem = eventosPorPersonagem[personagemIndex];
  if (!dadosPersonagem) return false;

  const tipo = Math.random() < 0.5 ? "desafios" : "beneficios";
  const lista = dadosPersonagem[tipo];
  const evento = lista[Math.floor(Math.random() * lista.length)];

  alert(`⚡ Jogador ${jogador + 1} (${tipo.slice(0, -1)}) → ${evento.descricao}`);
  await evento.efeito(jogador);
  desenharBonecos();

  if (evento.descricao.includes("Jogue o dado novamente")) {
    return true;
  }
  return false;
}

desenharBonecos();
document.getElementById("status").innerText = `É a vez do Jogador ${jogadorAtual + 1}`;

// lógica do botão/jogar dado
async function jogarDado() {
  const botao = document.getElementById("botao-dado");
  if (botao.disabled) return;

  botao.disabled = true;
  botao.classList.add("bloqueado");

  try {
    const dado = Math.floor(Math.random() * 6) + 1;
    document.getElementById("resultado").innerText = `${dado}`;

    let destino = posicoes[jogadorAtual] + dado;
    if (destino >= casas - 1) destino = casas - 1;

    const passos = destino - posicoes[jogadorAtual];
    if (passos > 0) await animarMovimento(jogadorAtual, passos);

    if (posicoes[jogadorAtual] >= casas - 1) {
      alert(`🎉 Jogador ${jogadorAtual + 1} chegou ao fim!`);
      return;
    }

    // verifica eventos
    const pos = posicoes[jogadorAtual];
    let repetir = false;
    if (casasDeEvento.includes(pos)) {
      repetir = await aplicarEventoPorPersonagem(jogadorAtual);
    }

    // regra do 6 OU evento "jogar novamente"
    if (dado === 6 || repetir) {
      alert(`🎲 Jogador ${jogadorAtual + 1} joga novamente!`);
      return;
    }

    // passa a vez
    jogadorAtual = (jogadorAtual + 1) % posicoes.length;

    if (pularJogador[jogadorAtual]) {
      alert(`🚫 Jogador ${jogadorAtual + 1} perdeu a vez!`);
      pularJogador[jogadorAtual] = false;
      jogadorAtual = (jogadorAtual + 1) % posicoes.length;
    }

    document.getElementById("status").innerText = `É a vez do Jogador ${jogadorAtual + 1}`;
  } finally {
    botao.disabled = false;
    botao.classList.remove("bloqueado");
  }
}

window.jogarDado = jogarDado;
