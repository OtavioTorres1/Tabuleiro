<?php 
// Inclui o array de personagens
include 'characters.php'; 

// Ativa exibição de erros para debug
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Verifica se $characters existe
if (!isset($characters) || empty($characters)) {
    echo "Nenhum personagem disponível!";
    exit;
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Seleção de Personagens</title>
    <link rel="stylesheet" href="css/personagens.css">
</head>
<body>

<section class="menu-chars" id="menuCharSelection">
    <div class="menu-chars-box">
         <div class="menu-closeChar" id="closeCharButton" onClick="history.back()"> X </div>
        <!-- Botão para fechar e voltar ao menu principal -->

        <!-- Lista de personagens -->
        <div class="menu-chars-charlist">
        <?php

            foreach ($characters as $index => $character) {
                echo "
                     <div class='menu-chars-char' id='char" . ($index + 1) . "' onClick='selectChar(this.id)'>
                        <div class='menu-chars-charimg'> <img src='{$character['img']}'> </div>
                        <div class='menu-chars-charname'>{$character['name']}</div>
                    </div>
                    ";
            }
            
            ?>
        </div>

        <!-- Caixa de descrição extra (opcional, se quiser usar JS para seleção) -->
        <div class="menu-chars-chardesc-box">
            <div class="menu-chars-chardesc">

                <div class='menu-chars-chardescimg' id='chardescimg'></div>
                <div class='menu-chars-chardescname' id='chardescname'>Character Nome</div>
                <div class='menu-chars-chardescinfo' id='chardescinfo'>Descrição</div>

            </div>

            <div>
                <div class="menu-char-startgame" onClick="startGame()">Jogar</div>
            </div>
        </div>

    </div>
</section>

<!-- Scripts JS (opcional, se quiser funcionalidades extras) -->
<script src="js/menu.js" defer></script>
<script src="js/menuCharState.js" defer></script>
<script src="js/menuChar.js" defer></script>
<script src="js/menuCharDesc.js" defer></script>


    <script src="js/menuChar.js"></script>       
    </body>
</html>
