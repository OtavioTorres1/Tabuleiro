<?php
include('conexao.php');

$nome = $_POST['txNome'];
$email= $_POST['txEmail'];
$senha = $_POST['txSenha'];
$idade = $_POST['txIdade'];

try {
    $stmt = $conn->prepare("INSERT INTO tbUsuario (nomeUsuario, emailUsuario, senhaUsuario, datanascUsuario) VALUES (:nome, :email, :senha, :idade)");
    $stmt->execute([
        ':nome' => $nome,
        ':email' => $email,
        ':senha' => $senha,
        ':idade' => $idade
    ]);

    header("Location: login.php");
    exit();

} catch(PDOException $e) {
    echo "Erro ao cadastrar: " . $e->getMessage();
}
?>