// Páginas de cada pedra (/materiais/<slug>/). Gerado por scripts/gerar-paginas.mjs.
// As fotos são texturas com licença livre; o crédito de cada uma aparece na legenda da página.
// "servicos" usa os slugs de scripts/servicos.mjs; "relacionados" usa os slugs desta lista.

const CC_BY = ["CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"];
const CC_BY_SA = ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"];
const CC0 = ["CC0", "https://creativecommons.org/publicdomain/zero/1.0/"];
const credito = (autor, [licenca, licencaUrl], fonte) => ({ autor, licenca, licencaUrl, fonte });

import { MATERIAIS_EXTRA } from "./conteudo-extra.mjs";

export const MATERIAIS = [
  {
    slug: "granito",
    nome: "Granito",
    resumo: "Aguenta calor e risco e tem o melhor custo. O mais usado em cozinha, área gourmet e escada.",
    title: "Granito em Campinas: cores, preço e onde usar",
    meta: "Granito para bancada, escada e área gourmet em Campinas: como ele se comporta com calor, mancha e risco, cores mais pedidas e o que muda no preço.",
    h1: "Granito em Campinas",
    lead: "A pedra mais pedida para cozinha, área gourmet e escada. Aguenta panela quente, faca e uso pesado sem pedir muito cuidado.",
    imgAlt: "Granito claro polido com grãos pretos, cinza e bege",
    credito: null,
    legenda: "Granito claro de perto: os grãos de quartzo, feldspato e mica aparecem como pintas.",
    oQueE: [
      "Granito é uma rocha natural formada pelo resfriamento lento do magma, composta principalmente de quartzo, feldspato e mica. Por isso tem aquele visual granulado, de pintas, e é uma das pedras mais duras usadas em casa.",
      "Na prática, é a escolha segura. Aguenta panela saindo do fogo, corte de faca e produto de limpeza comum. Também é a pedra com mais opções de cor e preço no estoque das marmorarias de Campinas.",
      "As cores escuras, como Preto São Gabriel e Preto Absoluto, quase não absorvem líquido. As claras, como Branco Itaúnas e Branco Siena, são mais porosas e precisam de impermeabilização para não manchar com óleo e café.",
    ],
    ficha: [
      ["Origem", "Rocha ígnea. O Brasil é um dos maiores produtores do mundo, com pedreiras no Espírito Santo, em Minas Gerais e na Bahia."],
      ["Calor", "Aguenta panela quente direto, sem marcar."],
      ["Manchas", "Escuros quase não mancham. Claros pedem impermeabilizante a cada um ou dois anos."],
      ["Riscos", "Muito resistente. Faca e louça não riscam no uso normal."],
      ["Acabamentos", "Polido, levigado (fosco), flameado e escovado. Flameado é o indicado para piso externo."],
      ["Espessura", "2 cm é o padrão. Frentes de 4 cm ou mais são feitas com faixa colada (saia)."],
      ["Preço", "A faixa mais ampla de todas: dos nacionais comuns aos exóticos, que custam como quartzito."],
    ],
    usos: {
      bom: [
        ["Bancada de cozinha", "O uso mais comum. Aguenta calor, faca e limpeza diária."],
        ["Área gourmet e churrasqueira", "Tampo perto da grelha e da pia externa, onde a pedra pega calor e sol."],
        ["Escadas e soleiras", "Degraus com acabamento levigado ou flameado para não escorregar."],
        ["Piso externo", "Granito flameado fica áspero e seguro em calçada, garagem e entorno de piscina."],
      ],
      evitar: [
        ["Peças que pedem veio contínuo", "Se a ideia é um mármore com desenho marcante, o granito não entrega esse visual. Veja quartzito."],
      ],
    },
    escolher: {
      h2: "Como escolher a chapa de granito",
      ps: [
        "Peça para ver a chapa inteira, não só a amostra. Granito tem variação de cor de uma chapa para outra, mesmo sendo do mesmo nome.",
        "Granitos claros variam mais e absorvem mais. Se a bancada vai receber óleo e café todo dia, um tom médio ou escuro dá menos trabalho.",
        "Para quem quer menos pintas aparentes, os pretos e os verdes escuros (como Verde Ubatuba) dão um visual mais liso.",
      ],
    },
    cuidados: [
      "Limpe com água e detergente neutro. Evite produtos com cloro, ácido ou abrasivos, que tiram o brilho com o tempo.",
      "Em granito claro, seque logo o que derramar e refaça o impermeabilizante quando a água parar de formar gotas na superfície.",
    ],
    comparar: {
      h2: "Granito ou quartzito?",
      ps: [
        "Os dois aguentam calor e risco. A diferença está no visual e no preço. O granito é granulado e tem mais opções baratas. O quartzito tem veios parecidos com mármore e custa mais.",
        "Se o orçamento é o que decide, granito. Se a bancada é a peça principal do ambiente, vale comparar com quartzito.",
      ],
    },
    faq: [
      ["Granito mancha?", "Os escuros praticamente não mancham. Os claros podem marcar com óleo, vinho e café se ficarem sem impermeabilização. Com o selador em dia e limpeza rápida, o problema some."],
      ["Posso apoiar panela quente no granito?", "Pode. O granito aguenta a temperatura de panelas e assadeiras sem trincar nem marcar."],
      ["Qual o granito mais barato?", "Os nacionais de grande produção, como Cinza Corumbá, Branco Siena e Verde Ubatuba, costumam ter o menor preço por metro. O valor final depende também das bordas, recortes e instalação."],
      ["Granito preto esquenta no sol?", "Sim. Em área externa sem cobertura, pedras escuras ficam quentes ao toque. Para borda de piscina, prefira pedras claras."],
    ],
    relacionados: ["quartzito", "quartzo", "superficie-ultracompacta"],
    servicos: ["bancadas-cozinha", "cozinha-gourmet", "escadas"],
  },
  {
    slug: "quartzito",
    nome: "Quartzito",
    resumo: "Pedra natural com visual de mármore e dureza de granito. Boa para ilhas e bancadas de destaque.",
    title: "Quartzito em Campinas: o que é, preço e cuidados",
    meta: "Quartzito para bancada e ilha em Campinas: pedra natural com veios de mármore e dureza de granito. Tipos mais pedidos, cuidados e o que pesa no preço.",
    h1: "Quartzito em Campinas",
    lead: "Veios de mármore com a resistência de granito. É a pedra natural mais procurada para ilhas e bancadas que são o centro do ambiente.",
    imgAlt: "Quartzito polido com veios ondulados em tons de mel, bege e marrom",
    credito: null,
    legenda: "Quartzito com veios fortes e ondulados, típico das chapas de destaque para ilhas.",
    oQueE: [
      "Quartzito é uma rocha natural metamórfica, formada quando o arenito é submetido a muito calor e pressão. Os grãos de quartzo se fundem e a pedra fica mais dura que o granito, com veios que lembram mármore.",
      "É a resposta para quem quer o visual do mármore na cozinha sem a fragilidade dele. Aguenta calor e risco e, nos tipos mais fechados, absorve pouco líquido.",
      "Cuidado com a confusão de nomes. Algumas pedras vendidas como quartzito são, na verdade, mármores dolomíticos, mais macios. Na fábrica, um teste com vidro ou ponta de aço resolve: quartzito de verdade risca o vidro e não é riscado pelo aço.",
    ],
    ficha: [
      ["Origem", "Rocha metamórfica. Minas Gerais, Bahia e Espírito Santo concentram as pedreiras brasileiras, que exportam para o mundo todo."],
      ["Calor", "Aguenta panela quente."],
      ["Manchas", "Depende do tipo. Os claros e mais abertos pedem impermeabilizante."],
      ["Riscos", "Mais duro que o granito."],
      ["Acabamentos", "Polido, levigado e escovado."],
      ["Espessura", "2 cm, com frentes engrossadas por faixa colada ou em meia-esquadria."],
      ["Preço", "Acima do granito. Os tipos exóticos ficam entre as pedras mais caras do estoque."],
    ],
    usos: {
      bom: [
        ["Ilhas e bancadas de destaque", "Peças grandes, com cascata nas laterais e veio contínuo."],
        ["Cozinha de uso diário", "Tem a resistência que o mármore não tem."],
        ["Banheiro e lavabo", "Cuba esculpida e bancada sem a preocupação de manchas de produtos."],
        ["Paredes e painéis", "Chapas abertas em espelho (book match) para TV ou lareira."],
      ],
      evitar: [
        ["Orçamento apertado", "Para cobrir muitos metros com pouco dinheiro, o granito rende mais."],
      ],
    },
    escolher: {
      h2: "Tipos de quartzito mais pedidos",
      ps: [
        "Taj Mahal: fundo bege claro com veios suaves dourados. Combina com madeira e tons quentes.",
        "Mont Blanc e Super White: fundo cinza claro e veios mais marcados, os mais parecidos com mármore branco.",
        "Perla Venata e Cristallo: mais translúcidos e caros, escolhidos para peças de destaque.",
        "Como cada chapa tem um desenho, vale separar e reservar as chapas da sua obra antes do corte.",
      ],
    },
    cuidados: [
      "Limpeza com detergente neutro e pano macio. Evite ácidos e removedores fortes.",
      "Refaça a impermeabilização quando a água começar a escurecer a pedra em vez de formar gotas. Nos claros, isso costuma acontecer entre um e dois anos.",
    ],
    comparar: {
      h2: "Quartzito ou quartzo?",
      ps: [
        "Os nomes parecem iguais, mas são materiais diferentes. Quartzito é pedra natural, cada chapa é única e aguenta calor. Quartzo é industrializado, tem cor uniforme e não deve receber panela quente direto.",
        "Quem quer veio natural e resistência a calor vai de quartzito. Quem quer cor lisa e pouca manutenção vai de quartzo.",
      ],
    },
    faq: [
      ["Quartzito mancha?", "Os tipos mais fechados quase não mancham. Os mais claros e porosos podem marcar com óleo e vinho se o impermeabilizante estiver vencido."],
      ["Quartzito é mais resistente que granito?", "Em dureza, sim: risca menos. Em resistência a calor, os dois se comportam bem."],
      ["Como saber se é quartzito de verdade?", "Passe a pedra num vidro: quartzito risca o vidro. Se a ponta de uma faca risca a pedra, é mármore ou dolomita, não quartzito."],
    ],
    relacionados: ["marmore", "granito", "quartzo"],
    servicos: ["bancadas-cozinha", "bancada-banheiro", "revestimentos"],
  },
  {
    slug: "marmore",
    nome: "Mármore",
    resumo: "Veios marcantes e acabamento nobre. Mancha com ácidos, por isso vai melhor em banheiro, lavabo e parede.",
    title: "Mármore em Campinas: onde usar e como cuidar",
    meta: "Mármore em Campinas para banheiro, lavabo, piso e parede. O que é, por que mancha com limão e vinagre, tipos mais usados e cuidados no dia a dia.",
    h1: "Mármore em Campinas",
    lead: "Veios marcantes e um brilho que nenhuma outra pedra imita bem. Vai melhor em banheiro, lavabo, piso e parede do que na bancada da cozinha.",
    imgAlt: "Mármore branco polido com veios cinza marcados",
    credito: null,
    legenda: "Mármore branco com veios cinza, o visual clássico do Carrara.",
    oQueE: [
      "Mármore é uma rocha metamórfica formada a partir do calcário. É feita de calcita, um mineral mais macio que o quartzo, e isso explica as duas coisas que todo mundo fala dele: o visual nobre e a facilidade de manchar.",
      "Ácidos como limão, vinagre, vinho e alguns produtos de limpeza reagem com a calcita e deixam marcas foscas na pedra polida. Não é defeito, é química. Por isso o mármore é mais tranquilo em banheiro, lavabo, parede e piso social do que em cozinha.",
      "Quem coloca mármore na cozinha precisa aceitar que ele vai ganhar marcas com o tempo, o que muita gente chama de pátina.",
    ],
    ficha: [
      ["Origem", "Rocha metamórfica. Há mármores nacionais (Espírito Santo e Bahia) e importados (Itália, Grécia, Turquia, Espanha)."],
      ["Calor", "Aguenta temperatura, mas não é indicado como apoio de panela."],
      ["Manchas", "Mancha com ácidos e com gordura. Impermeabilizar ajuda com gordura, não com ácido."],
      ["Riscos", "Risca com mais facilidade que granito e quartzito."],
      ["Acabamentos", "Polido, levigado e escovado. O levigado esconde melhor as marcas."],
      ["Espessura", "2 cm em bancadas, 1 a 2 cm em pisos e paredes."],
      ["Preço", "Os nacionais têm preço próximo do granito. Os importados brancos estão entre os mais caros."],
    ],
    usos: {
      bom: [
        ["Banheiro e lavabo", "Bancada, cuba esculpida e parede do box."],
        ["Piso social", "Salas e halls, com acabamento levigado para não escorregar."],
        ["Paredes e lareiras", "Painéis com veio aberto em espelho."],
        ["Mesas e tampos", "Mesa de centro e aparador, onde o uso é leve."],
      ],
      evitar: [
        ["Bancada de cozinha de uso pesado", "Limão, vinagre e molho de tomate marcam o polido."],
        ["Área externa", "Chuva ácida e sol desgastam o brilho."],
      ],
    },
    escolher: {
      h2: "Mármores mais usados",
      ps: [
        "Carrara: branco acinzentado com veios finos. O mais clássico, de preço intermediário entre os importados.",
        "Calacatta e Statuario: fundo bem branco e veios grossos. Os mais caros e os mais imitados por quartzo e porcelanato.",
        "Travertino e Crema Marfil: tons bege, mais discretos. O travertino tem página própria por ter poros característicos.",
        "Nacionais, como o Branco Paraná e o Branco Pinta Verde: opção mais barata para pisos e paredes.",
      ],
    },
    cuidados: [
      "Use só detergente neutro. Vinagre, limão e limpadores multiuso ácidos tiram o brilho na hora.",
      "Use bandeja ou porta-objetos para perfumes e cosméticos no banheiro. Se o polido ficar marcado, dá para repolir a peça sem trocar.",
    ],
    comparar: {
      h2: "Mármore ou quartzito?",
      ps: [
        "O quartzito tem visual parecido e é muito mais resistente. Se a pedra vai para a cozinha, o quartzito costuma ser a escolha mais sensata.",
        "No banheiro, no piso social e na parede, o mármore entrega o desenho e o brilho com menos risco de desgaste.",
      ],
    },
    faq: [
      ["Mármore serve para cozinha?", "Serve, desde que você aceite marcas com o tempo. Ácidos como limão e vinagre deixam pontos foscos. Quem quer superfície sempre perfeita deve escolher quartzito ou quartzo."],
      ["Mármore mancha com água?", "Água limpa não mancha. O que marca são ácidos, gordura e produtos coloridos, como tinta de cabelo."],
      ["Dá para tirar mancha de mármore?", "Marcas de ácido no polido saem com repolimento. Manchas de gordura podem ser puxadas com produtos específicos. Veja nosso serviço de restauração."],
    ],
    relacionados: ["quartzito", "travertino", "onix"],
    servicos: ["bancada-banheiro", "pisos", "restauracao"],
  },
  {
    slug: "quartzo",
    nome: "Quartzo",
    resumo: "Superfície industrializada, de cor uniforme, que quase não mancha. Evite panela quente direto.",
    title: "Quartzo industrializado em Campinas: o que é e cuidados",
    meta: "Quartzo industrializado em Campinas: quartzo moído com resina, diferença para o quartzito natural, marcas como Silestone, cuidados com calor e sol.",
    h1: "Quartzo em Campinas",
    lead: "Superfície industrializada de cor uniforme que quase não mancha. Prática para a cozinha do dia a dia, com dois cuidados: calor direto e sol.",
    imgAlt: "Quartzo industrializado branco com pontos e veios suaves",
    credito: null,
    legenda: "Quartzo industrializado claro: cor uniforme, com pontos finos e veios discretos.",
    oQueE: [
      "Quartzo, ou quartzo industrializado, é uma placa feita de cerca de 90% de quartzo moído unido por resina. O resultado é uma superfície de cor uniforme, sem poros, que praticamente não absorve líquido. Silestone é a marca mais conhecida.",
      "Como é fabricado, o quartzo tem a mesma cor em todas as chapas. Isso facilita bancadas grandes com emenda e reposição de peças anos depois.",
      "A resina é o ponto fraco. Panela muito quente pode amarelar ou trincar a placa, e o sol direto desbota a cor. Por isso o quartzo é para área interna.",
    ],
    ficha: [
      ["Origem", "Industrializado. Marcas como Silestone, Caesarstone e fabricantes nacionais."],
      ["Calor", "Não apoie panela quente direto. Use descanso."],
      ["Manchas", "Quase não mancha e não precisa de impermeabilização."],
      ["Riscos", "Resistente no uso normal."],
      ["Acabamentos", "Polido e acetinado (fosco), com cores lisas, granuladas ou com veios."],
      ["Espessura", "Chapas de 1,2 a 3 cm. A mais comum em bancada é a de 2 cm."],
      ["Preço", "Acima do granito e próximo do quartzito. Varia muito por marca e coleção."],
    ],
    usos: {
      bom: [
        ["Bancada de cozinha", "Cor uniforme e limpeza fácil, sem impermeabilização."],
        ["Banheiro", "Não mancha com maquiagem e produtos de cabelo."],
        ["Mesas e ilhas internas", "Peças sem variação de cor entre chapas."],
      ],
      evitar: [
        ["Área externa e churrasqueira", "Sol desbota e calor marca a resina."],
        ["Apoio de panela quente", "Use sempre descanso de panela."],
      ],
    },
    escolher: {
      h2: "Como escolher o quartzo",
      ps: [
        "Cores lisas, como branco e cinza puros, mostram menos as emendas. Cores com veio pedem planejamento do corte para o desenho bater.",
        "Compare a espessura e a garantia de cada marca. Algumas coleções têm resistência a manchas e a calor melhor que outras.",
      ],
    },
    cuidados: [
      "Água e detergente neutro resolvem. Evite palha de aço, solventes e removedores fortes, que atacam a resina.",
      "Use descanso de panela e tábua de corte. Assim a placa dura décadas sem marcas.",
    ],
    comparar: {
      h2: "Quartzo ou granito?",
      ps: [
        "O granito ganha em calor e preço e pode ir para área externa. O quartzo ganha em uniformidade e em resistência a manchas.",
        "Para cozinha interna de família, os dois funcionam. A decisão costuma ser de estética: pintas naturais ou cor lisa.",
      ],
    },
    faq: [
      ["Quartzo aguenta panela quente?", "Não direto da chama. A resina pode amarelar ou trincar. Use sempre um descanso de panela."],
      ["Quartzo é a mesma coisa que quartzito?", "Não. Quartzito é pedra natural e aguenta calor. Quartzo é placa industrializada com resina, de cor uniforme."],
      ["Quartzo precisa de impermeabilização?", "Não. A superfície não tem poros e já sai pronta da fábrica."],
      ["Posso usar quartzo na área gourmet?", "Só se for coberta e sem sol batendo na bancada. Perto da churrasqueira, prefira granito ou ultracompacta."],
    ],
    relacionados: ["quartzito", "nanoglass", "superficie-ultracompacta"],
    servicos: ["bancadas-cozinha", "bancada-banheiro", "mesas"],
  },
  {
    slug: "superficie-ultracompacta",
    nome: "Ultracompacta",
    resumo: "Dekton e similares. Aguentam calor, sol e risco, e permitem bancadas finas, inclusive em área externa.",
    title: "Superfície ultracompacta em Campinas: o que é e marcas",
    meta: "Superfície ultracompacta em Campinas: placa sinterizada sem resina que aguenta calor, sol e risco. Como funciona, marcas e prós e contras.",
    h1: "Superfície ultracompacta em Campinas",
    lead: "Dekton e similares aguentam panela quente, sol e faca, e permitem bancadas finas. São a escolha para área gourmet externa e ilhas modernas.",
    imgAlt: "Superfície ultracompacta em tons de cinza e marrom com efeito de pedra oxidada",
    credito: null,
    legenda: "Superfície ultracompacta com estampa de pedra, em tons de cinza e marrom.",
    oQueE: [
      "Superfície ultracompacta é uma placa fabricada com os mesmos minerais do vidro, da porcelana e do quartzo, prensados e queimados em temperatura muito alta. Não leva resina. O resultado é uma placa quase sem poros, que aguenta calor, sol, risco e mancha.",
      "Dekton é a marca mais conhecida. Neolith e Laminam seguem a mesma ideia. As placas são grandes e permitem bancadas inteiras sem emenda, com espessuras a partir de 1,2 cm.",
      "O cuidado está no corte e no transporte. A placa é dura, mas pode lascar nas quinas se bater. Por isso pede marmoraria com ferramenta e experiência nesse material.",
    ],
    ficha: [
      ["Origem", "Industrializada. Dekton (Espanha), Neolith, Laminam e outras."],
      ["Calor", "Aguenta panela quente e uso perto da churrasqueira."],
      ["Manchas", "Praticamente não mancha."],
      ["Riscos", "Muito resistente. Faca não marca."],
      ["Área externa", "Não desbota com sol e aguenta chuva."],
      ["Espessura", "1,2 cm, 2 cm e 3 cm. A de 1,2 cm é a das bancadas finas."],
      ["Preço", "Entre os materiais mais caros, com mão de obra mais cara pelo corte especial."],
    ],
    usos: {
      bom: [
        ["Área gourmet externa", "Tampo ao lado da churrasqueira e da pia, debaixo de sol."],
        ["Ilhas e cascatas", "Placas grandes com veio contínuo nas laterais."],
        ["Bancadas finas", "Visual leve com 1,2 cm de espessura."],
        ["Fachadas e revestimentos", "Placas grandes em parede interna e externa."],
      ],
      evitar: [
        ["Quinas vivas em área de passagem", "Pancadas fortes podem lascar a borda. Prefira bordas levemente arredondadas."],
      ],
    },
    escolher: {
      h2: "O que observar na ultracompacta",
      ps: [
        "Algumas cores têm o desenho só na superfície. Em bordas e recortes, o miolo pode aparecer em outra cor. Pergunte se a coleção tem cor passante.",
        "Confirme o tamanho da placa antes do projeto. Bancadas sem emenda dependem disso.",
      ],
    },
    cuidados: [
      "Limpeza com detergente neutro. Aceita produtos mais fortes que o quartzo sem perder a cor.",
      "O cuidado é físico. Evite bater panela de ferro nas quinas.",
    ],
    comparar: {
      h2: "Ultracompacta ou quartzo?",
      ps: [
        "A ultracompacta aguenta calor e sol. O quartzo, não. Para área externa ou quem cozinha muito, a ultracompacta é mais segura.",
        "O quartzo é mais barato e mais fácil de cortar. Para cozinha interna, sem sol e com descanso de panela, ele resolve bem.",
      ],
    },
    faq: [
      ["Dekton é pedra natural?", "Não. É uma superfície industrializada, sinterizada em alta temperatura com minerais naturais, sem resina."],
      ["Ultracompacta pode ficar no sol?", "Pode. Não desbota nem deforma, por isso funciona em área gourmet descoberta."],
      ["Ultracompacta quebra fácil?", "A superfície é muito dura, mas as quinas podem lascar com pancada forte. Bordas arredondadas e corte bem feito reduzem o risco."],
    ],
    relacionados: ["porcelanato", "quartzo", "granito"],
    servicos: ["cozinha-gourmet", "bancadas-cozinha", "revestimentos"],
  },
  {
    slug: "dekton",
    nome: "Dekton",
    resumo: "Marca de ultracompacta da Cosentino. Aguenta panela quente, sol e faca, com placas grandes e finas.",
    title: "Dekton em Campinas: bancada que aguenta calor e sol",
    meta: "Bancada de Dekton em Campinas: o que é, por que aguenta calor e sol, cuidado com quinas e cor passante, e quando vale mais que quartzo ou granito.",
    h1: "Dekton em Campinas",
    lead: "Dekton é a ultracompacta mais pedida nos projetos. Vai bem perto da churrasqueira e em varanda com sol, e pede corte feito por quem conhece a placa.",
    imgAlt: "Placa de Dekton em tons de cinza e marrom com efeito de pedra",
    credito: null,
    legenda: "Placa ultracompacta com estampa de pedra, como as coleções do Dekton.",
    oQueE: [
      "Dekton é o nome comercial da superfície ultracompacta da Cosentino, empresa espanhola. A placa junta minerais de vidro, porcelana e quartzo, prensados e queimados em forno de alta temperatura. Não leva resina.",
      "Sem resina, ela não amarela com calor nem desbota no sol. Por isso aparece tanto em área gourmet descoberta, ao lado de churrasqueira e forno de pizza.",
      "O ponto de atenção é a quina. A superfície é muito dura, mas a borda pode lascar com pancada. Corte com disco próprio e borda levemente arredondada evitam o problema.",
    ],
    ficha: [
      ["Fabricante", "Cosentino, da Espanha. A mesma empresa do Silestone."],
      ["Calor", "Aguenta panela quente direto."],
      ["Manchas", "Praticamente não mancha e dispensa impermeabilização."],
      ["Riscos", "A face aguenta faca e uso pesado. O ponto sensível é a quina."],
      ["Área externa", "Fica no sol e na chuva da varanda sem mudar de cor."],
      ["Espessura", "Placas finas e de 2 cm e 3 cm. A fina deixa a bancada com visual leve."],
      ["Preço", "Entre os mais caros, com mão de obra acima da média pelo corte especial."],
    ],
    usos: {
      bom: [
        ["Churrasqueira e área gourmet", "Tampo ao lado do fogo e debaixo de sol sem perder a cor."],
        ["Ilha com cascata", "Placa grande com o desenho seguindo pelas laterais."],
        ["Cozinha de quem cozinha muito", "Panela quente e faca não deixam marca."],
        ["Fachada e parede", "Placas grandes e leves para revestir."],
      ],
      evitar: [
        ["Quinas vivas em passagem", "Pancada forte pode lascar a borda. Prefira quina arredondada."],
      ],
    },
    escolher: {
      h2: "Como escolher o Dekton",
      ps: [
        "Veja se a cor escolhida tem desenho passante. Em algumas coleções o desenho fica só na face, e o recorte da cuba ou a borda mostram o miolo em outro tom.",
        "Confira o tamanho da placa da coleção antes de fechar o projeto. É ele que diz se a ilha sai inteira ou com emenda.",
      ],
    },
    cuidados: [
      "Detergente neutro e pano macio no dia a dia. Ele aceita produtos mais fortes sem perder a cor.",
      "Na mudança ou em obra depois da instalação, proteja as quinas: é nelas que o Dekton lasca.",
    ],
    comparar: {
      h2: "Dekton ou Silestone?",
      ps: [
        "Os dois são da Cosentino, mas são materiais diferentes. Dekton é ultracompacta, sem resina. Silestone é quartzo com resina.",
        "Para área externa ou perto do fogo, o Dekton é a escolha segura. Para cozinha interna com descanso de panela, o Silestone resolve e costuma custar menos.",
      ],
    },
    faq: [
      ["Dekton é pedra natural?", "Não. É uma superfície fabricada com minerais naturais queimados em alta temperatura, sem resina."],
      ["Dekton é a mesma coisa que ultracompacta?", "Dekton é uma marca de ultracompacta. Neolith e Laminam são outras marcas do mesmo tipo de material."],
      ["Posso pôr panela quente no Dekton?", "Pode. Ele não tem resina, então o calor não marca nem amarela a placa."],
      ["Dekton lasca?", "A face é muito dura, mas a quina pode lascar com pancada forte. Borda arredondada reduz o risco."],
    ],
    relacionados: ["superficie-ultracompacta", "silestone", "granito"],
    servicos: ["cozinha-gourmet", "bancadas-cozinha", "revestimentos"],
  },
  {
    slug: "silestone",
    nome: "Silestone",
    resumo: "Marca de quartzo da Cosentino. Cor uniforme, quase não mancha, para bancada de área interna.",
    title: "Silestone em Campinas: a marca de quartzo da Cosentino",
    meta: "Bancada de Silestone em Campinas: o que é, por que quase não mancha, cuidados com panela quente e sol, e diferença para Dekton e granito.",
    h1: "Silestone em Campinas",
    lead: "Silestone é a marca de quartzo mais conhecida. Cor igual em todas as chapas e limpeza fácil, para cozinha e banheiro de área interna.",
    imgAlt: "Placa de Silestone branca com pontos e veios suaves",
    credito: null,
    legenda: "Quartzo claro de cor uniforme, como as coleções do Silestone.",
    oQueE: [
      "Silestone é a marca de quartzo industrializado da Cosentino. A placa é feita de quartzo moído unido por resina, o que dá uma superfície lisa e sem poros.",
      "Como é fabricado, o Silestone repete a mesma cor de uma chapa para outra. Isso ajuda em bancada longa com emenda e em troca de peça anos depois.",
      "A resina pede dois cuidados: panela quente direto pode marcar a placa, e sol forte desbota a cor com o tempo. Por isso ele é indicado para área interna.",
    ],
    ficha: [
      ["Fabricante", "Cosentino, da Espanha. A mesma empresa do Dekton."],
      ["Calor", "Panela recém-saída do fogo marca a resina. Deixe um descanso ao lado do cooktop."],
      ["Manchas", "Café, vinho e óleo saem com pano. A placa já vem selada de fábrica."],
      ["Riscos", "Resistente no uso normal da cozinha."],
      ["Acabamentos", "Polido, acetinado e texturizado, em cores lisas ou com veios."],
      ["Espessura", "A de 2 cm é a mais usada em bancada."],
      ["Preço", "Acima do granito. Muda bastante de uma coleção para outra."],
    ],
    usos: {
      bom: [
        ["Bancada de cozinha", "Limpeza fácil e cor igual em toda a bancada."],
        ["Banheiro e lavabo", "Maquiagem e produto de cabelo não mancham."],
        ["Ilha interna", "Cor lisa que esconde bem as emendas."],
      ],
      evitar: [
        ["Varanda com sol e churrasqueira", "Sol desbota e calor marca a resina."],
        ["Bancada colada no forno ou no cooktop sem folga", "O calor que escapa do aparelho aquece a resina todo dia."],
      ],
    },
    escolher: {
      h2: "Como escolher o Silestone",
      ps: [
        "Peça a amostra da coleção, não só a foto do catálogo. O mesmo branco muda de tom com a luz da cozinha, e só a amostra mostra isso.",
        "Cada linha da Cosentino tem cartela, acabamento e preço próprios. Escolha a cor primeiro e depois confira em que espessura e acabamento ela existe.",
      ],
    },
    cuidados: [
      "No dia a dia, pano úmido e detergente neutro. Produto com solvente, como removedor de esmalte, tira o brilho da resina.",
      "Faca direto na placa e panela quente são os dois hábitos que deixam marca. Tábua e descanso por perto resolvem.",
    ],
    comparar: {
      h2: "Silestone ou quartzo de outra marca?",
      ps: [
        "O tipo de material é o mesmo: quartzo moído com resina. O que muda de uma marca para outra é a cartela de cores, os acabamentos e o que a garantia do fabricante cobre.",
        "Se a cor que você quer existe nas duas marcas, compare a proposta inteira: chapa, espessura e garantia. Se ela só existe no Silestone, a escolha já está feita.",
      ],
    },
    faq: [
      ["Silestone é pedra natural?", "Não. É quartzo industrializado, feito de quartzo moído unido por resina."],
      ["Silestone é a mesma coisa que quartzo?", "Silestone é uma marca de quartzo. Existem outras marcas, inclusive nacionais, com o mesmo tipo de placa."],
      ["Silestone aguenta panela quente?", "Calor forte e direto marca a resina. Para cozinhar sem esse cuidado, o Dekton, da mesma Cosentino, é o indicado."],
      ["Posso usar Silestone na área gourmet?", "Em espaço fechado, como cozinha gourmet dentro de casa, sim. Na varanda com sol ou ao lado da churrasqueira, Dekton e granito duram mais."],
    ],
    relacionados: ["quartzo", "dekton", "granito"],
    servicos: ["bancadas-cozinha", "bancada-banheiro", "mesas"],
  },
  {
    slug: "supernano",
    nome: "Supernano",
    resumo: "Vidro cristalizado branco, liso e brilhante. Mais firme que o nanoglass, para bancada e banheiro.",
    title: "Supernano em Campinas: vidro cristalizado branco",
    meta: "Bancada de supernano em Campinas: o que é, diferença para nanoglass e quartzo, cuidados com calor e quando vale para cozinha e banheiro.",
    h1: "Supernano em Campinas",
    lead: "Supernano é um vidro cristalizado de branco total, sem pontos nem veios. Uma opção para quem quer bancada branca lisa sem ir para o quartzo.",
    imgAlt: "Placa de supernano branca e lisa com brilho",
    credito: null,
    legenda: "Superfície branca e lisa de vidro cristalizado, como o supernano.",
    oQueE: [
      "Supernano é uma placa industrializada de vidro cristalizado, da mesma família do nanoglass. É vendida como uma versão mais firme, com cor mais uniforme e menos risco de bolhas.",
      "A cor é o branco total, liso e brilhante. Não tem os pontos do quartzo nem os veios do mármore.",
      "Como todo vidro, a superfície não absorve líquido, mas pode riscar com areia e trincar com choque de calor. Panela quente direto e pancada na quina são os riscos.",
    ],
    ficha: [
      ["Origem", "Industrializado. Vidro cristalizado de fabricação nacional e importada."],
      ["Calor", "Não apoie panela quente direto. Choque de calor pode trincar."],
      ["Manchas", "Não absorve líquido e limpa com facilidade."],
      ["Riscos", "Pode riscar com areia e objetos ásperos."],
      ["Cor", "Branco total, sem pontos e sem veios."],
      ["Espessura", "A de 2 cm é a mais usada em bancada."],
      ["Preço", "Costuma ficar acima do nanoglass e abaixo do quartzo de marca."],
    ],
    usos: {
      bom: [
        ["Banheiro e lavabo", "Branco liso que clareia o ambiente."],
        ["Bancada de cozinha interna", "Com descanso de panela e tábua de corte."],
        ["Mesa e tampo de móvel", "Brilho e cor uniforme em peças menores."],
      ],
      evitar: [
        ["Área externa e churrasqueira", "Calor forte e variação de temperatura podem trincar."],
        ["Apoio de panela quente", "Use sempre descanso de panela."],
      ],
    },
    escolher: {
      h2: "Como escolher o supernano",
      ps: [
        "Peça para ver a chapa antes do corte. Confira se o branco é igual em toda a placa e se não há bolhas ou pontos.",
        "Se a bancada for longa, pergunte o tamanho da chapa. Emenda em branco liso aparece mais que em pedra com desenho.",
      ],
    },
    cuidados: [
      "Detergente neutro e pano macio. Evite esponja de aço e pó abrasivo, que deixam o brilho fosco.",
      "Use descanso de panela e tábua de corte para não trincar nem riscar.",
    ],
    comparar: {
      h2: "Supernano ou nanoglass?",
      ps: [
        "Os dois são vidro cristalizado branco. O supernano é vendido como a versão mais firme e de cor mais uniforme.",
        "Se o orçamento é curto e a peça é de banheiro, o nanoglass resolve. Para bancada de cozinha, o supernano costuma valer a diferença.",
      ],
    },
    faq: [
      ["Supernano é pedra natural?", "Não. É vidro cristalizado, uma placa industrializada."],
      ["Supernano é igual a nanoglass?", "São da mesma família. O supernano é vendido como uma versão mais firme e de cor mais uniforme."],
      ["Supernano aguenta panela quente?", "Não direto do fogo. O choque de calor pode trincar a placa."],
      ["Supernano risca?", "Pode riscar com areia e objetos ásperos. Tábua de corte e limpeza sem abrasivo evitam."],
    ],
    relacionados: ["nanoglass", "quartzo", "marmoglass"],
    servicos: ["bancada-banheiro", "bancadas-cozinha", "mesas"],
  },
  {
    slug: "porcelanato",
    nome: "Porcelanato",
    resumo: "Placas grandes que imitam pedra, com bom custo. Usado em bancadas, ilhas com cascata e revestimentos.",
    title: "Porcelanato em Campinas: placas grandes que imitam pedra",
    meta: "Bancada e revestimento em porcelanato em Campinas: placas grandes que imitam mármore com bom custo. Como é feita, cuidados com quinas e onde usar.",
    h1: "Porcelanato em Campinas",
    lead: "Placas grandes que imitam mármore e pedra com bom custo. Usamos em bancadas, ilhas com cascata e paredes inteiras.",
    imgAlt: "Porcelanato polido com estampa de mármore claro",
    credito: null,
    legenda: "Porcelanato de placa grande com estampa de mármore claro.",
    oQueE: [
      "Porcelanato é uma placa cerâmica de baixa absorção, prensada e queimada em alta temperatura. Os formatos grandes, a partir de 1,20 por 2,40 m, permitem montar bancadas e ilhas como se fossem chapas de pedra.",
      "A estampa imita mármore, granito ou cimento queimado e é impressa na superfície. Isso deixa o visual de um Calacatta com preço bem menor, mas exige cuidado nas bordas, onde o miolo da placa aparece.",
      "Para bancada, a placa precisa ser colada sobre uma base firme, como MDF naval ou outra placa, e as bordas são feitas em meia-esquadria (corte a 45 graus) para esconder o miolo.",
    ],
    ficha: [
      ["Origem", "Industrializado. Fabricantes nacionais como Portobello, Eliane e Portinari têm linhas em placa grande."],
      ["Calor", "Aguenta calor bem."],
      ["Manchas", "Absorve muito pouco. Esmaltados e polidos limpam fácil."],
      ["Riscos", "Resistente, mas a estampa pode gastar com abrasivo."],
      ["Bordas", "Meia-esquadria para esconder o miolo. Quinas pedem cuidado."],
      ["Espessura", "Placas de 6 mm a 12 mm, engrossadas na borda."],
      ["Preço", "Material barato. A mão de obra pesa mais que em pedra, pela montagem."],
    ],
    usos: {
      bom: [
        ["Bancadas e ilhas com cascata", "Visual de mármore com custo menor."],
        ["Paredes inteiras", "Placas grandes com poucas juntas."],
        ["Banheiro", "Bancada, nicho e parede do box no mesmo material."],
      ],
      evitar: [
        ["Pia com cuba de embutir muito usada", "Recortes internos são o ponto mais frágil. Cuba de apoio ou esculpida em pedra pode ser melhor."],
        ["Quem bate panela na borda", "A quina em meia-esquadria pode lascar."],
      ],
    },
    escolher: {
      h2: "O que perguntar antes de fazer bancada de porcelanato",
      ps: [
        "Confirme se a placa é para bancada ou só para piso e parede. Nem toda linha aceita recortes grandes.",
        "Pergunte como será a base e o acabamento da borda. É isso que define se a bancada vai durar.",
      ],
    },
    cuidados: [
      "Detergente neutro e pano macio. Evite saponáceo, que gasta o brilho da estampa.",
      "Use tábua de corte e cuidado com panelas de ferro nas quinas.",
    ],
    comparar: {
      h2: "Porcelanato ou ultracompacta?",
      ps: [
        "Parecem iguais, mas a ultracompacta é mais grossa e mais resistente a impacto, e algumas coleções têm cor no miolo. O porcelanato custa bem menos.",
        "Para parede e bancada de banheiro, o porcelanato resolve. Para cozinha de uso pesado e área externa, a ultracompacta é mais segura.",
      ],
    },
    faq: [
      ["Bancada de porcelanato aguenta panela quente?", "Aguenta. O porcelanato não tem resina e não marca com calor."],
      ["Bancada de porcelanato lasca?", "A quina pode lascar com pancada forte, principalmente na meia-esquadria. Bordas bem coladas e levemente boleadas reduzem o risco."],
      ["Porcelanato fica mais barato que granito?", "O material, sim. A montagem é mais trabalhosa, então o preço final fica próximo de um granito intermediário."],
    ],
    relacionados: ["superficie-ultracompacta", "marmore", "quartzo"],
    servicos: ["bancadas-cozinha", "bancada-banheiro", "revestimentos"],
  },
  {
    slug: "travertino",
    nome: "Travertino",
    resumo: "Mármore bege com poros naturais. Usado em pisos, paredes e lavabos, com acabamento levigado ou resinado.",
    title: "Travertino em Campinas: piso, parede e lavabo",
    meta: "Travertino em Campinas para pisos, paredes e lavabos: pedra bege com poros naturais. Diferença entre travertino bruto e resinado, cuidados e usos.",
    h1: "Travertino em Campinas",
    lead: "Pedra bege com poros naturais e listras suaves. Aquece o ambiente em pisos, paredes e lavabos, com acabamento fosco ou resinado.",
    imgAlt: "Travertino bege com poros e faixas horizontais",
    credito: null,
    legenda: "Travertino bege com os poros naturais e as faixas que marcam a pedra.",
    oQueE: [
      "Travertino é uma pedra calcária formada em fontes de água rica em cálcio. Ao se depositar, o calcário prende bolhas de gás, que viram os poros característicos da pedra. Os tons vão do bege ao marrom claro, com listras.",
      "Por ser calcário, o travertino se comporta como mármore: mancha com ácidos e risca com mais facilidade que granito. Em compensação, tem um visual quente e discreto que combina com madeira e tons naturais.",
      "Os poros podem ficar abertos (travertino bruto, para área externa e paredes) ou ser preenchidos com resina ou massa (travertino resinado ou estucado), o que deixa a superfície lisa para pisos e bancadas.",
    ],
    ficha: [
      ["Origem", "Calcário. O mais conhecido é o romano, da Itália. Também há travertino turco, iraniano e nacional (Bahia)."],
      ["Calor", "Aguenta temperatura, mas não é indicado para apoio de panela."],
      ["Manchas", "Mancha com ácidos e gordura. Precisa de impermeabilização."],
      ["Riscos", "Mais macio que granito."],
      ["Acabamentos", "Bruto, levigado, resinado, escovado e apicoado."],
      ["Espessura", "1 a 2 cm em pisos e paredes; 2 cm em bancadas."],
      ["Preço", "Intermediário. Os importados custam mais que os nacionais."],
    ],
    usos: {
      bom: [
        ["Pisos internos", "Acabamento levigado e resinado para não acumular sujeira."],
        ["Paredes e fachadas", "Bruto ou escovado, com textura aparente."],
        ["Lavabos", "Bancada e cuba esculpida, onde o uso é leve."],
        ["Bordas de piscina", "Bruto ou apicoado, que esquenta pouco e não escorrega."],
      ],
      evitar: [
        ["Bancada de cozinha", "Ácidos e gordura marcam a pedra."],
      ],
    },
    escolher: {
      h2: "Travertino bruto ou resinado?",
      ps: [
        "Bruto: poros abertos, visual rústico. Bom para área externa e paredes, onde a textura é bem-vinda.",
        "Resinado ou estucado: poros fechados, superfície lisa. Indicado para piso interno, bancada de lavabo e onde a limpeza precisa ser fácil.",
        "Com o tempo, a massa dos poros pode se soltar em alguns pontos. Isso tem conserto e faz parte da manutenção normal da pedra.",
      ],
    },
    cuidados: [
      "Limpe com detergente neutro e evite vinagre e limão.",
      "Mantenha a impermeabilização em dia e refaça o estucado dos poros quando aparecerem buracos.",
    ],
    comparar: {
      h2: "Travertino ou limestone?",
      ps: [
        "Os dois são calcários claros e se cuidam do mesmo jeito. O travertino tem poros e listras marcadas. O limestone é mais liso e uniforme.",
        "Quem quer textura escolhe travertino. Quem quer um bege liso e contemporâneo escolhe limestone.",
      ],
    },
    faq: [
      ["Travertino serve para área externa?", "Serve, no acabamento bruto ou apicoado. Ele esquenta pouco e não escorrega, por isso é usado em borda de piscina."],
      ["Travertino mancha?", "Sim, com ácidos e gordura. A impermeabilização reduz bastante o problema."],
      ["Por que o travertino tem buracos?", "São bolhas de gás presas durante a formação da pedra. Podem ficar abertos ou ser preenchidos com resina."],
    ],
    relacionados: ["limestone", "marmore", "sao-tome"],
    servicos: ["pisos", "revestimentos", "piscina"],
  },
  {
    slug: "sao-tome",
    nome: "Pedra São Tomé",
    resumo: "Quartzito de Minas, em tons de bege, rosa e branco. Não esquenta no sol e é clássica em bordas de piscina.",
    title: "Pedra São Tomé em Campinas: piscina e área externa",
    meta: "Pedra São Tomé em Campinas para borda de piscina, piso externo e muro: quartzito mineiro que não esquenta e não escorrega. Cores, formatos e cuidados.",
    h1: "Pedra São Tomé em Campinas",
    lead: "O quartzito mineiro que não esquenta no sol e não escorrega molhado. É a pedra clássica de borda de piscina e de quintal.",
    imgAlt: "Superfície de quartzito rosado e bege com camadas finas",
    credito: credito("James St. John", CC_BY, "https://commons.wikimedia.org/wiki/File:Sioux_Quartzite_(Paleoproterozoic,_1.65-1.70_Ga;_Dell_Rapids,_South_Dakota,_USA)_2.jpg"),
    legenda: "Quartzito em tons rosados, parecido com a São Tomé rosa. Foto ilustrativa da textura.",
    oQueE: [
      "Pedra São Tomé é um quartzito extraído na região de São Tomé das Letras, no sul de Minas Gerais. Ela se separa em lâminas naturais, o que permite produzir placas finas e ásperas, ideais para piso externo.",
      "As qualidades que fizeram fama são duas: não esquenta muito no sol e não fica lisa quando molhada. Por isso ela domina bordas de piscina, decks e calçadas no interior paulista.",
      "As cores mais comuns são amarela, rosa, branca e a mista. A superfície pode ser natural (rústica), serrada ou levigada, dependendo do uso.",
    ],
    ficha: [
      ["Origem", "Quartzito de São Tomé das Letras e região, no sul de Minas Gerais."],
      ["Calor", "Esquenta pouco no sol, mesmo nos dias quentes."],
      ["Aderência", "Boa mesmo molhada no acabamento natural."],
      ["Manchas", "Pode escurecer com limo e terra se ficar sem impermeabilizante."],
      ["Formatos", "Cacos irregulares, placas serradas (30x30, 40x40 e outras) e peças sob medida para borda."],
      ["Acabamentos", "Natural (rústico), serrado, levigado e boleado nas bordas."],
      ["Preço", "Acessível. É uma das pedras naturais mais baratas para área externa."],
    ],
    usos: {
      bom: [
        ["Borda de piscina", "Peças boleadas, frescas e antiderrapantes."],
        ["Piso externo e calçada", "Cacos ou placas serradas em quintal e garagem."],
        ["Muros e paredes", "Filetes e cacos assentados em parede externa."],
      ],
      evitar: [
        ["Bancada de cozinha", "Superfície áspera e porosa, difícil de limpar."],
      ],
    },
    escolher: {
      h2: "Cores e formatos da São Tomé",
      ps: [
        "Amarela: a mais tradicional e a mais barata. Disfarça bem a terra do jardim.",
        "Branca: mais fresca e com visual mais limpo, mas marca sujeira com mais facilidade.",
        "Rosa e mista: dão um tom mais quente e combinam com casas de estilo rústico.",
      ],
    },
    cuidados: [
      "Lave com água e escova macia. Evite cloro puro e ácido muriático, que desbotam a pedra.",
      "Aplique impermeabilizante para pedra externa uma vez por ano, para reduzir limo e manchas de terra.",
    ],
    comparar: {
      h2: "São Tomé ou miracema?",
      ps: [
        "A miracema é cinza e um pouco mais barata. A São Tomé é clara e esquenta menos no sol.",
        "Para borda de piscina, a São Tomé costuma ganhar pelo conforto no pé descalço.",
      ],
    },
    faq: [
      ["Pedra São Tomé esquenta?", "Pouco. Ela é clara e reflete calor, por isso dá para andar descalço na borda da piscina mesmo no verão."],
      ["São Tomé é escorregadia?", "No acabamento natural, não. O levigado fica mais liso e deve ficar longe de áreas molhadas."],
      ["Precisa impermeabilizar a São Tomé?", "É recomendado. O impermeabilizante reduz limo e manchas e mantém a cor por mais tempo."],
    ],
    relacionados: ["miracema", "basaltina", "travertino"],
    servicos: ["piscina", "pisos", "revestimentos"],
  },
  {
    slug: "ardosia",
    nome: "Ardósia",
    resumo: "Cinza escura, rústica e econômica. Usada em pisos, soleiras e tampos de churrasqueira.",
    title: "Ardósia em Campinas: piso, soleira e churrasqueira",
    meta: "Ardósia em Campinas para piso, soleira, escada e churrasqueira. Pedra cinza escura, econômica e rústica: acabamentos, cuidados com cera e limitações.",
    h1: "Ardósia em Campinas",
    lead: "Pedra cinza escura, rústica e econômica. Resolve pisos, soleiras, escadas e tampos de churrasqueira com pouco orçamento.",
    imgAlt: "Ardósia preta fosca com veios finos",
    credito: null,
    legenda: "Ardósia preta fosca, com a superfície levemente marcada da pedra natural.",
    oQueE: [
      "Ardósia é uma rocha metamórfica formada a partir da argila, que se divide em lâminas finas e regulares. Minas Gerais é um dos maiores produtores do mundo, com pedreiras em Papagaios e Pompéu.",
      "É uma pedra barata, fácil de cortar e de assentar. Por isso aparece em pisos de varanda, escadas, soleiras e tampos de churrasqueira em muitas casas.",
      "O ponto fraco é a superfície: risca com facilidade e pode descascar em lâminas finas se ficar exposta à umidade sem proteção. Com resina ou cera, aguenta bem o uso interno.",
    ],
    ficha: [
      ["Origem", "Rocha metamórfica de Minas Gerais (Papagaios, Pompéu e região)."],
      ["Calor", "Aguenta bem, por isso é comum em churrasqueira."],
      ["Manchas", "Mancha com gordura se ficar sem proteção."],
      ["Riscos", "Risca com facilidade. A cera disfarça."],
      ["Cores", "Cinza (a mais comum), preta, verde e grafite."],
      ["Acabamentos", "Natural, levigado e polido."],
      ["Preço", "Uma das pedras mais baratas."],
    ],
    usos: {
      bom: [
        ["Pisos de varanda e cozinha", "Placas quadradas, assentamento rápido."],
        ["Soleiras e escadas", "Peças finas, fáceis de cortar."],
        ["Churrasqueira", "Tampo e frente aguentam o calor."],
      ],
      evitar: [
        ["Área externa sem cobertura", "Sol e chuva podem fazer a pedra descascar."],
        ["Bancada de cozinha moderna", "Risca e marca mais que granito."],
      ],
    },
    escolher: {
      h2: "Como escolher a ardósia",
      ps: [
        "Peça placas da mesma remessa. A cor varia de lote para lote.",
        "Para piso, prefira placas com espessura uniforme. Placas finas demais quebram no assentamento.",
      ],
    },
    cuidados: [
      "Limpeza com pano úmido e detergente neutro. A cera própria para ardósia renova o tom e protege contra manchas.",
      "Se a superfície começar a soltar lâminas, a área pode ser lixada e resinada.",
    ],
    comparar: {
      h2: "Ardósia ou granito?",
      ps: [
        "A ardósia é mais barata e tem visual rústico. O granito é muito mais resistente a risco e a mancha.",
        "Para piso interno de baixo custo, a ardósia resolve. Para bancada e escada de muito uso, vale o granito.",
      ],
    },
    faq: [
      ["Ardósia pode ser usada em área externa?", "Em área coberta, sim. Exposta ao sol e à chuva, pode descascar e desbotar com o tempo."],
      ["Ardósia precisa de cera?", "Não é obrigatório, mas a cera ou resina protege contra manchas e deixa a cor mais uniforme."],
      ["Ardósia esquenta?", "A cinza escura esquenta no sol. Para borda de piscina, prefira São Tomé ou travertino."],
    ],
    relacionados: ["granito", "miracema", "sao-tome"],
    servicos: ["pisos", "soleiras-peitoris", "lareiras-churrasqueiras"],
  },
  {
    slug: "limestone",
    nome: "Limestone",
    resumo: "Calcário bege e liso, de visual contemporâneo. Vai bem em pisos, paredes e banheiros.",
    title: "Limestone em Campinas: piso, parede e banheiro",
    meta: "Limestone em Campinas para pisos, paredes e banheiros: calcário bege e liso de visual contemporâneo. O que é, cuidados com ácidos e onde não usar.",
    h1: "Limestone em Campinas",
    lead: "Calcário bege, liso e uniforme, de visual contemporâneo. Vai bem em pisos, paredes e banheiros que pedem uma pedra discreta.",
    imgAlt: "Limestone bege claro com textura fina e uniforme",
    credito: null,
    legenda: "Limestone bege com textura fina e uniforme.",
    oQueE: [
      "Limestone é o nome em inglês para calcário, uma rocha sedimentar formada pelo acúmulo de conchas, corais e sedimentos ricos em cálcio no fundo de mares antigos. Em marmoraria, o nome é usado para calcários claros e uniformes, em tons de bege, creme e cinza.",
      "O apelo do limestone é a calma: pouco veio, pouco desenho e um tom de areia que combina com madeira, linho e metais escuros. Aparece em projetos contemporâneos de banheiro, piso e parede.",
      "Como todo calcário, mancha com ácidos e risca mais que granito. Não é pedra para cozinha de uso pesado.",
    ],
    ficha: [
      ["Origem", "Rocha sedimentar. Os mais usados vêm de Portugal, França, Espanha e Turquia; há opções nacionais."],
      ["Calor", "Aguenta temperatura, mas não é para apoio de panela."],
      ["Manchas", "Mancha com ácidos e gordura. Precisa de impermeabilização."],
      ["Riscos", "Macio. Risca com areia e objetos metálicos."],
      ["Acabamentos", "Levigado (o mais usado), escovado e apicoado."],
      ["Espessura", "1,5 a 2 cm."],
      ["Preço", "Intermediário a alto, conforme a origem."],
    ],
    usos: {
      bom: [
        ["Banheiros", "Bancada, piso e parede em um tom só."],
        ["Pisos internos", "Salas e halls de pouco tráfego de areia."],
        ["Paredes e fachadas", "Acabamento escovado ou apicoado."],
      ],
      evitar: [
        ["Bancada de cozinha", "Limão, vinagre e gordura marcam."],
        ["Entrada de casa com muita areia", "A areia risca o levigado."],
      ],
    },
    escolher: {
      h2: "Como escolher o limestone",
      ps: [
        "Veja a chapa com luz natural. Os tons bege mudam bastante entre manhã e noite.",
        "Prefira acabamento levigado ou escovado. O polido mostra marcas de uso muito rápido.",
      ],
    },
    cuidados: [
      "Use só detergente neutro e capacho nas entradas para segurar areia.",
      "Impermeabilize a cada um ou dois anos, principalmente em banheiro.",
    ],
    comparar: {
      h2: "Limestone ou travertino?",
      ps: [
        "Os dois são calcários claros, com os mesmos cuidados. O limestone é liso e uniforme. O travertino tem poros e listras.",
        "Para um ambiente minimalista, limestone. Para um toque mais rústico, travertino.",
      ],
    },
    faq: [
      ["Limestone é a mesma coisa que mármore?", "Não. O mármore é calcário que passou por calor e pressão e ficou cristalino. O limestone é o calcário antes dessa transformação, mais fosco e poroso."],
      ["Limestone mancha?", "Sim, com ácidos e gordura. Com impermeabilização e limpeza rápida, o problema é bem controlado."],
      ["Posso usar limestone no box?", "Pode, com impermeabilização e limpeza com produtos neutros. Evite limpadores ácidos para calcário."],
    ],
    relacionados: ["travertino", "marmore", "quartzo"],
    servicos: ["bancada-banheiro", "pisos", "revestimentos"],
  },
  {
    slug: "nanoglass",
    nome: "Nanoglass",
    resumo: "Pedra industrializada de base vítrea com visual de mármore branco. Brilho intenso e boa resistência a manchas.",
    title: "Nanoglass em Campinas: pedra de vidro branca e brilhante",
    meta: "Nanoglass em Campinas: pedra industrializada de base de vidro, branca e brilhante. Diferença para marmoglass, resistência, cuidados e onde usar.",
    h1: "Nanoglass em Campinas",
    lead: "A bancada mais branca e brilhante do estoque. Base de vidro, cor uniforme e boa resistência a manchas.",
    imgAlt: "Nanoglass branco liso e brilhante",
    credito: null,
    legenda: "Nanoglass branco: superfície lisa, sem veios e com brilho de vidro.",
    oQueE: [
      "Nanoglass é uma placa industrializada feita a partir de vidro e minerais, fundidos e cristalizados em alta temperatura. O resultado é uma superfície branca intensa, muito brilhante e sem poros.",
      "Ele é a evolução do marmoglass: tem mais vidro na composição, é mais duro e mancha menos. Por isso aguenta bancada de cozinha e banheiro com mais tranquilidade.",
      "O ponto de atenção é o brilho. Riscos finos aparecem mais em superfícies tão lisas, e panela quente direto deve ser evitada.",
    ],
    ficha: [
      ["Origem", "Industrializado, em geral importado da China."],
      ["Calor", "Evite panela quente direto. Use descanso."],
      ["Manchas", "Resistente. Não precisa de impermeabilização."],
      ["Riscos", "Mais duro que o marmoglass, mas o brilho mostra riscos finos."],
      ["Cor", "Branco puro, sem veios ou com veios suaves."],
      ["Espessura", "1,8 a 2 cm."],
      ["Preço", "Acima do marmoglass, próximo do quartzo branco."],
    ],
    usos: {
      bom: [
        ["Banheiro e lavabo", "Branco total, com cuba esculpida ou de apoio."],
        ["Bancada de cozinha", "Com cuidado com calor e objetos pesados."],
        ["Pisos e paredes internas", "Brilho e reflexo de luz."],
      ],
      evitar: [
        ["Área externa", "O sol amarela e o calor pode trincar."],
        ["Apoio de panela quente", "Use sempre descanso."],
      ],
    },
    escolher: {
      h2: "Nanoglass ou marmoglass?",
      ps: [
        "Os dois são brancos e industrializados. O nanoglass tem mais vidro, é mais resistente e mancha menos. O marmoglass é mais barato.",
        "Para cozinha, o nanoglass é a escolha mais segura entre os dois. Para parede e banheiro de pouco uso, o marmoglass atende.",
      ],
    },
    cuidados: [
      "Limpeza com detergente neutro e pano macio. Esponja abrasiva tira o brilho.",
      "Use tábua de corte e descanso de panela.",
    ],
    comparar: {
      h2: "Nanoglass ou quartzo branco?",
      ps: [
        "O nanoglass é mais branco e mais brilhante. O quartzo branco tem mais opções de acabamento, inclusive fosco, e mais fabricantes.",
        "Os dois pedem cuidado com calor. Se o objetivo é o branco mais puro possível, nanoglass.",
      ],
    },
    faq: [
      ["Nanoglass mancha?", "Muito pouco. A superfície não tem poros e não precisa de impermeabilização."],
      ["Nanoglass amarela?", "Em área interna, não. No sol direto, pode amarelar com o tempo."],
      ["Nanoglass risca?", "Resiste bem, mas o brilho intenso deixa riscos finos mais visíveis. Tábua de corte evita o problema."],
    ],
    relacionados: ["marmoglass", "quartzo", "marmore"],
    servicos: ["bancada-banheiro", "bancadas-cozinha", "pisos"],
  },
  {
    slug: "marmoglass",
    nome: "Marmoglass",
    resumo: "Pedra industrializada branca, mais barata que o nanoglass. Boa para banheiro, parede e piso interno.",
    title: "Marmoglass em Campinas: o que é e onde usar",
    meta: "Marmoglass em Campinas: pedra industrializada branca com bom preço. Diferença para nanoglass, cuidados com manchas e calor e onde vale a pena usar.",
    h1: "Marmoglass em Campinas",
    lead: "Pedra industrializada branca com preço menor que o nanoglass. Vai bem em banheiro, parede e piso interno.",
    imgAlt: "Marmoglass branco liso com brilho intenso",
    credito: null,
    legenda: "Marmoglass branco, liso e brilhante, sem veios.",
    oQueE: [
      "Marmoglass é uma placa industrializada feita de pó de mármore, vidro e resina. Tem cor branca uniforme e superfície brilhante, com visual parecido com mármore branco liso.",
      "Foi a primeira geração das pedras brancas industrializadas. Custa menos que o nanoglass, mas tem menos vidro na composição, o que o deixa mais macio e um pouco mais sensível a manchas e calor.",
      "Em banheiros, lavabos, paredes e pisos internos, entrega o branco limpo com bom custo.",
    ],
    ficha: [
      ["Origem", "Industrializado, em geral importado."],
      ["Calor", "Sensível. Nada de panela quente."],
      ["Manchas", "Pode manchar com produtos fortes e corantes."],
      ["Riscos", "Mais macio que nanoglass e quartzo."],
      ["Cor", "Branco uniforme."],
      ["Espessura", "1,8 a 2 cm."],
      ["Preço", "O mais barato entre os brancos industrializados."],
    ],
    usos: {
      bom: [
        ["Banheiro e lavabo", "Bancada branca com bom custo."],
        ["Paredes e nichos", "Uso leve, sem impacto."],
        ["Soleiras e peitoris internos", "Branco que combina com porcelanato claro."],
      ],
      evitar: [
        ["Bancada de cozinha", "Calor, corantes e facas desgastam a superfície."],
        ["Área externa", "Amarela com o sol."],
      ],
    },
    escolher: {
      h2: "Quando o marmoglass vale a pena",
      ps: [
        "Em banheiros secundários, lavabos e paredes, onde o branco é o que importa e o uso é leve.",
        "Se a bancada vai para a cozinha, compare com nanoglass, quartzo ou granito branco.",
      ],
    },
    cuidados: [
      "Detergente neutro e pano macio. Evite água sanitária, removedor e tinta de cabelo em contato com a pedra.",
      "Seque respingos de maquiagem e esmalte logo.",
    ],
    comparar: {
      h2: "Marmoglass ou nanoglass?",
      ps: [
        "O nanoglass é mais resistente, mais duro e mais brilhante. O marmoglass é mais barato.",
        "Para cozinha, nanoglass. Para banheiro e parede, o marmoglass atende bem.",
      ],
    },
    faq: [
      ["Marmoglass serve para cozinha?", "Não é a melhor escolha. É mais sensível a calor, corantes e riscos. Prefira nanoglass, quartzo ou granito."],
      ["Marmoglass amarela?", "Pode amarelar com sol direto e com o tempo, por isso é indicado só para área interna."],
      ["Marmoglass é mármore?", "Não. É industrializado, feito com pó de mármore, vidro e resina."],
    ],
    relacionados: ["nanoglass", "quartzo", "marmore"],
    servicos: ["bancada-banheiro", "soleiras-peitoris", "revestimentos"],
  },
  {
    slug: "onix",
    nome: "Ônix",
    resumo: "Pedra translúcida que deixa a luz passar. Usada em painéis retroiluminados, lavabos e peças de destaque.",
    title: "Ônix em Campinas: painel iluminado e lavabo",
    meta: "Ônix em Campinas para painéis retroiluminados, lavabos e peças de destaque. Pedra translúcida e frágil: como usar, como iluminar e cuidados.",
    h1: "Ônix em Campinas",
    lead: "Pedra translúcida que brilha com luz por trás. Usada em painéis, lavabos, bares e peças que são o destaque do ambiente.",
    imgAlt: "Ônix com veios translúcidos em tons de âmbar e mel",
    credito: null,
    legenda: "Ônix com veios em âmbar e mel, que ficam translúcidos com luz por trás.",
    oQueE: [
      "Ônix, na marmoraria, é uma pedra calcária cristalina formada em cavernas e fontes, em camadas finas que dão listras e faixas de cor. O que a torna especial é a translucidez: com luz por trás, a pedra inteira acende.",
      "Os tons vão do mel ao verde, do branco ao rosa. Painéis retroiluminados de ônix são usados em lavabos, bares, recepções e cabeceiras.",
      "É uma pedra frágil e cara. Quebra com mais facilidade, risca e mancha como mármore. Por isso vai em lugares de pouco uso e quase sempre recebe uma tela ou resina no verso para reforço.",
    ],
    ficha: [
      ["Origem", "Calcário cristalino. Irã, Paquistão, México e Turquia são grandes fornecedores."],
      ["Translucidez", "Deixa passar luz em espessuras de até 2 cm."],
      ["Manchas", "Mancha com ácidos, como mármore."],
      ["Riscos", "Macio. Risca com facilidade."],
      ["Resistência", "Frágil. As chapas vêm reforçadas com tela e resina no verso."],
      ["Acabamentos", "Polido, para valorizar a transparência."],
      ["Preço", "Entre as pedras mais caras."],
    ],
    usos: {
      bom: [
        ["Painéis retroiluminados", "Parede de lavabo, bar, cabeceira ou recepção."],
        ["Bancada de lavabo", "Com luz por baixo da cuba ou do tampo."],
        ["Peças decorativas", "Tampos de mesa lateral, luminárias e nichos."],
      ],
      evitar: [
        ["Cozinha e banheiro de uso diário", "Mancha e risca."],
        ["Piso", "Não aguenta tráfego."],
      ],
    },
    escolher: {
      h2: "Como planejar um painel de ônix",
      ps: [
        "A luz precisa ser uniforme. Fitas de LED com distância certa da pedra evitam pontos mais claros.",
        "Planeje acesso para manutenção da iluminação, com moldura removível ou painel destacável.",
        "Veja a chapa acesa antes de comprar. O desenho muda muito com a luz por trás.",
      ],
    },
    cuidados: [
      "Limpe só com pano macio e detergente neutro.",
      "Evite água parada e produtos de limpeza em spray direto na pedra.",
    ],
    comparar: {
      h2: "Ônix ou quartzito translúcido?",
      ps: [
        "Alguns quartzitos, como o Cristallo, também deixam passar luz e são muito mais resistentes.",
        "O ônix tem cores mais intensas e mais translucidez. O quartzito translúcido aguenta uso de bancada.",
      ],
    },
    faq: [
      ["Ônix é muito frágil?", "É mais frágil que mármore. Por isso as chapas recebem reforço no verso e são usadas em lugares de pouco impacto."],
      ["Qualquer ônix deixa passar luz?", "A maioria sim, em espessuras de até 2 cm. Tons claros acendem mais que os escuros."],
      ["Ônix pode ir na bancada do banheiro?", "Em lavabo, com cuidado. Em banheiro de uso diário, a pedra mancha e risca."],
    ],
    relacionados: ["marmore", "quartzito", "travertino"],
    servicos: ["revestimentos", "bancada-banheiro", "mesas"],
  },
  {
    slug: "basaltina",
    nome: "Basaltina",
    resumo: "Pedra vulcânica cinza de textura fosca. Usada em pisos, revestimentos e bordas de piscina.",
    title: "Basaltina em Campinas: piso, fachada e piscina",
    meta: "Basaltina em Campinas: pedra vulcânica cinza e fosca para pisos externos, fachadas e bordas de piscina. Acabamentos, cuidados e diferenças para o basalto.",
    h1: "Basaltina em Campinas",
    lead: "Pedra vulcânica cinza, fosca e uniforme. Dá um visual contemporâneo a pisos externos, fachadas e bordas de piscina.",
    imgAlt: "Basaltina cinza escura com superfície rústica",
    credito: null,
    legenda: "Basaltina cinza com superfície natural rústica, usada em pisos e bordas de piscina.",
    oQueE: [
      "Basaltina é uma pedra vulcânica de grão fino, cinza e fosca. O nome vem da Basaltina italiana, extraída em Bagnoregio desde 1925 e usada pelos romanos em estradas. No Brasil, o nome passou a ser usado também para basaltos cinza serrados e levigados.",
      "Ela tem um visual sóbrio, quase de concreto, que combina com arquitetura contemporânea. Os poros pequenos dão aderência natural, o que a torna boa para área externa.",
      "A basaltina italiana absorve mais água que o basalto comum. Perto de piscina, precisa de impermeabilização para não acumular manchas de limo e de sais.",
    ],
    ficha: [
      ["Origem", "Pedra vulcânica. A original é italiana (Bagnoregio). Basaltos semelhantes vêm do Sul do Brasil."],
      ["Calor", "Cinza médio, esquenta mais que pedras claras."],
      ["Aderência", "Boa no acabamento levigado ou escovado."],
      ["Manchas", "Pode manchar com limo e sais. Impermeabilize."],
      ["Acabamentos", "Levigado, escovado e flameado. Não aceita polimento."],
      ["Espessura", "2 a 3 cm em piso externo."],
      ["Preço", "Intermediário. A importada custa bem mais que o basalto nacional."],
    ],
    usos: {
      bom: [
        ["Piso externo", "Varanda, entrada e garagem."],
        ["Fachadas e muros", "Placas grandes com junta fina."],
        ["Bordas de piscina", "Com impermeabilização e em áreas com sombra parcial."],
      ],
      evitar: [
        ["Áreas de muito sol onde se anda descalço", "O cinza esquenta mais que São Tomé e travertino."],
      ],
    },
    escolher: {
      h2: "Basaltina ou basalto nacional?",
      ps: [
        "A italiana tem textura mais fina e uniforme e custa mais. O basalto nacional é mais escuro e mais barato.",
        "Peça amostra no acabamento final (levigado ou escovado). A cor muda bastante entre os dois.",
      ],
    },
    cuidados: [
      "Lave com água e detergente neutro. Evite ácido muriático e cloro puro.",
      "Renove o impermeabilizante uma vez por ano em áreas molhadas.",
    ],
    comparar: {
      h2: "Basaltina ou São Tomé?",
      ps: [
        "A São Tomé é clara, esquenta pouco e é mais barata. A basaltina é cinza, sóbria e de visual moderno.",
        "Para borda de piscina ensolarada, São Tomé. Para fachada e piso contemporâneo, basaltina.",
      ],
    },
    faq: [
      ["Basaltina esquenta no sol?", "Esquenta mais que pedras claras, por ser cinza. Em borda de piscina com muito sol, considere São Tomé ou travertino."],
      ["Basaltina escorrega?", "No levigado e no escovado, tem boa aderência. Evite acabamento polido em área molhada."],
      ["Basaltina pode ser polida?", "Não. A pedra aceita só acabamentos foscos, como levigado, escovado e flameado."],
    ],
    relacionados: ["sao-tome", "miracema", "ardosia"],
    servicos: ["piscina", "pisos", "revestimentos"],
  },
  {
    slug: "miracema",
    nome: "Pedra Miracema",
    resumo: "Pedra rústica em tons de cinza, cortada em filetes ou placas. Comum em muros, fachadas e áreas externas.",
    title: "Pedra Miracema em Campinas: muro, fachada e piso",
    meta: "Pedra Miracema em Campinas para muros, fachadas, garagens e calçadas. Gnaisse cinza do RJ, barato e resistente: formatos, cores e cuidados.",
    h1: "Pedra Miracema em Campinas",
    lead: "Pedra cinza rústica, barata e resistente. Aparece em muros, fachadas, garagens e calçadas, em filetes, cacos ou placas.",
    imgAlt: "Pedra gnaisse cinza com faixas claras e escuras",
    credito: credito("James St. John", CC_BY, "https://www.flickr.com/photos/47445767@N05/16310656713"),
    legenda: "Gnaisse com faixas cinza, a mesma rocha da pedra Miracema. Foto ilustrativa da textura.",
    oQueE: [
      "Pedra Miracema é um gnaisse cinza extraído na região de Santo Antônio de Pádua e Miracema, no noroeste do Rio de Janeiro. A extração começou no fim dos anos 1950 e a região tem indicação geográfica registrada como Região Pedra Cinza desde 2012.",
      "É uma pedra dura, que se divide em placas de espessura irregular. Isso a torna barata e fácil de assentar, ótima para piso de garagem, calçada e revestimento de muro.",
      "A cor vai do cinza claro ao cinza escuro, com pontos brilhantes de mica. Há também a variação conhecida como olho de pombo, com pequenas manchas arredondadas.",
    ],
    ficha: [
      ["Origem", "Gnaisse de Santo Antônio de Pádua e Miracema (RJ)."],
      ["Calor", "Esquenta moderadamente. Os tons claros esquentam menos."],
      ["Aderência", "Boa no acabamento natural."],
      ["Manchas", "Pode escurecer com limo e óleo de carro. Impermeabilize."],
      ["Formatos", "Filetes, cacos, placas serradas (11,5x23, 23x23, 46x46 e outros) e lajotas."],
      ["Acabamentos", "Natural, serrado e levigado."],
      ["Preço", "Uma das pedras mais baratas para área externa."],
    ],
    usos: {
      bom: [
        ["Muros e fachadas", "Filetes e cacos com visual rústico."],
        ["Garagens e calçadas", "Resiste ao peso de carro."],
        ["Pisos externos", "Placas serradas com junta seca ou rejunte."],
      ],
      evitar: [
        ["Bancadas", "Superfície irregular e porosa."],
      ],
    },
    escolher: {
      h2: "Filete, caco ou placa?",
      ps: [
        "Filete: tiras finas assentadas em parede, com efeito de relevo. O uso mais comum em fachadas.",
        "Caco: pedaços irregulares, o piso mais barato para quintal.",
        "Placa serrada: peças retas e de espessura uniforme, para um visual mais limpo em garagem e calçada.",
      ],
    },
    cuidados: [
      "Lave com água e escova. Para óleo de carro, use desengraxante próprio para pedra.",
      "O impermeabilizante evita limo e mantém o cinza mais uniforme.",
    ],
    comparar: {
      h2: "Miracema ou São Tomé?",
      ps: [
        "A Miracema é cinza e muito resistente a peso. A São Tomé é clara e esquenta menos.",
        "Para garagem e muro, Miracema. Para borda de piscina, São Tomé.",
      ],
    },
    faq: [
      ["Pedra Miracema escorrega?", "No acabamento natural, não. O levigado fica mais liso e deve ser evitado em rampas."],
      ["Pedra Miracema mancha?", "Pode escurecer com limo e óleo. Impermeabilizante resolve na maioria dos casos."],
      ["Qual a diferença entre Miracema e pedra paduana?", "São nomes diferentes para a mesma pedra cinza da região de Santo Antônio de Pádua."],
    ],
    relacionados: ["sao-tome", "basaltina", "ardosia"],
    servicos: ["revestimentos", "pisos", "piscina"],
  },
];

