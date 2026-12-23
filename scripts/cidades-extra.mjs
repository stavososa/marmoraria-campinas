// Seções extras das páginas de cidade e de bairro: trabalhos feitos, tipos de pedra, bairros, preço e conservação.
// Somadas aos dados de LUGARES (scripts/paginas.mjs) por local(). Cada cidade tem texto próprio:
// não copie frases de uma para outra trocando só o nome.

export const CIDADES_EXTRA = {
  valinhos: {
    pontos: {
      h2: "Lugares de Valinhos que mudam a obra da pedra",
      intro: "Conhecer a cidade evita surpresa no dia da entrega, e é isso que uma marmoraria em Valinhos precisa saber antes de sair com as peças.",
      itens: [
        ["Centro antigo e Vila Santana", "Valinhos nasceu em volta da antiga estação de trem. As casas mais velhas têm parede fora de esquadro e pia de mármore gasta, que trocamos por [granito](/pedras/granito/) com o corte ajustado no local."],
        ["Casas com pomar e horta", "Quem colhe fruta no quintal quer uma pia externa para lavar a colheita. Granito escuro aguenta terra, água e sol o dia inteiro na [bancada de varanda](/bancadas/varanda/)."],
        ["Dias de Festa do Figo e Expogoiaba", "Com a festa, o centro fica cheio. Quem chama a marmoraria em Valinhos nessa época tem medição e entrega marcadas para outra data ou para os bairros longe do movimento."],
        ["Condomínios perto da divisa com Campinas", "São os mais próximos da fábrica, e a marmoraria em Valinhos chega até eles rápido. Dá para ver a chapa de manhã e receber a equipe de medição no mesmo dia."],
      ],
    },
    contato: { h2: "Peça seu orçamento para a casa em Valinhos", p: "Diga se é condomínio ou chácara e quais ambientes entram. A conversa segue pelo WhatsApp." },
    galeria: {
      h2: "Obras entregues pela marmoraria em Valinhos",
      intro: "Casas de condomínio e chácaras que receberam peças da nossa fábrica.",
      itens: [
        ["area-gourmet-churrasqueira-granito", "Espaço gourmet em condomínio no Jardim Paiquerê", "Área gourmet com churrasqueira e bancada de granito escuro"],
        ["escada-granito-claro", "Escada de sobrado novo", "Escada revestida em granito claro"],
        ["bancada-banheiro-cuba-esculpida", "Suíte com cuba esculpida", "Bancada de banheiro com cuba esculpida na pedra"],
        ["bancada-cozinha-granito-preto", "Cozinha de casa térrea", "Bancada de cozinha em granito preto com cuba de inox"],
        ["bancada-travertino", "Lavabo em travertino perto do Country Club", "Bancada de lavabo em travertino bege"],
      ],
    },
    materiais: {
      h2: "Tipos de pedra para casa de condomínio",
      intro: "Na casa inteira, cada ambiente pede uma pedra diferente.",
      itens: [
        ["granito", "Cozinha, escada e churrasqueira. Resiste ao calor e ao uso de família grande."],
        ["sao-tome", "Borda de piscina e calçada, com superfície que não queima o pé."],
        ["travertino", "Lavabo e parede com tom bege, que combina com casas de estilo rústico."],
      ],
    },
    regioes: {
      h2: "Até onde vai a nossa marmoraria em Valinhos",
      ps: [
        "Quem procura marmoraria em Valinhos costuma morar em condomínio, mas também atendemos o centro e as chácaras da parte alta da cidade.",
      ],
      ul: [
        "Centro e Vila Santana",
        "Jardim Paiquerê e Country Club",
        "Condomínios da estrada Valinhos x Vinhedo",
        "Chácaras da Serra dos Cocais",
        "Macuco e Jardim Ribeiro",
      ],
    },
    preco: {
      h2: "O que muda o preço da casa inteira",
      intro: "Projeto grande tem conta diferente de troca de uma pia só.",
      itens: [
        ["Pedido único", "Fechar todos os ambientes juntos ajuda a aproveitar melhor as chapas."],
        ["Área externa", "Borda de piscina e degraus pedem acabamento antiderrapante."],
        ["Escada", "Cada degrau tem piso e espelho, e a quantidade pesa no valor."],
        ["Acesso", "Chácara com estrada de terra pode pedir veículo menor."],
      ],
    },
    cuidados: {
      h2: "Pedra de área externa precisa de atenção",
      ps: [
        "Na borda da piscina, o cloro e o sol desgastam a impermeabilização mais rápido. Refazer a cada ano mantém a pedra bonita.",
        "Na churrasqueira, limpe a gordura logo depois do uso, com água morna e detergente neutro.",
      ],
    },
  },

  vinhedo: {
    pontos: {
      h2: "O que a história de Vinhedo muda na escolha da pedra",
      intro: "Da antiga Rocinha às casas de condomínio, a marmoraria em Vinhedo recebe pedidos que quase não aparecem nas vizinhas.",
      itens: [
        ["Adega e cantinho do vinho", "Vinhedo faz parte do Circuito das Frutas, e muita casa tem adega ou bancada para servir vinho. Vinho mancha o [mármore](/pedras/marmore/). Ali vale mais o [quartzito](/pedras/quartzito/) ou um granito."],
        ["Centro da antiga Rocinha", "A cidade já se chamou Rocinha. As casas mais antigas do centro pedem troca de pia e de soleira, com o corte ajustado à parede."],
        ["Acesso perto do Hopi Hari", "O parque fica na beira da Bandeirantes. Em feriado e fim de semana o trânsito cresce, então a marmoraria em Vinhedo leva as entregas grandes em dia útil."],
        ["Condomínios da Estrada da Boiada", "Terrenos grandes e casas com pé direito alto. [Painel de pedra](/paineis/) na sala e escada com veio contínuo pedem chapa escolhida na marmoraria em Vinhedo junto com o arquiteto."],
      ],
    },
    contato: { h2: "Fale com a marmoraria em Vinhedo sobre o seu projeto", p: "Se tiver projeto de arquiteto, mande o PDF pelo WhatsApp depois de enviar o formulário." },
    galeria: {
      h2: "Peças da nossa marmoraria em Vinhedo",
      intro: "Projetos com arquiteto, onde o desenho da pedra conta tanto quanto a medida.",
      itens: [
        ["ilha-cozinha-branca-cascata", "Ilha em cascata com veios casados", "Ilha de cozinha em pedra branca com laterais em cascata"],
        ["bancada-marmore-calacatta-dourado", "Lavabo em mármore de veio dourado", "Bancada de lavabo em mármore branco com veios dourados"],
        ["bancada-granito-preto-veios", "Bancada escura de área gourmet", "Bancada em granito preto com veios claros"],
        ["bancada-banheiro-cuba-esculpida", "Banheiro com cuba esculpida", "Bancada de banheiro com cuba esculpida na pedra"],
        ["bancada-travertino", "Travertino em casa de campo", "Bancada em travertino bege"],
      ],
    },
    materiais: {
      h2: "Pedras nobres que mais cortamos para Vinhedo",
      intro: "Aqui o pedido costuma ser pela beleza da chapa.",
      itens: [
        ["quartzito", "Visual de mármore com a dureza do granito. Favorito para ilhas."],
        ["marmore", "Para lavabo e parede, onde a pedra brilha sem sofrer com ácido."],
        ["onix", "Painel retroiluminado em sala ou adega, com luz passando pela pedra."],
        ["superficie-ultracompacta", "Chapa grande e fina, boa para bancada e revestimento iguais."],
        ["travertino", "Tom quente, que conversa com madeira e casas de campo."],
        ["limestone", "Bege claro e liso, usado em parede e piso de áreas internas."],
      ],
    },
    regioes: {
      h2: "Bairros e condomínios que a marmoraria em Vinhedo atende",
      ps: [
        "Conhecemos as regras de cada condomínio. Mandamos os dados da equipe antes e respeitamos os horários de obra.",
      ],
      ul: [
        "Centro e região da Festa da Uva",
        "Condomínios da Estrada da Boiada",
        "Vista Alegre e Pinheirinho",
        "Capela e região dos sítios",
      ],
    },
    preco: {
      h2: "Por que pedra nobre custa mais",
      intro: "O preço sobe por motivos que vale entender antes de escolher.",
      itens: [
        ["Chapa importada", "Mármore e quartzito de fora chegam com frete e câmbio no preço."],
        ["Veio casado", "Alinhar o desenho entre peças gasta mais pedra."],
        ["Meia-esquadria", "A borda que esconde a espessura pede mais horas de máquina."],
        ["Retroiluminação", "Ônix com luz por trás exige estrutura e LED próprios."],
      ],
    },
    cuidados: {
      h2: "Cuidado especial com mármore e quartzito",
      ps: [
        "Mármore mancha com limão, vinho e vinagre. Use descanso de copo e limpe na hora qualquer respingo.",
        "Quartzito aguenta mais, mas também precisa de impermeabilização. Pergunte qual produto usamos na sua peça.",
      ],
    },
  },

  paulinia: {
    pontos: {
      h2: "Paulínia além da refinaria: o que conta na hora da pedra",
      intro: "Alguns detalhes da cidade aparecem direto no pedido que chega à marmoraria em Paulínia.",
      itens: [
        ["Antigo distrito de Campinas", "Paulínia foi distrito de Campinas antes de virar cidade. As casas mais antigas do centro ainda têm pia de mármore que pede troca ou [polimento](/restauracao/polimento/)."],
        ["Chácaras perto do Rio Atibaia", "O rio corta o município, e perto dele a umidade é maior. Pedra impermeabilizada evita a mancha escura de água na borda e no piso."],
        ["Bairros perto das indústrias", "A poeira fina assenta rápido na área externa. Granito de tom médio disfarça melhor do que pedra branca."],
        ["Uniforme lavado em casa", "Muita família lava a roupa de trabalho da fábrica no tanque. [Bancada de lavanderia](/bancadas/lavanderia/) em granito aguenta esfregar e sabão forte."],
      ],
    },
    contato: { h2: "Quanto fica a pedra da sua casa em Paulínia?", p: "Liste as peças que precisa. Com fotos pelo WhatsApp, a estimativa sai no mesmo dia." },
    galeria: {
      h2: "Serviços prontos da marmoraria em Paulínia",
      intro: "Casas de família que trocaram a pedra ou ganharam área gourmet.",
      itens: [
        ["bancada-cozinha-granito-preto", "Cozinha em granito preto no João Aranha", "Bancada de cozinha em granito preto com cuba de inox"],
        ["area-gourmet-churrasqueira-granito", "Churrasqueira com bancada de granito", "Área gourmet com churrasqueira e bancada de granito escuro"],
        ["escada-granito-claro", "Escada de sobrado no Morumbi", "Escada revestida em granito claro"],
        ["bancada-banheiro-cuba-esculpida", "Banheiro reformado", "Bancada de banheiro com cuba esculpida na pedra"],
        ["bancada-granito-preto-veios", "Bancada de lavanderia", "Bancada em granito preto com veios claros"],
      ],
    },
    materiais: {
      h2: "Pedra boa e de preço justo",
      intro: "Em Paulínia, o pedido mais comum é pedra que dura muito.",
      itens: [
        ["granito", "Para cozinha, lavanderia e churrasqueira. Barato de manter."],
        ["miracema", "Calçada e quintal, porque é áspera e não escorrega."],
        ["quartzo", "Para quem quer cozinha clara e moderna, sem mancha."],
      ],
    },
    regioes: {
      h2: "Marmoraria em Paulínia para a cidade inteira",
      ps: [
        "Do centro aos bairros perto da Replan, nossa equipe chega pela Zeferino Vaz. A empresa que você contrata é a mesma que corta a pedra na fábrica.",
      ],
      ul: [
        "Centro e Jardim Planalto",
        "Morumbi e Nova Paulínia",
        "João Aranha e Betel",
        "Saltinho e região do Parque Brasil 500",
      ],
    },
    preco: {
      h2: "Como fica o valor em Paulínia",
      intro: "Na maioria das casas, o orçamento é mais simples do que parece.",
      itens: [
        ["Granito nacional", "É a opção mais barata e a que mais instalamos aqui."],
        ["Área de churrasqueira", "Bancada grande com pia pede chapa inteira."],
        ["Retirada da antiga", "Tirar a pedra velha entra no orçamento, separado."],
        ["Piso externo", "Miracema e São Tomé são cobradas por metro quadrado."],
      ],
    },
    cuidados: {
      h2: "Pedra que aguenta poeira e calor",
      ps: [
        "Em dias secos, a poeira gruda na pedra de área externa. Lave com água e vassoura macia, sem ácido.",
        "No granito da cozinha, um pano úmido e detergente neutro resolvem quase tudo.",
      ],
    },
  },

  indaiatuba: {
    pontos: {
      h2: "Helvetia, Itaici e outros cantos que a marmoraria em Indaiatuba conhece",
      intro: "Indaiatuba é mais espalhada do que parece. Cada região pede um jeito de entregar.",
      itens: [
        ["Helvetia", "Bairro rural fundado por imigrantes suíços, com chácaras e estradas de terra. Pedimos fotos do acesso e levamos as peças de área externa em [granito](/pedras/granito/) flameado."],
        ["Itaici", "Conhecido pela Vila Kostka, a casa de retiros dos jesuítas, tem casas grandes e terrenos amplos. Varanda e [área gourmet](/bancadas/gourmet/) aparecem muito nos orçamentos."],
        ["Rodovia Santos Dumont", "É o caminho da fábrica até a cidade. A marmoraria em Indaiatuba junta medições e instalações no mesmo dia para aproveitar a viagem."],
        ["Casas térreas ao longo do Parque Ecológico", "Sem escada no caminho, a ilha de [quartzito](/pedras/quartzito/) entra inteira, sem emenda."],
      ],
    },
    contato: { h2: "Sua casa nova em Indaiatuba: peça o valor", p: "Diga em que fase está a obra. Combinamos a medição para quando os armários estiverem prontos." },
    galeria: {
      h2: "Casas de Indaiatuba com pedra nossa",
      intro: "Obras novas, quase sempre com área gourmet e piscina.",
      itens: [
        ["area-gourmet-churrasqueira-granito", "Gourmet de casa térrea em condomínio", "Área gourmet com churrasqueira e bancada de granito escuro"],
        ["ilha-cozinha-branca-cascata", "Ilha branca em cozinha integrada", "Ilha de cozinha em pedra branca com laterais em cascata"],
        ["bancada-banheiro-cuba-esculpida", "Banheiro de casa nova", "Bancada de banheiro com cuba esculpida na pedra"],
        ["bancada-cozinha-granito-preto", "Cozinha em granito escuro", "Bancada de cozinha em granito preto com cuba de inox"],
        ["escada-granito-claro", "Escada interna em granito claro", "Escada revestida em granito claro"],
      ],
    },
    materiais: {
      h2: "Pedras que a marmoraria em Indaiatuba indica para casa nova",
      intro: "Quem está terminando a obra costuma escolher a casa toda de uma vez.",
      itens: [
        ["granito", "Cozinha e gourmet, onde a pedra trabalha pesado."],
        ["quartzito", "Ilha de destaque na cozinha integrada à sala."],
        ["porcelanato", "Bancada leve e fina, com visual de mármore e preço menor."],
        ["sao-tome", "Volta da piscina, que fica fresca mesmo no verão."],
        ["basaltina", "Piso externo cinza e firme, que combina com casa moderna."],
        ["nanoglass", "Branco total para banheiro, sem pontos ou veios."],
      ],
    },
    regioes: {
      h2: "Regiões atendidas pela marmoraria em Indaiatuba",
      ps: [
        "Atendemos os bairros planejados e os condomínios do lado do Parque Ecológico e da saída para Viracopos.",
      ],
      ul: [
        "Centro e Cidade Nova",
        "Jardim Pau Preto e Vila Suíça",
        "Condomínios da Rodovia Santos Dumont",
        "Itaici e Helvetia",
      ],
    },
    preco: {
      h2: "Orçamento de marmoraria em Indaiatuba para obra nova",
      intro: "Casa toda de uma vez tem vantagens no preço.",
      itens: [
        ["Projeto completo", "Medir tudo junto evita sobra de chapa."],
        ["Pedra misturada", "Usar granito na cozinha e quartzito só na ilha equilibra o custo."],
        ["Prazo", "Entrega casada com o marceneiro evita retrabalho e custo a mais."],
        ["Área de piscina", "Pedra antiderrapante custa por metro linear da borda."],
      ],
    },
    cuidados: {
      h2: "Primeiros cuidados na casa nova",
      ps: [
        "Depois da obra, a poeira de cimento fica na pedra. Limpe só com água e detergente neutro, nunca com removedor ácido.",
        "Em bancada de porcelanato, evite bater panela pesada na borda, que é a parte mais frágil.",
      ],
    },
  },

  sumare: {
    pontos: {
      h2: "Sumaré de bairro em bairro",
      intro: "A cidade cresceu em volta da Anhanguera, e a marmoraria em Sumaré encontra uma obra típica em cada parte.",
      itens: [
        ["Centro da antiga Rebouças", "Sumaré já se chamou Rebouças, nome da estação de trem que deu origem à cidade. As casas do centro são as mais antigas e as que mais trocam pia de mármore por [granito](/pedras/granito/)."],
        ["Nova Veneza", "O distrito fica longe do centro. A marmoraria em Sumaré junta as visitas de Nova Veneza no mesmo dia para não cobrar duas viagens."],
        ["Matão e Área Cura", "Bairros grandes, com muita casa ampliada aos poucos. Guardamos o nome da pedra da cozinha para repetir no banheiro quando chegar a vez dele."],
        ["Perto das fábricas da rodovia", "Muita família trabalha nas indústrias da Anhanguera e reforma a casa nas férias. Avise com antecedência e marcamos a instalação para esse período."],
      ],
    },
    contato: { h2: "Troca de pia em Sumaré: peça o valor", p: "Mande uma foto da pia atual e a medida aproximada. A resposta vem pelo WhatsApp." },
    galeria: {
      h2: "Trocas de pia feitas pela marmoraria em Sumaré",
      intro: "Casas antigas que ganharam pedra nova sem quebra-quebra.",
      itens: [
        ["bancada-cozinha-granito-preto", "Troca de pia no centro", "Bancada de cozinha em granito preto com cuba de inox"],
        ["bancada-granito-preto-veios", "Granito escuro em cozinha antiga", "Bancada em granito preto com veios claros"],
        ["bancada-banheiro-cuba-esculpida", "Banheiro reformado em Nova Veneza", "Bancada de banheiro com cuba esculpida na pedra"],
        ["escada-granito-claro", "Escada de sobrado no Picerno", "Escada revestida em granito claro"],
        ["area-gourmet-churrasqueira-granito", "Churrasqueira nova no quintal", "Área gourmet com churrasqueira e bancada de granito escuro"],
      ],
    },
    materiais: {
      h2: "Que pedra colocar na reforma",
      intro: "Na troca da pedra velha, a ideia é durar mais uns bons anos. É o que mais indicamos.",
      itens: [
        ["granito", "Substitui o mármore manchado com folga e custa pouco."],
        ["ardosia", "Piso de varanda e quintal, cinza e barato."],
        ["marmoglass", "Branco brilhante para banheiro, com preço acessível."],
      ],
    },
    regioes: {
      h2: "Bairros de Sumaré onde já trabalhamos",
      ps: [
        "A equipe vai da Anhanguera até os bairros mais afastados, com o mesmo frete.",
      ],
      ul: [
        "Centro e Jardim Picerno",
        "Nova Veneza",
        "Área Cura e Matão",
        "Maria Antônia e Parque Florely",
      ],
    },
    preco: {
      h2: "Quanto custa trocar a pedra com uma marmoraria em Sumaré",
      intro: "Na reforma, alguns itens aparecem que não existem em obra nova.",
      itens: [
        ["Retirada", "Tirar a pedra antiga e levar embora entra no valor."],
        ["Parede fora de esquadro", "Pede ajuste no corte, sem custo extra quando é pequeno."],
        ["Cuba nova", "Trocar a cuba junto com a pedra evita outro serviço depois."],
        ["Rodapé de pedra", "A faixa atrás da pia protege a parede e custa pouco."],
      ],
    },
    cuidados: {
      h2: "Para a pedra nova não ficar como a antiga",
      ps: [
        "A pia velha de mármore manchou porque o mármore absorve gordura e ácido. O granito sofre bem menos, mas ainda vale secar a bancada no fim do dia.",
        "Não use palha de aço. Ela risca o polimento e deixa a pedra opaca com o tempo.",
      ],
    },
  },

  hortolandia: {
    pontos: {
      h2: "Da antiga Jacuba aos conjuntos novos de Hortolândia",
      intro: "A história da cidade explica por que tanta gente aqui está trocando a primeira pedra do imóvel.",
      itens: [
        ["Jacuba e o horto da ferrovia", "Antes de virar Hortolândia, o lugar se chamava Jacuba. O nome novo veio do horto de eucaliptos da antiga ferrovia. As casas dessa época, perto do centro, pedem bancada nova com corte sob medida."],
        ["Prédios sem elevador", "Em muitos conjuntos, a bancada sobe pela escada. Por isso a de cozinha em L costuma vir em duas partes, com emenda no canto."],
        ["Jardim Amanda e as casas ampliadas", "Muita casa ganhou edícula ou churrasqueira no fundo. A [bancada de churrasqueira](/bancadas/churrasqueira/) em granito escuro é pedido frequente no bairro."],
        ["Empresas de tecnologia e novos moradores", "A cidade recebeu empresas de tecnologia, e muita gente veio morar perto do trabalho. Para quem acabou de chegar, a escolha da pedra é feita por fotos e vídeo."],
      ],
    },
    contato: { h2: "Chame a marmoraria em Hortolândia pelo WhatsApp", p: "Diga se é apartamento ou casa e quais peças quer trocar. Fotos ajudam a fechar o valor mais rápido." },
    galeria: {
      h2: "Apartamentos e casas atendidos em Hortolândia",
      intro: "Imóveis recém-entregues que trocaram inox e louça por granito.",
      itens: [
        ["bancada-cozinha-granito-preto", "Cozinha compacta de apartamento", "Bancada de cozinha em granito preto com cuba de inox"],
        ["bancada-banheiro-cuba-esculpida", "Banheiro com cuba esculpida", "Bancada de banheiro com cuba esculpida na pedra"],
        ["bancada-granito-preto-veios", "Lavanderia em granito escuro", "Bancada em granito preto com veios claros"],
        ["area-gourmet-churrasqueira-granito", "Churrasqueira de casa no Jardim Amanda", "Área gourmet com churrasqueira e bancada de granito escuro"],
        ["escada-granito-claro", "Escada de sobrado em loteamento novo", "Escada revestida em granito claro"],
      ],
    },
    materiais: {
      h2: "Opções de pedra para imóvel novo",
      intro: "Para apartamento, leveza e preço contam muito.",
      itens: [
        ["granito", "A escolha mais comum para cozinha, banheiro e tanque."],
        ["nanoglass", "Branco liso que deixa o banheiro pequeno mais claro."],
        ["porcelanato", "Visual de mármore com peça mais leve para subir no elevador."],
      ],
    },
    regioes: {
      h2: "Onde a marmoraria em Hortolândia atende",
      ps: [
        "Atendemos os conjuntos de apartamentos e os loteamentos de casas, perto da Bandeirantes e da Jornalista Francisco Aguirre Proença.",
      ],
      ul: [
        "Centro e Remanso Campineiro",
        "Jardim Amanda",
        "Rosolém e Jardim Santa Clara",
        "Parque Ortolândia e Vila Real",
      ],
    },
    preco: {
      h2: "O que conta no preço da marmoraria em Hortolândia",
      intro: "Peças pequenas, mas com detalhes que fazem diferença.",
      itens: [
        ["Tamanho da peça", "Bancada que cabe no elevador evita emenda."],
        ["Cuba", "Cuba de embutir custa menos que a esculpida na pedra."],
        ["Tanque", "Recorte para tanque entra como item separado."],
        ["Soleiras", "Várias peças pequenas saem da sobra da mesma chapa."],
      ],
    },
    cuidados: {
      h2: "Pedra fácil de cuidar no dia a dia",
      ps: [
        "Na cozinha pequena, a bancada é usada o tempo todo. Pano úmido e detergente neutro bastam.",
        "No tanque, sabão em pó e água sanitária podem manchar com o tempo. Enxágue a pedra depois de lavar roupa.",
      ],
    },
  },
  cambui: {
    contato: { h2: "Orçamento para o seu apartamento no Cambuí", p: "Diga o nome do prédio e o que quer trocar. Com fotos da cozinha e do elevador, já saímos com a primeira ideia de como a pedra vai subir." },
    pedras: {
      h2: "Pedras que mais vão para os apartamentos do Cambuí",
      intro: "Cozinha pequena e muito usada pede pedra que não dá trabalho. No lavabo, dá para ousar.",
      itens: [
        ["Granito escuro", "Troca mais pedida nas cozinhas antigas. Aguenta panela quente e quase não mancha."],
        ["Quartzito", "Para a cozinha aberta para a sala, com cara de mármore e mais resistência."],
        ["Mármore", "No lavabo e no banheiro, onde quase não tem ácido de cozinha."],
        ["Quartzo", "Cor clara e uniforme para quem quer a cozinha integrada sem veio."],
      ],
    },
    pontos: {
      h2: "Ruas, feiras e prédios que mudam a entrega no Cambuí",
      intro: "É um bairro de ruas movimentadas, e isso entra na conta do dia da entrega.",
      itens: [
        ["Rua Coronel Quirino e arredores", "Bares e restaurantes deixam a rua cheia à noite e no fim de semana. A entrega vai de manhã, em dia útil."],
        ["Centro de Convivência", "Nos dias de feira na praça, as ruas em volta ficam lotadas. Marcamos a instalação para outro dia."],
        ["Vaga para descarga", "Quase não tem lugar para parar. Pedimos ao prédio a vaga de carga e descarga antes de sair da fábrica."],
        ["Prédios de várias épocas", "Prédio antigo tem elevador pequeno, e prédio novo tem cozinha aberta. Cada um muda o jeito de levar a pedra."],
      ],
    },
    erros: {
      h2: "O que dá errado em obra de apartamento no Cambuí",
      intro: "Quase sempre é falta de medir o caminho até a cozinha.",
      itens: [
        ["Cortar sem medir o elevador", "A bancada chega inteira e não cabe na cabine. Por isso medimos o elevador na mesma visita da cozinha."],
        ["Esquecer a autorização do prédio", "Sem o aval do síndico, o içamento não acontece e a obra para. Pedimos a autorização antes de marcar a data."],
        ["Mármore na pia da cozinha", "Limão e vinagre marcam o mármore em pouco tempo. Na cozinha, o granito ou o quartzito duram mais."],
      ],
    },
    cuidados: {
      h2: "Pedra de apartamento em dia",
      ps: [
        "Em cozinha pequena, a bancada é usada o tempo todo. Pano úmido e detergente neutro bastam no dia a dia. Evite produto com cloro ou ácido, que tira o brilho.",
        "No lavabo de mármore, use descanso para frascos de perfume e de sabonete. O líquido parado deixa marca no polido.",
      ],
    },
    faqExtra: [
      ["Vocês fazem a obra se o prédio só libera o elevador de serviço por pouco tempo?", "Fazemos. As peças chegam numeradas e prontas para encaixar, e a subida leva pouco tempo. Combinamos o horário com a portaria."],
    ],
  },
  "nova-campinas": {
    contato: { h2: "Converse sobre a reforma da sua casa em Nova Campinas", p: "Conte quais ambientes entram na reforma e se já tem arquiteto. Marcamos a visita à fábrica para ver as chapas juntos." },
    pedras: {
      h2: "Pedras nobres para as casas de Nova Campinas",
      intro: "Casa ampla tem espaço para pedra de veio marcante. A escolha muda conforme o uso de cada ambiente.",
      itens: [
        ["Mármore", "Escada, lavabo e painel de sala, onde o veio aparece e o ácido quase não chega."],
        ["Quartzito", "Cozinha com ilha. Visual de mármore com resistência para o uso diário."],
        ["Ônix", "Lavabo e painel com luz por trás, para quem quer uma peça de destaque."],
        ["Granito", "Área de serviço e churrasqueira, onde a pedra trabalha pesado."],
      ],
    },
    pontos: {
      h2: "Casas antigas e reformas completas em Nova Campinas",
      intro: "É um bairro de casas, vizinho ao Cambuí, e a obra aqui tem outro ritmo.",
      itens: [
        ["Ruas arborizadas e casas recuadas", "Tem espaço para o caminhão parar na frente e levar a pedra pelo jardim, com proteção no gramado e no piso."],
        ["Casas construídas há décadas", "Muitas têm piso e escada de mármore antigo. Antes de trocar, vale ver se o polimento resolve."],
        ["Reforma completa com arquiteto", "É comum a obra parar a casa toda. Combinamos a pedra com o cronograma do arquiteto e entregamos por ambiente."],
        ["Mudança de uso da casa", "Casa de família que vira casa de dois. A cozinha encolhe e o lavabo ganha destaque, e a pedra acompanha."],
      ],
    },
    erros: {
      h2: "Erros que encarecem a reforma em Nova Campinas",
      intro: "Pedra nobre não pode ser cortada de novo, então cada erro custa caro.",
      itens: [
        ["Medir com a parede ainda torta", "Em casa antiga, a parede costuma estar fora de esquadro. Medimos depois do reboco novo."],
        ["Escolher a chapa só por foto", "Foto não mostra o tom real nem as falhas. Ver a chapa na fábrica evita surpresa."],
        ["Trocar o mármore que dava para salvar", "Risco e perda de brilho saem com polimento. Avaliamos antes de quebrar."],
      ],
    },
    cuidados: {
      h2: "Como manter o mármore da casa bonito",
      ps: [
        "Mármore pede pano úmido, detergente neutro e nada de ácido. Na escada, um capacho no começo segura a areia que risca o polido.",
        "Polimento de tempos em tempos devolve o brilho dos pontos mais usados, sem trocar a pedra.",
      ],
    },
    faqExtra: [
      ["Dá para casar a pedra nova com o mármore antigo da casa?", "Às vezes dá. Levamos uma amostra da pedra antiga à fábrica e procuramos uma chapa parecida. Quando não há, sugerimos uma pedra que combine sem tentar imitar."],
    ],
  },
  "barao-geraldo": {
    contato: { h2: "Peça o valor da pedra para o seu imóvel em Barão Geraldo", p: "Diga se o imóvel é seu, alugado ou para alugar. Com fotos, já mandamos a primeira estimativa pelo WhatsApp." },
    pedras: {
      h2: "Pedras que mais saem para Barão Geraldo",
      intro: "No distrito, a escolha costuma pesar mais a durabilidade do que o visual.",
      itens: [
        ["Granito escuro", "A pedra do imóvel de aluguel. Resiste ao uso de quem mora pouco tempo e quase não mancha."],
        ["Granito claro", "Para casa de família que quer a cozinha mais clara, com impermeabilização na entrega."],
        ["Quartzito", "Na ilha das casas reformadas e dos condomínios novos."],
        ["Pedra São Tomé", "Em quintal e borda de piscina das casas com área externa."],
      ],
    },
    pontos: {
      h2: "A Unicamp e o vaivém de moradores em Barão Geraldo",
      intro: "A Unicamp mudou o distrito, e isso aparece nos pedidos de pedra.",
      itens: [
        ["Casas perto da Unicamp", "Muita casa vira moradia de estudante. O dono quer pedra que aguente a troca de morador todo ano."],
        ["Saída do semestre", "Entre um contrato e outro, o imóvel fica vazio por pouco tempo. Marcamos a troca da bancada nesse intervalo."],
        ["Casas antigas do distrito", "Tem casa da época em que Barão ainda era cheio de chácaras. A pia antiga sai e a nova entra ajustada à parede."],
        ["Condomínios novos", "Casas de família com cozinha aberta e ilha, onde a pedra vira parte da sala."],
      ],
    },
    erros: {
      h2: "Erros comuns em imóvel de aluguel em Barão Geraldo",
      intro: "Escolher a pedra pensando só no primeiro morador sai caro depois.",
      itens: [
        ["Pedra clara sem proteção", "Café, óleo e molho mancham o granito claro sem impermeabilização. No aluguel, a pedra escura dá menos trabalho."],
        ["Bancada fina demais", "Na cozinha de república, a pedra fina trinca com batida de panela. A espessura certa evita troca antes da hora."],
        ["Deixar a troca para o meio do contrato", "Obra com morador dentro atrapalha os dois lados. O melhor é fazer na saída."],
      ],
    },
    cuidados: {
      h2: "Pedra que passa de um morador para o outro",
      ps: [
        "Na entrega do imóvel, deixe escrito como limpar a bancada: pano, detergente neutro e nada de palha de aço.",
        "Na troca de morador, vale olhar o rejunte da cuba e a vedação do frontão. Refazer o silicone custa pouco e evita infiltração no armário.",
      ],
    },
    faqExtra: [
      ["Vocês mandam fotos para o dono que mora em outra cidade?", "Mandamos. O dono acompanha a medição, a chapa e a instalação pelo WhatsApp, sem precisar vir a Campinas."],
    ],
  },
  sousas: {
    contato: { h2: "Pedra para a sua casa em Sousas: peça o orçamento", p: "Mande fotos da área externa e do acesso até a casa. Com isso, já indicamos a pedra e o veículo da entrega." },
    pedras: {
      h2: "Pedras que aguentam o tempo em Sousas",
      intro: "Área externa, sol, chuva e frio pedem pedra rústica ou escura.",
      itens: [
        ["Granito escuro", "Bancada de churrasqueira e varanda. Aguenta sol e quase não mancha com gordura."],
        ["Pedra São Tomé", "Borda de piscina e quintal. Esquenta pouco e não escorrega."],
        ["Basaltina", "Piso externo e borda de piscina com visual mais moderno."],
        ["Pedra Miracema", "Muros, fachadas e colunas com cara de casa de campo."],
      ],
    },
    pontos: {
      h2: "Rio, serra e morros: o que Sousas pede da obra",
      intro: "O distrito fica numa área de proteção ambiental, entre morros e o Rio Atibaia.",
      itens: [
        ["Beira do Rio Atibaia", "Perto do rio, a umidade é maior. Pedra externa vai impermeabilizada para não escurecer."],
        ["Morros e ruas com subida", "Muitas casas ficam no alto. Pedimos fotos do acesso para chegar com o veículo certo."],
        ["Frio e neblina no inverno", "É por isso que tanta casa tem lareira. A boca da lareira leva granito, que aguenta o calor."],
        ["Fim de semana cheio", "O distrito recebe muitos visitantes. As entregas grandes vão em dia útil."],
      ],
    },
    erros: {
      h2: "Erros de pedra externa que vemos em Sousas",
      intro: "Quase todos aparecem depois da primeira chuva forte.",
      itens: [
        ["Pedra polida na beira da piscina", "Fica lisa quando molha. Na área externa, o acabamento precisa ser rústico."],
        ["Capa de muro sem pingadeira", "A água escorre pela parede e deixa mancha escura. A pingadeira desvia a chuva."],
        ["Mármore na varanda", "Perde o brilho no sol e mancha com a chuva. Fora de casa, granito e pedra rústica duram mais."],
      ],
    },
    cuidados: {
      h2: "Como cuidar da pedra ao ar livre",
      ps: [
        "Lave a pedra externa com água e sabão neutro. Lavadora de alta pressão muito perto pode soltar o rejunte.",
        "Folha e musgo mancham a pedra clara. Varrer com frequência e impermeabilizar de tempos em tempos resolve.",
      ],
    },
    faqExtra: [
      ["Vocês atendem casas em estrada de terra?", "Atendemos. Em dia de chuva, remarcamos a entrega para não atolar o caminhão nem arriscar a pedra."],
    ],
  },
  "alphaville-campinas": {
    contato: { h2: "Orçamento para a sua casa no Alphaville Campinas", p: "Mande o projeto ou as fotos dos ambientes. Se tiver arquiteto, colocamos ele na conversa desde o começo." },
    pedras: {
      h2: "Pedras dos projetos que fazemos no Alphaville",
      intro: "Casa grande, com projeto, pede pedra escolhida junto com o arquiteto.",
      itens: [
        ["Quartzito", "Ilha com cascata e bancada principal, com veio que segue de uma peça para a outra."],
        ["Ultracompacta", "Bancada fina e resistente, para cozinha de linhas retas e área gourmet."],
        ["Mármore", "Lavabo, painel e escada, onde a pedra é muito vista."],
        ["Granito escuro", "Churrasqueira e área de serviço, onde o uso é pesado."],
      ],
    },
    pontos: {
      h2: "Regras e projetos que guiam a obra no Alphaville",
      intro: "Condomínio fechado tem regras que mudam o ritmo da obra.",
      itens: [
        ["Regulamento de obra", "Horário, caçamba e entrada de caminhão seguem o regulamento. Lemos o documento antes de marcar a data."],
        ["Casas com projeto assinado", "A pedra entra no cronograma do arquiteto e da marcenaria, não no improviso."],
        ["Lotes grandes", "Casa grande tem peça grande. Planejamos o caminho da ilha até a cozinha antes de sair da fábrica."],
        ["Área de lazer completa", "Piscina, churrasqueira e varanda pedem pedra que aguente sol e água."],
      ],
    },
    erros: {
      h2: "O que atrasa a pedra em casa de condomínio",
      intro: "Quase sempre é falta de combinar antes com a portaria e com a marcenaria.",
      itens: [
        ["Chegar sem cadastro", "Sem o nome da equipe na portaria, o caminhão volta. O cadastro vai antes da primeira visita."],
        ["Medir antes da marcenaria", "Bancada medida sem os armários prontos não encaixa. Medimos sobre o móvel instalado."],
        ["Ilha grande sem caminho", "A peça inteira precisa passar pela porta e pelo corredor. Conferimos o caminho na medição."],
      ],
    },
    cuidados: {
      h2: "Cuidado com cada pedra da casa",
      ps: [
        "Casa com várias pedras tem vários cuidados. Na entrega, deixamos escrito o que vale para cada ambiente.",
        "Quartzito e mármore pedem impermeabilização de tempos em tempos. A ultracompacta quase não pede manutenção.",
      ],
    },
    faqExtra: [
      ["Vocês seguem o regulamento de obra do condomínio?", "Seguimos. Pedimos o regulamento antes da primeira visita e marcamos tudo dentro do horário permitido."],
    ],
  },
  "swiss-park": {
    contato: { h2: "Peça o valor da pedra para o seu sobrado no Swiss Park", p: "Diga se a casa é nova ou em reforma e quais ambientes entram. A conversa segue pelo WhatsApp." },
    pedras: {
      h2: "Pedras mais pedidas no Swiss Park",
      intro: "Sobrado tem escada, cozinha e área de lazer, e cada uma pede uma pedra.",
      itens: [
        ["Granito", "Escada e cozinha, onde a pedra aguenta o uso de todo dia."],
        ["Mármore", "Escada de sala e lavabo, para quem quer o veio à vista."],
        ["Quartzo", "Bancada de cozinha clara, de cor uniforme."],
        ["Pedra São Tomé", "Borda de piscina e quintal."],
      ],
    },
    pontos: {
      h2: "Bairro planejado, sobrados e casas recém-entregues",
      intro: "É um bairro planejado, de condomínios de casas, e isso muda o tipo de obra.",
      itens: [
        ["Casas entregues com acabamento padrão", "Muita gente troca a bancada da construtora logo depois da mudança. Fazemos a troca sem estragar o armário."],
        ["Sobrados", "Quase toda casa tem escada. É a peça que mais pede cuidado na medição."],
        ["Condomínios com regras próprias", "Cada condomínio tem o seu horário e o seu cadastro. Conferimos antes de marcar."],
        ["Quintal e piscina", "Muitas casas ganham área de lazer depois de prontas, e a pedra combina com a da cozinha."],
      ],
    },
    erros: {
      h2: "Erros comuns na escada do sobrado",
      intro: "A escada é a peça em que um erro pequeno mais aparece.",
      itens: [
        ["Medir antes da cura do concreto", "O concreto ainda mexe. A medida só vale depois da estrutura curada."],
        ["Todos os degraus iguais", "Quase nunca são. Cada degrau é medido e cortado sozinho."],
        ["Pedra polida sem proteção", "Em escada, o polido escorrega com meia. Uma faixa antiderrapante na ponta resolve."],
      ],
    },
    cuidados: {
      h2: "Escada e cozinha em dia",
      ps: [
        "Na escada, varrer antes de passar pano tira a areia que risca a pedra. Use pano úmido e detergente neutro.",
        "Na cozinha, limpe gordura e café logo. Granito escuro esconde mais, mas a limpeza continua valendo.",
      ],
    },
    faqExtra: [
      ["Dá para trocar a bancada que veio com a casa?", "Dá. Retiramos a bancada da construtora com cuidado e instalamos a nova no mesmo armário, quando ele está em bom estado."],
    ],
  },
  taquaral: {
    contato: { h2: "Orçamento para a reforma no Taquaral", p: "Mande fotos da cozinha, do banheiro ou da escada. O valor vem por peça, e você escolhe o que fazer primeiro." },
    pedras: {
      h2: "Pedras para as reformas do Taquaral",
      intro: "Reforma por etapas pede pedra fácil de achar de novo mais tarde.",
      itens: [
        ["Granito", "O mais pedido na troca de bancada. Fácil de repetir quando chega a vez do banheiro."],
        ["Quartzito", "Para a cozinha aberta da casa reformada."],
        ["Mármore", "Escada de sobrado e lavabo."],
        ["Quartzo", "Cozinha clara e moderna, de cor uniforme."],
      ],
    },
    pontos: {
      h2: "A lagoa e as casas antigas do Taquaral",
      intro: "A Lagoa do Taquaral está no centro do bairro, e a rotina dela entra na agenda da obra.",
      itens: [
        ["Parque Portugal", "Em volta da lagoa ficam a Concha Acústica e o Planetário. No fim de semana, as ruas perto do parque enchem, e a entrega vai em dia útil."],
        ["Casas térreas antigas", "Muitas foram construídas há décadas e ganham cozinha aberta na reforma."],
        ["Sobrados com escada de granitina", "É comum a troca por granito ou mármore, com degrau medido um a um."],
        ["Prédios do bairro", "Na troca de bancada, conferimos elevador e áreas comuns antes do corte."],
      ],
    },
    erros: {
      h2: "Erros de reforma que vemos no Taquaral",
      intro: "Reforma por partes tem armadilhas próprias.",
      itens: [
        ["Não anotar o nome da pedra", "Anos depois, ninguém lembra qual era. Guardamos o nome da chapa para repetir no próximo ambiente."],
        ["Trocar o piso depois da bancada", "O piso novo muda a altura e a soleira não fecha. O melhor é trocar o piso antes."],
        ["Bancada nova em armário velho", "Armário cedendo trinca a pedra nova. Conferimos a base na medição."],
      ],
    },
    cuidados: {
      h2: "Como manter a pedra da reforma",
      ps: [
        "Limpe com pano úmido e detergente neutro. Evite palha de aço, que tira o brilho do polido.",
        "Na escada de mármore, um capacho no começo segura a areia. Polimento de tempos em tempos devolve o brilho dos degraus mais usados.",
      ],
    },
    faqExtra: [
      ["Dá para fazer a reforma por partes?", "Dá. Fazemos a cozinha agora e o banheiro depois, com a mesma pedra, e guardamos o nome da chapa para você."],
    ],
  },
};
