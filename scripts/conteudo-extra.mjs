// Conteúdo que completa as páginas de serviço e de pedra que estavam curtas (abaixo de 800 palavras).
// Cada bloco traz uma informação que a página ainda não tinha: quando escolher, como cuidar depois
// da obra ou uma dúvida que aparece no atendimento. Somado em servicos.mjs e materiais.mjs.
// Só entram campos que a página ainda não tem; o build quebra se algum já existir.

export const SERVICOS_EXTRA = {
  "saia-frontao-rodabanca": {
    quando: {
      h2: "Quando usar cada peça",
      itens: [
        ["Saia na cozinha com armário embutido", "A saia esconde a borda do armário e o vão entre o tampo e a porta. Em cozinha planejada, ela deixa a bancada com cara de peça única."],
        ["Frontão em toda bancada com pia", "Onde tem torneira tem respingo. O frontão segura a água que escorreria entre a pedra e a parede e acabaria estragando o reboco e o armário."],
        ["Rodabanca atrás do fogão e da cuba", "Quando a parede leva gordura e vapor todos os dias, a rodabanca troca o azulejo por uma faixa de pedra que se limpa com um pano."],
      ],
    },
    cuidados: {
      h2: "Como manter as juntas firmes",
      ps: [
        "Saia, frontão e rodabanca são coladas no tampo ou na parede, e o ponto que pede atenção é a junta. Se aparecer uma fresta entre o frontão e a pedra, refaça a vedação com silicone antes que a água entre.",
        "Na limpeza, passe o pano também no canto entre o tampo e o frontão. É ali que a sujeira e a umidade ficam paradas.",
      ],
    },
    faq: [
      ["Dá para colocar frontão numa bancada que já está instalada?", "Dá. Medimos a bancada no lugar, cortamos o frontão da mesma pedra ou de uma pedra parecida e colamos na parede. Se a chapa original não existir mais, mostramos as opções mais próximas antes de cortar."],
      ["A saia pode ser de outra pedra?", "Pode, mas o mais comum é usar a mesma pedra do tampo, para a frente parecer uma peça só. Usar outra pedra é uma escolha de desenho e fica melhor quando o contraste é proposital."],
    ],
  },
  "bancada-porcelanato": {
    quando: {
      h2: "Quando o porcelanato é a melhor escolha",
      itens: [
        ["Visual de mármore sem a mancha do mármore", "O desenho fica na placa e o porcelanato não reage com limão nem vinagre. Para quem gosta do branco com veio e cozinha todo dia, ele resolve."],
        ["Ilha com cascata nas laterais", "As placas são grandes e leves, o que facilita revestir a ilha inteira com o mesmo desenho, do tampo até o chão."],
        ["Bancada que combina com o piso", "Quando o mesmo porcelanato vai no piso ou na parede, a bancada pode sair da mesma linha e o ambiente fica todo no mesmo tom."],
      ],
    },
    faq: [
      ["A borda do porcelanato mostra a cor de dentro?", "Depende da placa. Em algumas linhas o desenho é só na superfície e o miolo tem outra cor. Por isso a borda costuma ser feita em meia-esquadria, que esconde o miolo, ou com a saia montada na mesma placa."],
      ["Bancada de porcelanato pode ter emenda?", "Pode, quando a bancada é maior que a placa. A emenda é colada e alinhada com o desenho, e fica mais discreta quando cai perto da cuba ou do cooktop."],
      ["Porcelanato serve para área externa?", "Serve. Ele não desbota com sol e aguenta chuva. O cuidado é com a base: em área externa a estrutura por baixo precisa ser firme e protegida da umidade."],
    ],
  },
  "bancada-quartzo": {
    quando: {
      h2: "Quando a bancada de quartzo compensa",
      itens: [
        ["Cozinha que pede cor lisa", "Branco puro, cinza uniforme ou bege sem pintas: o quartzo entrega a cor igual em toda a bancada, sem desenhos naturais."],
        ["Bancada longa com emenda", "Como a cor se repete de uma chapa para outra, a emenda entre duas peças aparece menos do que numa pedra natural."],
        ["Casa com criança e muita louça", "Suco, café e molho não mancham. Quem não quer pensar em impermeabilizar costuma escolher quartzo."],
      ],
    },
    faq: [
      ["Dá para fazer cuba esculpida em quartzo?", "Dá, com as peças coladas na mesma placa. O resultado fica com a cor igual ao tampo. O que não recomendamos é cuba esculpida em quartzo para uso com água muito quente direto, como panela despejada."],
      ["Quartzo fica bem em banheiro?", "Fica. Não mancha com maquiagem, pasta de dente ou sabonete e não precisa de impermeabilização, o que facilita o banheiro de uso diário. Só evite deixar chapinha e secador quentes apoiados direto na pedra."],
      ["Qual espessura escolher na bancada de quartzo?", "A de 2 cm é a mais usada. Para deixar a bancada com aparência mais grossa, a borda pode ser engrossada com uma faixa da mesma placa colada por baixo."],
    ],
  },
  cubas: {
    cuidados: {
      h2: "Como cuidar de cada tipo de cuba",
      ps: [
        "Na cuba embutida por baixo, a sujeira tende a parar na junta entre a pedra e a louça. Passe uma escova macia nessa linha uma vez por semana e refaça o silicone se ele escurecer.",
        "A cuba de apoio pede atenção na base: a água que escorre por fora fica parada embaixo dela. Seque em volta depois do uso.",
        "Na cuba esculpida, a própria pedra é o fundo da pia. Enxágue depois de usar sabonete e pasta de dente, e seque o fundo para não marcar.",
      ],
    },
    faq: [
      ["A cuba de apoio deixa a bancada mais alta?", "Deixa, porque a louça fica sobre o tampo. Por isso a bancada costuma ser montada um pouco mais baixa, para a borda da cuba ficar numa altura confortável. Combinamos essa altura na medição."],
      ["Qual cuba combina com bancada de mármore?", "A embutida por baixo e a esculpida deixam o veio do mármore aparecer sem interrupção. A cuba de apoio também funciona e protege a pedra da água que fica parada."],
    ],
  },
  "bancada-marmore": {
    quando: {
      h2: "Quando vale escolher mármore",
      itens: [
        ["Quando o desenho da pedra é o motivo da escolha", "Nenhuma pedra tem o veio do mármore. Se é isso que você quer ver todo dia, ele vale os cuidados."],
        ["Banheiro e lavabo", "Longe do limão e do vinagre, o mármore fica bonito por muitos anos com limpeza neutra."],
        ["Cozinha de quem aceita a marca do uso", "Há quem goste da pátina que o mármore ganha com o tempo, parecida com a das cozinhas antigas. Se for o seu caso, ele também vai bem na cozinha."],
      ],
    },
    faq: [
      ["Qual mármore mancha menos na cozinha?", "Mármores com acabamento levigado ou escovado mostram menos a marca do ácido do que os polidos, porque a superfície já é fosca. Os tons com mais veio também disfarçam melhor as marcas do dia a dia."],
      ["Mármore serve para ilha de cozinha?", "Serve quando a ilha é mais de apoio e de servir do que de preparo. Se for o lugar onde se corta limão e se faz molho todo dia, o quartzito dá o mesmo visual com menos marca."],
    ],
  },
  "escada-granito": {
    cuidados: {
      h2: "Como cuidar da escada de granito",
      ps: [
        "Varra ou aspire antes de passar pano. A areia que vem no sapato é o que mais risca o polimento na borda do degrau.",
        "Lave com água e detergente neutro. Em escada externa, a escova macia tira o limo das juntas sem gastar o acabamento.",
        "Se a escada for polida e ficar escorregadia com o uso, dá para aplicar uma faixa antiderrapante depois, sem trocar o degrau.",
      ],
    },
    faq: [
      ["Dá para trocar só um degrau quebrado?", "Dá. Medimos o degrau, procuramos um granito igual ou o mais próximo e trocamos só a peça. Se for uma lasca pequena, às vezes o reparo resolve sem troca."],
      ["Escada de granito pode ter iluminação?", "Pode. Fazemos o rebaixo ou o sulco para a fita de LED no degrau ou no rodapé, combinado com o eletricista antes do corte."],
    ],
  },
  "escada-marmore": {
    cuidados: {
      h2: "Como cuidar da escada de mármore",
      ps: [
        "Use tapete na base da escada para segurar a areia do sapato. É ela que gasta e risca a borda do degrau.",
        "Limpe com pano úmido e detergente neutro. Nada de produto com ácido, cloro ou vinagre, que tira o brilho do mármore.",
        "Com o tempo, a borda mais pisada perde o brilho. O [polimento](/restauracao/polimento/) feito no lugar devolve o acabamento sem trocar a pedra.",
      ],
    },
    faq: [
      ["Dá para colocar faixa antiderrapante em escada de mármore?", "Dá. A faixa pode ser feita com um sulco na borda do degrau ou com um acabamento mais áspero só nessa parte. Ajuda principalmente em escada que recebe gente descalça ou com meia."],
      ["Mármore claro mostra sujeira na escada?", "Mostra mais que o granito escuro, principalmente na borda do degrau, que é onde todo mundo pisa. Varrer com frequência e limpar com produto neutro evita que a sujeira risque o polimento."],
    ],
  },
  "comercial-construtoras": {
    faq: [
      ["Vocês reservam o mesmo lote de pedra para a obra toda?", "Sim. Separamos as chapas do mesmo lote para as unidades, para a cor não mudar de um apartamento para outro. Isso vai descrito na proposta."],
      ["Como fica a reposição depois da entrega das chaves?", "Guardamos o registro de pedra e medida de cada tipologia. Quando um morador precisa trocar uma peça, buscamos a pedra mais próxima do lote usado na obra."],
    ],
  },
  "bancada-lavanderia": {
    faq: [
      ["Qual a altura certa para a bancada de lavanderia?", "Depende de quem usa e se a bancada fica sobre a máquina. Sobre a máquina, ela precisa de folga para a tampa e para a ventilação. Medimos com a máquina no lugar para acertar essa folga."],
      ["Dá para fazer a bancada com espaço para o cesto de roupa?", "Dá. Deixamos a bancada em balanço sobre o vão, com apoio na parede, e o cesto fica embaixo. O apoio é definido na medição, conforme o tamanho do vão."],
    ],
  },
  instalacao: {
    cuidados: {
      h2: "Depois da instalação",
      ps: [
        "A vedação de silicone precisa de um tempo para secar antes de molhar. Na entrega, a equipe diz quando você pode usar a cuba e a torneira.",
        "Nos primeiros dias, evite apoiar peso na borda da bancada e não bata na peça. Se aparecer qualquer fresta ou desnível, avise que voltamos para ajustar.",
      ],
    },
    faq: [
      ["Quanto tempo dura a instalação?", "Depende do número de peças e do acesso. Uma bancada simples costuma ser instalada no mesmo dia. A data e o período vão combinados antes."],
    ],
  },
  paineis: {
    cuidados: {
      h2: "Como cuidar do painel de pedra",
      ps: [
        "Painel fica na parede e quase não suja. Um pano seco ou levemente úmido resolve a poeira.",
        "Evite fixar quadros ou suportes furando a pedra sem planejamento. Se for instalar a TV no painel, o furo e a fixação entram no projeto, antes do corte.",
      ],
    },
  },
  "bancada-varanda": {
    faq: [
      ["A bancada da varanda precisa de caimento?", "Em varanda descoberta, sim. Um leve caimento para fora evita que a água da chuva fique parada sobre a pedra e escorra para a parede."],
      ["Precisa de proteção extra contra a chuva?", "Em varanda descoberta, a impermeabilização ajuda a pedra a absorver menos água. A vedação entre a bancada e a parede também precisa estar firme para a água não entrar."],
    ],
  },
  peitoris: {
    cuidados: {
      h2: "Como manter o peitoril funcionando",
      ps: [
        "Olhe a pingadeira de tempos em tempos. Se ela entupir com sujeira ou tinta, a água volta a escorrer pela parede.",
        "Refaça a vedação entre o peitoril e a janela se aparecer fresta. É por ali que a água entra na parede e mancha o lado de dentro.",
      ],
    },
  },
  "bancada-churrasqueira": {
    cuidados: {
      h2: "Como cuidar da bancada da churrasqueira",
      ps: [
        "Limpe a gordura no mesmo dia, com água morna e detergente. Gordura parada de um fim de semana para o outro é o que mais escurece a pedra.",
        "Carvão e cinza riscam e mancham. Use uma tábua ou travessa para apoiar o espeto e a grelha, em vez de colocar direto na pedra.",
      ],
    },
  },
  moveis: {
    faq: [
      ["Mesa de pedra pode ir para a área externa?", "Pode, se a pedra for de área externa, como granito. Mármore e travertino mancham com sol e chuva. A base também precisa ser de material que não enferruja."],
    ],
  },
  "comercial-engenheiros": {
    faq: [
      ["Vocês mandam o peso das peças antes da instalação?", "Mandamos. Com a espessura e a metragem definidas, informamos o peso de cada peça para você conferir a laje, o apoio e o içamento."],
    ],
  },
  fachadas: {
    faq: [
      ["Dá para revestir uma fachada que já está pintada?", "Dá, mas a tinta precisa ser removida ou a parede preparada, porque a argamassa não pega bem em cima da pintura. Avaliamos a parede na medição e dizemos o preparo necessário."],
    ],
  },
  "lareiras-churrasqueiras": {
    cuidados: {
      h2: "Como cuidar da pedra perto do fogo",
      ps: [
        "A fuligem escurece a frente da lareira com o uso. Limpe com pano úmido e detergente neutro, com a lareira fria.",
        "Na churrasqueira, tire a gordura do tampo no mesmo dia. Pedras claras escurecem quando a gordura fica parada.",
      ],
    },
  },
  "comercial-arquitetos": {
    faq: [
      ["Vocês fazem amostra da pedra para apresentar ao cliente?", "Fazemos. Cortamos uma amostra da chapa escolhida, com o acabamento do projeto, para você mostrar ao cliente antes da aprovação."],
    ],
  },
  "bancada-lavabo": {
    cuidados: {
      h2: "Como cuidar da bancada do lavabo",
      ps: [
        "Como o lavabo tem pouco uso, a limpeza é simples: pano úmido e detergente neutro.",
        "Perfume, sabonete líquido e produtos de limpeza com ácido podem marcar pedras delicadas. Use uma bandeja para os frascos e não deixe produto parado sobre a pedra.",
      ],
    },
  },
};

