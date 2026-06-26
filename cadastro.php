<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>

<link rel="stylesheet" href="./css/cadastro1.css">

</head>
<body>


    <main>
 
        <form action="./dadosCadastro.php" method="POST">

                <img src="./images/DadoPi.png" width="100px" height="100px" alt="">

                <div>
                    <h1>Cadastro</h1>
                </div>
          
               <div>
                  <label for="nome">Nome:</label><br>
                <input type="text" id="txNome" name="txNome" required><br><br>
               </div>

            <div>
                <label for="email">Email:</label><br>
                <input type="email" id="txEmail" name="txEmail" required><br><br>
            </div>

            <div>
                <label for="senha">Senha:</label><br>
                <input type="password" id="txSenha" name="txSenha" required><br><br>
            </div>

              <div>
               <label for="dataNascimento">Data de Nascimento:</label><br>
                <input type="date" id="txIdade" name="txIdade"><br><br><br>
            </div>
         
            <input class="enviar" type="submit" value="Cadastrar">
            <span>Já tem uma conta?<a href="login.php"> faça seu login</a></span>
        </form>

    </main>    
</body>
</html>