// Quem é cada pedra no schema (about da página). Pedras com nome parecido ou da mesma família
// (quartzo e quartzito, Dekton e ultracompacta, nanoglass e marmoglass) precisam de uma descrição
// que diga o que a pedra NÃO é. sameAs só quando o item do Wikidata é a mesma coisa, não um parente.
const wd = (id) => `https://www.wikidata.org/wiki/${id}`;
const wp = (lang, titulo) => `https://${lang}.wikipedia.org/wiki/${titulo}`;
export const ENTIDADES = {
  granito: {
    distingue: "Rocha natural usada em bancada, escada e piso. Não é o granilite, que é piso de cimento com grãos de pedra.",
    sameAs: [wd("Q41177"), wp("pt", "Granito")],
  },
  quartzito: {
    distingue: "Rocha natural formada de arenito. Não é o quartzo de bancada, que é fabricado com resina.",
    sameAs: [wd("Q237883"), wp("pt", "Quartzito")],
  },
  marmore: {
    distingue: "Rocha natural que mancha com ácidos. Não é o marmoglass, que é uma pedra industrializada.",
    sameAs: [wd("Q40861"), wp("pt", "Mármore")],
  },
  quartzo: {
    nome: "Quartzo industrializado",
    apelidos: ["Quartzo para bancada", "Pedra de quartzo", "Quartzo composto"],
    distingue: "Placa fabricada com quartzo moído e resina. Não é o quartzito, que é rocha natural, nem uma marca: Silestone é uma das marcas.",
    sameAs: [wd("Q5377800"), wp("en", "Engineered_stone")],
  },
  "superficie-ultracompacta": {
    nome: "Superfície ultracompacta",
    apelidos: ["Pedra sinterizada", "Superfície sinterizada"],
    distingue: "Categoria de placa queimada em alta temperatura, sem resina. Dekton, Neolith e Laminam são marcas dessa categoria.",
  },
  dekton: {
    tipo: "Brand",
    distingue: "Marca de superfície ultracompacta do grupo Cosentino. Não é o Silestone, que é a marca de quartzo do mesmo grupo.",
    sameAs: ["https://www.cosentino.com/dekton/"],
    familia: "superficie-ultracompacta",
  },
  silestone: {
    tipo: "Brand",
    distingue: "Marca de quartzo industrializado do grupo Cosentino. Leva resina, ao contrário do Dekton.",
    sameAs: ["https://www.cosentino.com/silestone/"],
    familia: "quartzo",
  },
  supernano: {
    apelidos: ["Super nano"],
    distingue: "Vidro cristalizado branco e liso, mais firme que o nanoglass. Não é quartzo.",
  },
  porcelanato: {
    distingue: "Placa cerâmica de grande formato que imita pedra. Não é pedra natural.",
    sameAs: [wd("Q2780343"), wp("pt", "Porcelanato")],
  },
  travertino: {
    distingue: "Pedra bege com poros naturais, vendida como mármore. Tem furinhos que o limestone não tem.",
    sameAs: [wd("Q187156"), wp("pt", "Travertino")],
  },
  "sao-tome": {
    distingue: "Quartzito de Minas Gerais em placas rústicas para área externa. Não tem relação com a ilha ou o país São Tomé.",
    sameAs: [wd("Q140632820"), wp("pt", "Pedra_São_Tomé")],
  },
  ardosia: {
    distingue: "Rocha cinza escura em placas finas, usada em piso, soleira e churrasqueira.",
    sameAs: [wd("Q207079"), wp("pt", "Ardósia")],
  },
  limestone: {
    apelidos: ["Calcário", "Pedra calcária"],
    distingue: "Nome comercial do calcário bege e liso. Diferente do travertino, não tem poros aparentes.",
    sameAs: [wd("Q23757"), wp("pt", "Calcário")],
  },
  nanoglass: {
    apelidos: ["Nano glass"],
    distingue: "Pedra industrializada de base de vidro, branca e brilhante. Custa mais que o marmoglass.",
  },
  marmoglass: {
    apelidos: ["Marmo glass"],
    distingue: "Pedra industrializada branca e mais barata. Apesar do nome, não é mármore.",
  },
  onix: {
    apelidos: ["Ônix mármore", "Onyx"],
    distingue: "Pedra translúcida de revestimento, que deixa a luz passar. Não é o ônix preto usado em joias.",
    sameAs: [wd("Q123702818"), wp("en", "Onyx_marble")],
  },
  basaltina: {
    distingue: "Pedra vulcânica cinza, fosca e de grão fino. O nome vem da basaltina italiana e no Brasil também é usado para basalto cinza serrado.",
  },
  miracema: {
    distingue: "Gnaisse cinza do estado do Rio de Janeiro, cortado em filetes ou placas rústicas.",
  },
};

// Dúvidas extras das pedras que estavam com a página curta (scripts/conteudo-extra.mjs)
for (const [slug, faq] of Object.entries(MATERIAIS_EXTRA)) {
  const m = MATERIAIS.find((x) => x.slug === slug);
  if (!m) throw new Error(`conteudo-extra.mjs: pedra inexistente ${slug}`);
  m.faq.push(...faq);
}
