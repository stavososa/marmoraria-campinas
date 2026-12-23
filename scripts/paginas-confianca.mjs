// Páginas de confiança e conversão: respondem as objeções do ICP (preço, comparação, pagamento, garantia,
// chapa, obras, prazo, casa invadida, cuidados). Mesmas regras de paginas.mjs: sem travessão,
// sem número sem fonte (prazo e garantia vão no contrato), resposta logo no início de cada seção.

const pagina = (p) => ({ formOpcao: null, ...p });

export const CONFIANCA = [
  pagina({
    url: "/projetos/",
    nome: "Projetos e obras",
    title: "Projetos e Obras em Pedra em Campinas | Marmoraria Campinas",
    meta: "Veja como a Marmoraria Campinas apresenta obras por tipo de projeto e peça referências de trabalhos no seu bairro ou condomínio antes de fechar.",
    h1: "Obras e referências",
    eyebrow: "Projetos",
    lead: "Desconfiar de marmoraria sem endereço e sem obra real é razoável. Aqui você vê os tipos de obra que fazemos e pede referências do seu bairro ou condomínio.",
    img: "ilha-cozinha-branca-cascata",
    imgAlt: "Ilha de cozinha branca com cascata em pedra",
    blocos: [
      {
        tipo: "texto",
        h2: "Peça uma obra parecida com a sua",
        ps: [
          "Mostramos fotos de obras feitas por tipo de projeto e, se você pedir, indicamos clientes no seu bairro ou condomínio que aceitam falar sobre o serviço.",
          "Também recebemos visita na fábrica com hora marcada, para você ver chapas, peças em andamento e como trabalhamos.",
        ],
      },
      {
        tipo: "links",
        h2: "Obras por tipo de projeto",
        itens: [
          ["Bancadas de cozinha", "/bancadas/cozinha/", "Granito, quartzito, mármore e quartzo."],
          ["Banheiros e lavabos", "/banheiro/", "Bancadas e cubas esculpidas."],
          ["Escadas", "/escadas/", "Degraus e revestimentos."],
          ["Áreas gourmet e churrasqueiras", "/bancadas/gourmet/", "Bancadas e revestimentos externos."],
          ["Comercial", "/comercial/", "Obras para empresas e parceiros."],
        ],
      },
      {
        tipo: "cards",
        h2: "O que você pode conferir",
        itens: [
          ["Endereço e fábrica", "Av. Francisco Glicério, 1757, no Centro de Campinas, com visita agendada."],
          ["CNPJ e nota fiscal", "Todo serviço sai com contrato e nota."],
          ["Referências no seu bairro", "Pedimos autorização de clientes antes de indicar."],
        ],
      },
    ],
  }),

  pagina({
    url: "/cuidados/",
    nome: "Cuidados com a pedra",
    title: "Como Cuidar da Pedra no Dia a Dia | Limpeza e Manutenção",
    meta: "Guia simples de uso e manutenção de granito, quartzito, mármore e quartzo: limpeza do dia a dia, o que evitar, selante e quando chamar a marmoraria.",
    h1: "Como cuidar da sua pedra sem viver com medo dela",
    eyebrow: "Guia de uso",
    lead: "Panela quente, limão e vinho assustam, mas a maior parte da pedra aguenta o dia a dia com poucos cuidados simples.",
    img: "amostras-granito-quartzito-marmore-quartzo",
    imgAlt: "Amostras de granito, quartzito, mármore e quartzo",
    blocos: [
      {
        tipo: "texto",
        h2: "Cada pedra tem um jeito de cuidar",
        ps: [
          "Granito e quartzo aguentam a rotina da cozinha. Mármore marca com ácido e pede mais atenção. Quartzito varia de uma chapa para outra e se beneficia de selante.",
          "No dia a dia, vale pano macio, água e detergente neutro. Produtos fortes e esponja abrasiva estragam o brilho.",
        ],
      },
      {
        tipo: "cards",
        h2: "Por tipo de pedra",
        itens: [
          ["Granito", "Aguenta calor e faca. Selante ajuda nos mais claros."],
          ["Quartzito", "Resistente, mas pode absorver óleo sem selante."],
          ["Mármore", "Evite limão, vinagre e vinho parados sobre a pedra."],
          ["Quartzo", "Não precisa de selante, mas não gosta de calor direto da panela."],
        ],
      },
      {
        tipo: "lista",
        eyebrow: "Regras simples",
        h2: "O que fazer e o que evitar",
        itens: [
          ["Limpe líquido derramado", "Principalmente óleo, vinho e ácidos."],
          ["Use apoio para panela quente", "Mesmo em pedras que aguentam calor."],
          ["Evite cloro e removedor forte", "Dão manchas e tiram o brilho."],
          ["Corte em tábua", "Faca direta risca e desgasta a superfície."],
        ],
      },
      {
        tipo: "links",
        h2: "Quando precisar de ajuda",
        itens: [
          ["Impermeabilização", "/restauracao/impermeabilizacao/", "Selante para proteger a pedra."],
          ["Remoção de manchas", "/restauracao/manchas/", "Quando a mancha já entrou."],
          ["Polimento", "/restauracao/polimento/", "Recuperar o brilho."],
        ],
      },
      {
        tipo: "texto",
        h2: "O que fazer quando cai alguma coisa na pedra",
        ps: [
          "Seque primeiro, limpe depois. Passar pano molhado em cima de vinho ou óleo espalha o líquido. O certo é absorver com papel, sem esfregar, e só então limpar com água e detergente neutro.",
          "Em mármore e travertino, limão e vinagre deixam uma marca fosca em poucos minutos. Essa marca não é sujeira, é a pedra que reagiu com o ácido, e por isso não sai com limpeza. Ela some com polimento.",
          "Mancha de gordura em granito claro ou quartzito costuma clarear com o tempo, quando a pedra está impermeabilizada. Se continuar escura depois de alguns dias, é sinal de que o óleo entrou e vale chamar para avaliar.",
        ],
      },
      {
        tipo: "faq",
        h2: "Dúvidas de limpeza",
        itens: [
          ["Posso usar álcool na pedra?", "Álcool comum, de vez em quando, não estraga granito nem quartzo. No mármore, prefira só água e detergente neutro, para não tirar o brilho com o tempo."],
          ["Vinagre serve para limpar granito?", "Não é uma boa ideia. Em uso frequente, o ácido deixa o polimento fosco, e no mármore marca na hora. Detergente neutro resolve a sujeira do dia a dia."],
          ["De quanto em quanto tempo impermeabilizar?", "Depende da pedra e do uso. Um teste simples ajuda: pingue água na bancada. Se a pedra escurecer em poucos minutos, está na hora de refazer."],
          ["Esponja de aço risca a pedra?", "Risca e tira o brilho, mesmo do granito. Use esponja macia, do lado que não é áspero."],
        ],
      },
    ],
  }),

  pagina({
    url: "/duvidas/",
    nome: "Dúvidas",
    title: "Dúvidas Sobre Pedra, Orçamento e Instalação | Marmoraria",
    meta: "Respostas diretas sobre preço, sinal, prazo, escolha da chapa, medição, instalação e cuidados com granito, quartzito, mármore e quartzo.",
    h1: "Dúvidas de quem vai colocar pedra em casa",
    eyebrow: "Perguntas frequentes",
    lead: "Juntamos aqui o que mais perguntam antes de fechar: quanto custa, como se paga, quem mede e qual pedra aguenta a rotina.",
    img: "fabrica-corte-de-pedra-campinas",
    imgAlt: "Serra ponte cortando chapa de pedra na fábrica em Campinas",
    blocos: [
      {
        tipo: "faq",
        h2: "Preço, pagamento e prazo",
        itens: [
          ["O que faz uma bancada ficar mais cara ou mais barata?", "A pedra escolhida é o que mais pesa. Depois vêm a espessura, o tamanho das peças e cada recorte de cuba, cooktop e torneira. Bordas trabalhadas e saia também somam. Na proposta, cada um desses itens tem uma linha própria, assim como frete e instalação."],
          ["Quando eu pago o sinal?", "Só quando você já pode conferir alguma coisa: a medição feita ou a chapa separada com o seu nome. O combinado fica no contrato, e a nota fiscal sai em seu nome."],
          ["Em quanto tempo a pedra fica pronta?", "A data só sai depois da medição, porque o tempo de corte muda com a pedra e com o número de peças. Com a medida em mãos, as datas de entrega e de instalação entram no contrato."],
        ],
      },
      {
        tipo: "links",
        h2: "Quer a resposta completa?",
        itens: [
          ["Como é o orçamento", "/pedir-orcamento/", "O que entra em cada linha da proposta."],
          ["Cuidados com a pedra", "/cuidados/", "Limpeza, selante e o que evitar."],
          ["Tipos de pedra", "/pedras/", "Granito, quartzito, mármore, quartzo e outras."],
          ["Onde atendemos", "/onde-atendemos/", "Cidades e bairros da região de Campinas."],
        ],
      },
      {
        tipo: "faq",
        h2: "Chapa, medição e instalação",
        itens: [
          ["Posso ver a chapa antes do corte?", "Pode, e vale a pena. Duas chapas do mesmo granito ou quartzito podem ter cor e veio diferentes. Na fábrica você vê a chapa inteira e aponta a parte que quer na bancada. Quem não pode vir recebe fotos e vídeo da chapa separada."],
          ["Por que a medição só acontece com os armários prontos?", "A pedra é cortada para encaixar no móvel e na parede do jeito que estão. Se o armário ainda vai mudar, a medida perde a validade. Nossa equipe mede no local e, se a peça não encaixar por erro dessa medida, refaz sem custo, como prevê o contrato."],
          ["O que está incluído na instalação?", "A peça sai da fábrica com a nossa equipe, que faz o transporte, coloca no lugar e faz a vedação. A retirada da bancada antiga entra quando é combinada no orçamento."],
          ["Como funciona a obra dentro de condomínio?", "Antes do dia, mandamos os dados da equipe para o cadastro na portaria. Na obra, seguimos o horário permitido pelo prédio e cobrimos o piso e a marcenaria por onde a pedra passa."],
          ["Qual pedra aguenta melhor a cozinha de quem cozinha todo dia?", "Quartzo e granito escuro são os mais tranquilos: café, óleo e molho quase não deixam marca. O mármore fica marcado por limão e vinagre, por isso costuma ir para banheiro, lavabo e parede."],
        ],
      },
      {
        tipo: "cards",
        h2: "Três coisas que ninguém lembra de perguntar",
        itens: [
          ["A cuba já está comprada?", "O recorte da pedra é feito para o modelo exato. Sem a cuba em mãos na medição, o corte pode atrasar."],
          ["A parede está no esquadro?", "Parede torta aparece na medição e muda o corte da peça. É por isso que o valor final só fecha depois dela."],
          ["A pedra passa pelo elevador?", "Bancada grande às vezes sobe pela escada ou precisa de emenda. Isso se resolve na medição, não no dia da entrega."],
        ],
      },
      {
        tipo: "faq",
        h2: "Troca, reforma e casos especiais",
        itens: [
          ["Dá para trocar só a bancada sem mexer no armário?", "Na maioria das vezes, dá. Retiramos a pedra antiga com cuidado e a nova é cortada para o armário que já existe. Se o móvel estiver fraco ou desnivelado, avisamos na medição, antes de fechar."],
          ["Vocês fazem só um pedaço que quebrou?", "Fazemos. Para a peça nova combinar com a antiga, procuramos uma chapa do mesmo material e de tom parecido. Em pedra natural, a cor nunca sai idêntica, e mostramos a chapa antes de cortar."],
          ["Posso aproveitar a pedra que sobrou da obra?", "Pode, se o tamanho der para a peça e a pedra estiver inteira. Avaliamos a sobra na fábrica e dizemos o que dá para tirar dela, como soleira, nicho ou tampo de mesa."],
          ["A bancada antiga vai embora com vocês?", "Vai, quando a retirada está no orçamento. A pedra é levada para descarte no mesmo dia da instalação da nova."],
          ["Vocês trabalham com pedra que eu comprei em outro lugar?", "Trabalhamos, depois de avaliar a chapa. Se ela tiver trinca ou defeito, avisamos antes do corte, porque a responsabilidade pelo material fica com quem comprou."],
        ],
      },
    ],
  }),
];
