<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>

    <link rel="stylesheet" href="./css/login1.css">

</head>

<body>


    <main>

        <form action="./dadosLogin.php" method="POST">

            <img src="./images/DadoPi.png" width="100px" height="100px" alt="">

            <div>
                <h1>Login</h1>
            </div>

            <?php
            session_start();
            if (isset($_SESSION['erro_login'])) {
                echo "<p style='color:red;'>" . $_SESSION['erro_login'] . "</p>";
                unset($_SESSION['erro_login']);
            }
            ?>

            <div>
                <label for="nome">Nome:</label><br><br>
                <input type="text" id="txLogin" name="txLogin" required><br><br>
            </div>

            <div>
                <label for="senha">Senha:</label><br><br>
                <input type="password" id="txPass" name="txPass" required><br><br>
            </div>

            <input class="enviar" type="submit" value="Login">
            <span>Ainda não tem uma conta?<a href="cadastro.php"> faça seu cadastro</a></span>
        </form>

    </main>
</body>

</html>