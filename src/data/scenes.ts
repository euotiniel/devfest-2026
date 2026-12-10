// Metadados das cenas, na ordem de apresentação.
export const scenes = [
    {
        "ch": 1,
        "title": "Blockchain: A Engenharia da Confiança Digital",
        "time": "0:00–0:25",
        "cue": "Cumprimenta a audiência. Não expliques ainda a tecnologia: introduz as três afirmações na próxima cena."
    },
    {
        "ch": 1,
        "title": "Três afirmações",
        "time": "0:25–1:30",
        "cue": "Revela as afirmações uma a uma. Faz uma pausa antes da pergunta final. Não resolvas já as contradições."
    },
    {
        "ch": 1,
        "title": "Quem vos fala",
        "time": "1:30–2:00",
        "cue": "Apresenta-te brevemente; podes fazer a piada Harvard/UCAN apenas oralmente. Passa logo para a definição."
    },
    {
        "ch": 2,
        "title": "Afinal, o que é blockchain?",
        "time": "2:00–3:20",
        "cue": "Acrescenta blocos ao histórico. Explica block + chain e a referência ao anterior. Bitcoin foi apresentado em 2008; os fundamentos são anteriores."
    },
    {
        "ch": 3,
        "title": "A anatomia de um bloco",
        "time": "3:20–4:40",
        "cue": "Clica em cada uma das três áreas. Explica o bloco génesis: não tem antecessor; o valor especial depende do protocolo. O hash é calculado sobre os campos do nosso modelo."
    },
    {
        "ch": 4,
        "title": "SHA-256: uma pequena experiência",
        "time": "4:40–6:00",
        "cue": "Primeiro mostra a frase original. Depois clica em alterar um carácter ou escreve outro texto. Destaca os 256 bits e os 64 caracteres hexadecimais."
    },
    {
        "ch": 4,
        "title": "Adulterar e reconstruir o histórico",
        "time": "6:00–7:20",
        "cue": "Altera o segundo bloco. Mostra o hash novo e a referência antiga no terceiro. Depois recalcula os seguintes: a cadeia volta a ser internamente consistente. Não é prova de imutabilidade."
    },
    {
        "ch": 4,
        "title": "Assinaturas digitais",
        "time": "7:20–8:35",
        "cue": "Assina a operação e verifica-a. Depois altera o texto e verifica novamente. A chave privada assina; a pública verifica. A assinatura valida a autorização pela chave, não a verdade factual."
    },
    {
        "ch": 5,
        "title": "Centralizada ou descentralizada?",
        "time": "8:35–10:15",
        "cue": "Compara a distribuição de autoridade, não a estrutura dos blocos. Desactiva um servidor/nó para ilustrar a diferença de topologia; explica trustless e verificação independente. A disponibilidade aqui é um modelo didáctico."
    },
    {
        "ch": 6,
        "title": "O problema dos generais bizantinos",
        "time": "10:15–12:00",
        "cue": "Apresenta a analogia de Lamport, Shostak e Pease (1982). Envia uma mensagem uniforme; depois activa o general traidor. A visualização não implementa um algoritmo de consenso bizantino."
    },
    {
        "ch": 7,
        "title": "Consenso: regras para o acordo",
        "time": "12:00–13:20",
        "cue": "Distingue acesso à rede de distribuição da autoridade. Usa os exemplos do roteiro: Bitcoin/Ethereum, Kinexys e consórcios. São categorias ilustrativas; não equivalem a um eixo de descentralização."
    },
    {
        "ch": 7,
        "title": "Proof of Work — minerar um bloco",
        "time": "13:20–15:10",
        "cue": "Define o objectivo de três zeros. Inicia a mineração real; mostra as tentativas. Verificar exige um cálculo. O alvo por zeros é uma simplificação da condição numérica do Bitcoin."
    },
    {
        "ch": 7,
        "title": "Proof of Work vs Proof of Stake",
        "time": "15:10–16:25",
        "cue": "Compara o recurso comprometido. No Bitcoin, trabalho computacional acumulado; na Ethereum, stake e regras do protocolo. Os gráficos são exemplos conceptuais, não implementações completas."
    },
    {
        "ch": 8,
        "title": "O ataque dos 51%",
        "time": "16:25–18:45",
        "cue": "Começa com 35% de poder, executa a corrida; depois experimenta 60%. A simulação aleatória ilustra tendência, não garante reorganização numa execução. 51% é poder computacional, não número de nós. Não permite falsificar assinaturas."
    },
    {
        "ch": 9,
        "title": "A economia da honestidade",
        "time": "18:45–20:25",
        "cue": "Mostra que computadores pertencem a pessoas com interesses. Escolhe um bloco válido ou inválido. Os valores são unidades fictícias para explicar o incentivo, não recompensas reais."
    },
    {
        "ch": 10,
        "title": "O diploma que nunca existiu",
        "time": "20:25–22:40",
        "cue": "Revela as validações e só depois o facto: nunca frequentaste a universidade fictícia. Trata-se de cenário simulado; não é documento oficial nem verificação criptográfica real nesta cena."
    },
    {
        "ch": 10,
        "title": "Quando faz sentido usar blockchain?",
        "time": "22:40–24:00",
        "cue": "Discute a necessidade de histórico partilhado, verificação independente e redução de intermediários. Se uma base de dados convencional satisfaz o problema, não acrescentar complexidade sem necessidade."
    },
    {
        "ch": 10,
        "title": "A engenharia da confiança",
        "time": "24:00–25:00",
        "cue": "Olha directamente para a audiência. Revela as três frases finais, com uma pausa entre cada uma. Agradece."
    }
];

