//Faz o menu de seleção de personagens aparecer a descrição do personagem ao passar o mouse por cima

const chars = document.querySelectorAll('.menu-chars-char');
const charDesc = document.querySelector('.menu-chars-chardesc');

const descImg = document.getElementById('chardescimg');
const descName = document.getElementById('chardescname');
const descInfo = document.getElementById('chardescinfo');

chars.forEach(char => {
  char.addEventListener('mouseenter', () => {

    charDesc.classList.add('visible-desc');
    
    const index = parseInt(char.id.replace('char', '')) - 1;
    const hoveredChar = characters[index];

    descImg.style.backgroundImage = `url(${hoveredChar.img})`;
    descName.textContent = hoveredChar.name;
    descInfo.textContent = hoveredChar.desc;

    charDesc.classList.add('visible-desc');
  });


});



