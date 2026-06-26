// js/menuChar.js - compatível com onclick inline e addEventListener
(function(){
  'use strict';
  console.log('[menuChar] carregando script');

  // já cria objetos globais, mesmo antes do init()
  window.charState = window.charState || {};
  window.selectChar = window.selectChar || function(id){
    console.warn("[menuChar] selectChar chamado antes do init()", id);
  };

  function init() {
    const charEls = Array.from(document.querySelectorAll('.menu-chars-char'));

    if (!charEls.length) {
      console.warn('[menuChar] nenhum .menu-chars-char encontrado na página');
    }

    // inicializa charState se ainda não existir
    charEls.forEach((el, i) => {
      if (!el.id) el.id = 'char' + (i + 1);
      if (!(el.id in window.charState)) window.charState[el.id] = false;
    });

    console.log('[menuChar] charState detectado:', window.charState);

    // adiciona listeners automáticos
    charEls.forEach(el => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', onCharClick);
      el.addEventListener('touchstart', onCharClick, {passive: true});
      if (window.charState[el.id]) el.classList.add('selected');
      else el.classList.remove('selected');
    });

    updateSelectedCountUI();

    // expõe a função global de vez (substitui o placeholder acima)
    window.selectChar = selectChar;
    window.startGame = startGame;

    console.log('[menuChar] inicialização concluída. elementos:', charEls.length);
  }

  function onCharClick(e) {
    if (e.type === 'touchstart') e.preventDefault?.();
    const el = e.currentTarget;
    selectChar(el.id);
  }

  function selectChar(id) {
    const el = document.getElementById(id);
    if (!el) return;

    const isSelected = el.classList.contains('selected');
    const selectedCount = Object.values(window.charState).filter(Boolean).length;

    if (isSelected) {
      el.classList.remove('selected');
      window.charState[id] = false;
    } else {
      if (selectedCount >= 3) {
        el.classList.add('shake');
        setTimeout(() => el.classList.remove('shake'), 250);
        alert('Você já selecionou 3 personagens.');
        return;
      }
      el.classList.add('selected');
      window.charState[id] = true;
    }

    console.log('[menuChar] toggle', id, '->', window.charState[id]);
    updateSelectedCountUI();
  }

  function updateSelectedCountUI() {
    const count = Object.values(window.charState).filter(Boolean).length;
    const startBtn = document.querySelector('.menu-char-startgame');
    if (startBtn) {
      startBtn.textContent = count === 3 ? 'Jogar' : `Selecionados: ${count}/3`;
      startBtn.classList.toggle('ready', count === 3);
    }
  }

  function getSelectedIndices() {
    const selected = [];
    Object.keys(window.charState).sort((a,b) => {
      const na = parseInt(a.replace(/\D/g,''),10) || 0;
      const nb = parseInt(b.replace(/\D/g,''),10) || 0;
      return na - nb;
    }).forEach(key => {
      if (window.charState[key]) {
        const idx = parseInt(key.replace(/\D/g,''),10);
        if (!isNaN(idx)) selected.push(idx - 1);
      }
    });
    return selected;
  }

  function startGame() {
    const selected = getSelectedIndices();
    if (selected.length !== 3) {
      alert('Selecione exatamente 3 personagens para começar o jogo.');
      return;
    }
    localStorage.setItem('selectedIndices', JSON.stringify(selected));
    console.log('[menuChar] selectedIndices salvo:', selected);
    window.location.href = 'tabuleiro.php';
  }

  document.addEventListener('DOMContentLoaded', init);

  window._menuChar_debug = {
    getCharState: () => window.charState,
    getSelectedIndices
  };
})();
