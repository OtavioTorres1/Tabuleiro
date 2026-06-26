<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Jogo do Dado</title>
  <link rel="stylesheet" href="css/tabuleiro.css">
</head>
<body>

<div class="hue">

  <div class="tabuleiro-navbar">
    <div class="navbar-buttons">
      <div class="navbutton config"> <img src="images/homeLogo.png"/></div>
    </div>
  </div>

  <!-- Painel lateral fixo -->
  <div class="painel-lateral">
    <h2>- Status -</h2>
    <p id="status">É a vez do Jogador 1</p>
    <div class="botao-dado">
      <button onclick="jogarDado()" id="botao-dado">🎲</button>
      <span> Aperte para rolar o dado</span>
    </div>
    <p id="resultado"> Role o Dado para Começar </p>
  </div>

  <!-- Tabuleiro central -->
  <div class="tabuleiro-box">
    <div class="tabuleiro" id="tabuleiro"></div>
  </div>
</div>

  <script src="js/tabuleiro.js"></script>
</body>
</html>
