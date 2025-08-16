const painel = document.querySelector(".painel-central");
const blocoPerguntas = document.querySelector(".bloco-perguntas");
const blocoOpcoes = document.querySelector(".bloco-opcoes");
const blocoResultado = document.querySelector(".bloco-resultado");
const textoFinal = document.querySelector(".texto-final");

const cenarios = [
    {
        pergunta: "Logo após sair da escola, você encontra uma nova IA superavançada, capaz de responder dúvidas e gerar imagens e áudios realistas de qualquer situação. Qual é sua reação inicial diante dessa incrível descoberta?",
        opcoes: [
            { texto: "Isso é assustador!", resposta: "Sentiu um frio na barriga e um pouco de receio, imaginando o que essa tecnologia pode realizar no futuro. Ao mesmo tempo, percebeu a importância de se informar melhor sobre suas possibilidades. " },
            { texto: "Que incrível!", resposta: "Ficou animado e curioso, pensando imediatamente em como explorar a IA para auxiliar nos estudos, projetos e atividades criativas do dia a dia. " }
        ]
    },
    {
        pergunta: "Sua professora de tecnologia propõe um trabalho aprofundado sobre IA, pedindo que você explore como ela impacta nossas vidas e o futuro profissional. Como você decide agir?",
        opcoes: [
            { texto: "Uso a IA para pesquisar e organizar ideias.", resposta: "Explorou recursos da IA para encontrar informações confiáveis, apresentando o trabalho de forma clara e didática, facilitando a compreensão de todos na turma. " },
            { texto: "Faço pesquisa própria e com colegas.", resposta: "Aprofundou-se nos próprios conhecimentos, conversou com colegas e utilizou referências da internet, valorizando seu aprendizado e pensamento crítico. " }
        ]
    },
    {
        pergunta: "Durante um debate sobre a IA e seu impacto no mercado de trabalho, surgem diferentes opiniões. Qual é sua posição nesse debate?",
        opcoes: [
            { texto: "Vejo oportunidades para novas carreiras e aprendizado.", resposta: "Defendeu que a IA pode criar oportunidades inovadoras, melhorar habilidades humanas e abrir caminhos para profissões ainda inexistentes, estimulando criatividade e empreendedorismo. " },
            { texto: "Me preocupo com desemprego e impactos sociais.", resposta: "Expressou preocupação com aqueles que podem ser substituídos por máquinas, destacando a importância de utilizar a IA de forma ética e responsável para proteger trabalhadores e comunidades. " }
        ]
    },
    {
        pergunta: "Agora, você precisa criar uma imagem que represente suas ideias sobre a IA. Como você procede?",
        opcoes: [
            { texto: "Desenho usando programas tradicionais.", resposta: "Optou por criar manualmente, usando programas de desenho digital, e decidiu compartilhar dicas com colegas iniciantes, tornando o processo mais colaborativo. " },
            { texto: "Uso um gerador de imagens por IA.", resposta: "Aproveitou a tecnologia para acelerar a criação, combinando comandos de forma criativa e mostrando aos outros como usar a IA de maneira ética e produtiva. " }
        ]
    },
    {
        pergunta: "Em um trabalho de grupo, alguém utiliza a IA para gerar todo o conteúdo automaticamente. Qual é sua atitude?",
        opcoes: [
            { texto: "Aceito que a IA faça o trabalho inteiro.", resposta: "Passou a depender quase totalmente da IA para executar tarefas, percebendo que essa prática pode reduzir o aprendizado pessoal. " },
            { texto: "Reviso e adiciono minhas próprias ideias.", resposta: "Decidiu revisar todo o material gerado pela IA, complementando com seus próprios conhecimentos e garantindo que o trabalho refletisse sua perspectiva pessoal e ética. " }
        ]
    },
];

let indice = 0;
let perguntaAtual;
let narrativaFinal = "";

function exibePergunta() {
    if(indice >= cenarios.length) {
        exibeResultado();
        return;
    }
    perguntaAtual = cenarios[indice];
    blocoPerguntas.textContent = perguntaAtual.pergunta;
    blocoOpcoes.textContent = "";
    exibeOpcoes();
}

function exibeOpcoes() {
    for(const opcao of perguntaAtual.opcoes) {
        const btn = document.createElement("button");
        btn.textContent = opcao.texto;
        btn.addEventListener("click", () => opcaoSelecionada(opcao));
        blocoOpcoes.appendChild(btn);
    }
}

function opcaoSelecionada(opcaoEscolhida) {
    narrativaFinal += opcaoEscolhida.resposta;
    indice++;
    exibePergunta();
}

function exibeResultado() {
    blocoPerguntas.textContent = "Visão do Futuro:";
    textoFinal.textContent = narrativaFinal;
    blocoOpcoes.textContent = "";
}

exibePergunta();
