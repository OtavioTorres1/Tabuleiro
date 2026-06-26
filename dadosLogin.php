<?php
session_start();
include("conexao.php");

$usuario = $_POST['txLogin'];
$senha = $_POST['txPass'];

// Busca usuário pelo nome e senha
$stmt = $conn->prepare("SELECT * FROM tbUsuario WHERE nomeUsuario = :usuario AND senhaUsuario = :senha");
$stmt->bindParam(':usuario', $usuario);
$stmt->bindParam(':senha', $senha);
$stmt->execute();

$row = $stmt->fetch(PDO::FETCH_ASSOC);

if ($row) {
    // Login válido
    $_SESSION['usuario'] = $row['nomeUsuario'];
    header("Location: menu.php");
    exit();
} else {
    $_SESSION['erro_login'] = "Usuário ou senha inválidos!";
    header("Location: login.php");
    exit();
}
?>



