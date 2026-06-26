const playButton =  document.getElementById('menuButtons');
const charSelection = document.getElementById('menuCharSelection');


function openCharSelection() {
    playButton.style.display = 'none'
    charSelection.style.display = 'flex'
}

function closeCharSelection() {
    playButton.style.display = 'flex'
    charSelection.style.display = 'none'
}
