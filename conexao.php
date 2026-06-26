<?php
    $servidor = "localhost";
    $banco = "bdTabuleiroEja";
    $usuario = "root";
    $pas = "";

    $conn = new PDO("mysql:host=$servidor;dbname=$banco", $usuario, $pas);
?>