let charState = {
    char1: false,
    char2: false,
    char3: false,
    char4: false,
    char5: false,
    char6: false
};

function setCharState(id, value) {
    charState[id] = value;
}

function getCharState() {
    return charState;
}

// Debug no console
window._menuChar_debug = {
    getCharState,
    setCharState
};

