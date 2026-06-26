<?php
session_start();

// Verifica se está logado
if (!isset($_SESSION['usuario'])) {
    header("Location: login.php");
    exit();
}

// Logout
if (isset($_GET['logout'])) {
    session_destroy();
    header("Location: login.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Menu</title>
    <link rel="stylesheet" href="css/menu4.css">
</head>
<body>

<div class="usuario-logado">
    <span><?php echo htmlspecialchars($_SESSION['usuario']); ?></span>
    <a href="?logout=true" class="logout">Sair</a>
</div>

<header></header>
<div class="quadrado">
    <div class="nomeJogo">
        <img src="images/pixil-gif-drawing (1).gif" class="letreiro"> 
    </div>

    <?php include 'characters.php'; ?>

    <section class="menu-play" id="menuButtons">
        <div class="menu-play-buttonlist">
            <a href="menuPersonagens.php">
                <img src="images/novojogo.png" alt="Botão">
            </a>
        </div>
    </section>
</div>

<script src="js/menu.js"></script>
<script src="js/menuCharState.js"></script>
<script src="js/menuChar.js"></script>
<script src="js/menuCharDesc.js"></script>
</body>
</html>