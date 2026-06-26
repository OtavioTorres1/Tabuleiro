<?php 

$characters = [
    [
        "name" => "MÃE SOLTEIRA",
        "img" => "images/mãesolteira.png",
        "desc" => "Ela é uma mãe solteira que carrega sozinha o peso de criar os filhos. Entre o trabalho, as contas e o cansaço, muitas vezes se sente sobrecarregada e invisível. Ainda assim, luta em silêncio e não desiste. Cada dia é uma batalha — e uma prova da sua força.
",
       
    ],
    [
        "name" => "HOMEM TRANS",
        "img" => "images/Trans.png",
        "desc" => "Ele é um homem trans que enfrenta desafios diários apenas por existir. Desde cedo, conheceu a rejeição — da família, da escola, da sociedade. Conseguir um emprego digno é difícil; muitas portas se fecham antes de ouvirem sua voz. Na rua, o medo é constante — julgamentos, ofensas e até agressões fazem parte da sua rotina.",
       
    ],
    [
        "name" => "HOMEM OBESO",
        "img" => "images/Gordo.png",
        "desc" => "Ele é um homem que vive os desafios da obesidade todos os dias. Enfrenta cansaço, olhares de julgamento e o peso de se sentir invisível. Muitas vezes se isola para evitar o preconceito. Ainda assim, segue em frente, buscando respeito, saúde e o direito de ser visto além do corpo.",       
    ],
    [
        "name" => "IDOSO",
        "img" => "images/Idoso.jpg",
        "desc" => "Ele é um idoso que lida todos os dias com as limitações que a idade traz. Movimentos simples exigem mais esforço, e a saúde frágil gera preocupações constantes. Muitas vezes, sente-se invisível em uma sociedade que valoriza a juventude. Mesmo assim, mantém a força e a esperança de viver com dignidade, aproveitando cada momento.",       
    ],
    [
        "name" => "MULHER NEGRA",
        "img" => "images/mulher.png",
        "desc" => "Ela é uma mulher negra que enfrenta, todos os dias, o peso do racismo e do machismo. No trabalho, precisa provar seu valor; nas ruas, encara olhares que a lembram da injustiça. Carrega a luta por igualdade — por ela e por sua comunidade. Ainda assim, segue firme, orgulhosa da sua história e determinada a conquistar respeito.
",       
    ],
    [
        "name" => "MULHER ESTRANGEIRA",
        "img" => "images/estrangeira.png",
        "desc" => "Ela é uma mulher estrangeira tentando construir uma vida longe de casa. Enfrenta a saudade, o idioma e a adaptação a uma nova cultura. No trabalho, lida com o preconceito e a constante necessidade de se provar. Mesmo assim, segue firme, em busca de respeito, espaço e um recomeço digno.",       
    ]
];

echo "<script>const characters = " . json_encode($characters) . ";</script>";
?>