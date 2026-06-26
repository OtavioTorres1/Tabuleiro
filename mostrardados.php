<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <?php
        include('conexao.php');

 $stmt = $conn->prepare("select * from tbUsuario");	
        $stmt ->execute();
        
        while($row = $stmt ->fetch(PDO::FETCH_BOTH)){  
    ?>    

            <tr>
                <th scope="row"> <?php echo $row[0] ?> </th>
                <td> <?php echo $row[1] ?> </td>
                <td> <?php echo $row[2] ?> </td>
                <td> <?php echo $row[3] ?> </td>
                <td> <?php echo $row[4] ?> </td>
            </tr>  

                   
              
        <?php }	?>  
    
</body>
</html>