export const MATERIAIS_EXTRA = {
  marmoglass: [
    ["Marmoglass serve para bancada de cozinha?", "Serve para cozinha de pouco uso, mas não é a melhor escolha. Ele é mais macio que o granito e o quartzo e risca com mais facilidade. Em banheiro, parede e piso interno, ele funciona melhor."],
    ["Marmoglass amarela com o tempo?", "Pode amarelar se ficar no sol ou perto de fonte de calor. Por isso ele é indicado para área interna e longe do fogão."],
    ["Dá para recuperar o brilho do marmoglass?", "Dá. Riscos leves e perda de brilho saem com polimento, como em outras pedras. Riscos fundos podem precisar de mais de uma etapa."],
    ["Marmoglass mancha?", "Resiste bem a manchas do dia a dia, mas produtos muito fortes e calor podem marcar. Limpeza com pano e detergente neutro mantém o branco."],
  ],
  nanoglass: [
    ["Nanoglass risca?", "Risca menos que o marmoglass, mas faca direto na pedra e areia no pano deixam marca. Use tábua para cortar e pano limpo na limpeza."],
    ["Nanoglass aguenta panela quente?", "Não é recomendado. A placa pode trincar com calor forte e concentrado. Use sempre descanso de panela."],
    ["O branco do nanoglass é igual em todas as placas?", "É bem parecido, por ser industrializado. Mesmo assim, em bancada com emenda, pedimos as placas do mesmo lote para o tom não variar."],
    ["Nanoglass precisa de impermeabilização?", "Não. A placa quase não tem poros e não absorve líquidos."],
  ],
  basaltina: [
    ["Basaltina escorrega na borda da piscina?", "Com acabamento levigado ou apicoado, ela fica áspera e segura para pé molhado. A versão polida não é indicada para área molhada."],
    ["Basaltina esquenta no sol?", "Esquenta menos que pedras escuras, mas por ser cinza aquece mais que a pedra São Tomé. Em borda de piscina com sol forte, vale comparar as duas."],
    ["Precisa impermeabilizar a basaltina?", "Sim, principalmente em piscina e área externa, para sujar e absorver menos."],
  ],
  limestone: [
    ["Limestone pode ir em área externa?", "Depende do tipo. Alguns aguentam bem, outros absorvem água e mancham com chuva. Em área externa, indicamos limestone específico para isso e impermeabilização."],
    ["Limestone serve para bancada de banheiro?", "Serve, com impermeabilização e cuidado com produtos de beleza e limpeza ácidos. Para banheiro de uso diário e muito intenso, há pedras mais resistentes."],
    ["Limestone risca?", "Risca mais que o granito. Em piso, tapete na entrada e feltro nos pés dos móveis ajudam."],
  ],
  ardosia: [
    ["Ardósia descasca?", "Pode soltar lascas finas com o tempo, porque ela é formada em camadas. Isso aparece mais em piso externo com muito tráfego e sem tratamento."],
    ["Ardósia precisa de cera?", "A cera deixa a cor mais escura e brilhante, mas acumula sujeira e pode ficar escorregadia. Hoje é mais comum usar resina ou impermeabilizante próprio para ardósia."],
    ["Ardósia serve para churrasqueira?", "Serve no tampo e no revestimento, por aguentar calor. Limpe a gordura logo para não manchar."],
  ],
  miracema: [
    ["Pedra Miracema escorrega?", "É uma pedra rústica e áspera, por isso segura bem o pé mesmo molhada. É usada em garagem e calçada justamente por isso."],
    ["Pedra Miracema mancha com o tempo?", "Ela pode escurecer com sujeira, limo e água parada. Impermeabilizar e lavar com escova de tempos em tempos mantém a cor."],
    ["Qual o formato mais usado de pedra Miracema?", "Filetes para muro e fachada, e placas maiores para piso de garagem e calçada."],
  ],
  onix: [
    ["Ônix pode ir no piso?", "Não é indicado. A pedra é frágil, risca com facilidade e perde o efeito da luz quando fica coberta de marcas. Ela funciona melhor em parede e peças de pouco contato."],
    ["Ônix precisa de impermeabilização?", "Sim, principalmente em lavabo. A pedra é sensível a água parada e a produtos ácidos."],
  ],
  supernano: [
    ["Supernano serve para área gourmet?", "Em área coberta e longe da churrasqueira, sim. Calor forte e sol direto não são indicados para essa placa."],
    ["Supernano precisa de impermeabilização?", "Não. A placa não absorve líquidos."],
  ],
  "superficie-ultracompacta": [
    ["Dá para fazer cuba esculpida em ultracompacta?", "Dá. A cuba é montada com peças da mesma placa, coladas em meia-esquadria, e fica com o mesmo desenho do tampo. Como a placa é dura, o corte pede ferramenta própria e mais tempo de fábrica."],
  ],
  "sao-tome": [
    ["Pedra São Tomé precisa de rejunte?", "Precisa. Ela é assentada com junta, e o rejunte certo para área externa evita que a água entre e solte as peças."],
  ],
  porcelanato: [
    ["Porcelanato pode ir na área externa?", "Pode, se a linha for indicada para isso, com acabamento que não escorrega quando molhado. A placa não desbota com sol."],
  ],
  travertino: [
    ["Travertino serve para piso de área externa?", "Serve, na versão bruta ou levigada, com os poros abertos, que deixam a pedra menos escorregadia. Precisa de impermeabilização para sujar menos."],
  ],
};
