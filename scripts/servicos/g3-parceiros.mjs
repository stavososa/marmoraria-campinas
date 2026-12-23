// Páginas comerciais para quem compra ou especifica pedra em nome do cliente: imobiliárias, planejados,
// construtoras, engenheiros e arquitetos. Filhas do hub /comercial/ (slug "empresas").
// Cada parceiro tem uma dor diferente (imóvel parado, encaixe no móvel, cronograma, detalhe técnico, projeto),
// e o texto, os títulos e as dúvidas saem dela.

const base = (o) => ({
  pai: "empresas",
  img: "fabrica-corte-de-pedra-campinas",
  imgAlt: "Fábrica da marmoraria cortando chapa de pedra em Campinas",
  formOpcao: "Outro",
  relacionados: ["bancadas", "instalacao", "empresas"],
  ...o,
});

export default [
  base({
    slug: "comercial-imobiliarias",
    url: "/comercial/imobiliarias/",
    nome: "Imobiliárias e reforma para vender ou alugar",
    resumo: "Bancadas e pias para valorizar imóvel de venda ou locação, com prazo curto e orçamento fechado.",
    title: "Marmoraria para Imobiliárias em Campinas | Venda e Aluguel",
    meta: "Bancada, pia e soleira em pedra para imóveis à venda ou para alugar em Campinas. Orçamento fechado, prazo no contrato e nota fiscal para imobiliárias.",
    h1: "Marmoraria para imobiliárias e imóveis à venda ou para alugar",
    eyebrow: "Comercial · Imobiliárias",
    lead: "Cada semana de imóvel parado é aluguel e condomínio perdidos. Trocamos bancadas e pias com prazo combinado em contrato, para o imóvel voltar ao mercado logo.",
    whats: "Olá! Sou de imobiliária e quero orçamento de pedra para um imóvel.",
    relacionados: ["restauracao", "bancada-granito", "soleiras-peitoris"],
    intro: {
      h2: "Pedra que faz o imóvel parecer mais valioso sem estourar a reforma",
      ps: [
        "Na visita, a cozinha e o banheiro são os cômodos mais olhados. Bancada manchada ou pia trincada passam a ideia de imóvel mal cuidado, mesmo com o resto em ordem. Trocar só essas peças costuma ser a reforma mais simples para anunciar melhor.",
        "Nem sempre precisa trocar. Mancha leve e pedra sem brilho muitas vezes saem com [polimento e remoção de manchas](/restauracao/), por menos do que uma bancada nova. Olhamos as fotos e dizemos qual é o caso antes de orçar.",
        "Quando a troca vale, indicamos pedra que aguenta inquilino, porque quem aluga não cuida como dono. [Granito](/pedras/granito/) escuro e [quartzo](/pedras/quartzo/) claro seguram bem o uso e passam na vistoria de saída sem susto.",
      ],
    },
    opcoes: {
      h2: "O que mais trocamos em imóvel de venda ou aluguel",
      intro: "Peças pequenas que mudam a primeira impressão de quem visita.",
      itens: [
        ["Bancada de cozinha", "Troca da pia antiga por [granito](/bancadas/granito/), com cuba nova e retirada da pedra velha no mesmo dia."],
        ["Bancada de banheiro e lavabo", "Poucos metros de pedra que deixam o banheiro com cara de reformado."],
        ["Soleiras e peitoris", "[Soleira](/soleira/) lascada e peitoril manchado aparecem nas fotos do anúncio. A troca é rápida."],
        ["Lote de imóveis", "Várias unidades com a mesma pedra, preço fechado e calendário programado."],
      ],
    },
    pedras: {
      h2: "Pedras para venda e locação",
      intro: "O equilíbrio entre visual, custo e o trabalho de manter.",
      itens: [
        ["Granito", "O mais acessível e resistente para imóvel de aluguel."],
        ["Quartzo", "Cor uniforme e visual atual para imóvel à venda."],
        ["Quartzito", "Visual de mármore para imóvel de padrão mais alto."],
      ],
    },
    preco: {
      h2: "O que entra no orçamento do proprietário",
      intro: "A proposta sai pronta para a imobiliária encaminhar ao dono do imóvel.",
      itens: [
        ["Pedra e espessura", "Escolhidas pela faixa de preço do imóvel, para a reforma se pagar no anúncio."],
        ["Peças e recortes", "Cuba, furo de torneira e acabamento de borda, cada um em uma linha."],
        ["Retirada da peça antiga", "Quando o imóvel já tem bancada, a remoção e o descarte vêm no valor."],
        ["Número de unidades", "Para lotes, a condição fica combinada no contrato."],
      ],
    },
    etapas: {
      h2: "Do pedido da imobiliária ao imóvel pronto para fotos",
      itens: [
        ["Orçamento", "Por fotos e medidas, ou visita com a chave"],
        ["Aprovação do proprietário", "Proposta pronta para enviar a ele"],
        ["Corte", "Peças prontas na fábrica"],
        ["Instalação", "Em data combinada, com limpeza"],
      ],
    },
    cuidados: {
      h2: "Orientação para o inquilino",
      ps: [
        "Deixamos um guia curto de uso para ficar no imóvel: limpeza com detergente neutro, apoio para panela quente e cuidado com limão e vinagre. Isso evita discussão na vistoria de saída.",
      ],
    },
    quando: {
      h2: "Quando chamar para o imóvel",
      itens: [
        ["Imóvel desocupado", "É o melhor momento para trocar sem atrapalhar ninguém."],
        ["Antes das fotos do anúncio", "Pedra nova ou restaurada melhora a primeira impressão."],
        ["Vistoria com defeitos", "Peça manchada ou trincada apontada na saída do inquilino."],
      ],
    },
    preparar: {
      h2: "O que mandar para orçar o imóvel",
      itens: [
        ["Endereço e acesso", "Quem entrega a chave e em que horário dá para entrar."],
        ["Fotos e medidas", "Bastam para a estimativa inicial."],
        ["Autorização do proprietário", "Quando a imobiliária contrata em nome dele."],
      ],
    },
    faq: [
      ["A imobiliária pode contratar em nome do proprietário?", "Pode, com a autorização dele. A proposta e a nota fiscal saem no nome de quem for pagar, e o contrato registra quem aprovou."],
      ["Vocês entregam rápido para imóvel desocupado?", "O prazo de cada obra vai em contrato, com data de medição e de instalação. Prometemos só o que cumprimos."],
      ["Dá para atender vários imóveis?", "Dá. Combinamos pedra, preço e calendário para o lote inteiro."],
      ["Vale mais restaurar ou trocar?", "Depende do estado da pedra. Mancha leve e falta de brilho costumam sair com restauração. Trinca grande e pedra muito gasta pedem troca. Pelas fotos já dá para saber."],
    ],
  }),

  base({
    slug: "comercial-planejados",
    url: "/comercial/planejados/",
    nome: "Marceneiros e lojas de planejados",
    resumo: "Pedra que fecha no milímetro com o seu móvel, com medida combinada e refação garantida.",
    title: "Marmoraria para Marceneiros e Planejados em Campinas",
    meta: "Parceria entre marmoraria e marcenaria em Campinas: medida combinada, pedra que encaixa no móvel, prazo alinhado e sem contornar o cliente do marceneiro.",
    h1: "Marmoraria parceira de marceneiros e lojas de planejados",
    eyebrow: "Comercial · Planejados",
    lead: "Pedra e marcenaria precisam fechar no milímetro e no mesmo prazo. Combinamos antes quem mede o quê e conferimos o móvel no local.",
    img: "ilha-cozinha-branca-cascata",
    imgAlt: "Ilha de cozinha branca com cascata sobre móvel planejado",
    whats: "Olá! Sou marceneiro e quero falar sobre parceria de pedra.",
    relacionados: ["ilha-cozinha", "cubas", "bancadas-cozinha"],
    intro: {
      h2: "O prazo da pedra casa com o prazo do seu móvel",
      ps: [
        "Se a pedra atrasa, o móvel fica pronto e quem leva a cobrança do cliente é você. Por isso o cronograma da pedra entra no seu, com medição e instalação em datas combinadas.",
        "A medida de corte é sempre nossa, tirada no local sobre o móvel instalado. Assim a responsabilidade fica clara: se a peça não encaixar por erro da nossa medida, refazemos.",
        "O cliente é seu. Não negociamos com ele sem você autorizar, e as condições da parceria ficam por escrito desde a primeira obra.",
      ],
    },
    opcoes: {
      h2: "Onde a pedra e o seu móvel trabalham juntos",
      intro: "São as peças em que o encaixe decide se a obra fecha bem.",
      itens: [
        ["Cozinhas e ilhas", "Tampo, cuba, cooktop e [ilha com cascata](/bancadas/ilha/) sobre o seu móvel, com a lateral de pedra alinhada à porta do armário."],
        ["Banheiros e lavabos", "Bancada com [cuba](/bancadas/cubas/) de apoio, embutida ou esculpida, com o furo do sifão casado com o gaveteiro."],
        ["Lavanderias e áreas gourmet", "Tampo com recorte para tanque, lava-louça e churrasqueira, que pede conferência de altura com o móvel."],
        ["Painéis e nichos", "[Painel de pedra](/paineis/) integrado ao projeto, com o nicho cortado na medida da marcenaria."],
      ],
    },
    pedras: {
      h2: "Pedras que combinam com marcenaria",
      intro: "A pedra acompanha o estilo do projeto e o peso que o móvel aguenta.",
      itens: [
        ["Quartzo", "Cor uniforme, boa para projeto clean e móvel laqueado."],
        ["Quartzito", "Veios marcantes para ilha e peça de destaque."],
        ["Granito", "Resistência com custo mais acessível para o cliente."],
        ["Porcelanato de grande formato", "[Placa fina](/bancadas/porcelanato/) com visual de mármore, mais leve sobre o móvel."],
      ],
    },
    preco: {
      h2: "Como funciona a parceria",
      intro: "Regras claras para os dois lados, combinadas antes da primeira obra.",
      itens: [
        ["Quem mede", "A medida de corte é nossa, tirada no local. A sua serve para orçar."],
        ["Se a medida não bater", "Pagamos a refação da pedra quando o erro for da nossa medida."],
        ["Comissão", "Combinada por escrito, com discrição."],
        ["Prazo", "Alinhado ao cronograma de montagem do seu móvel."],
      ],
    },
    etapas: {
      h2: "Como trabalhamos juntos",
      itens: [
        ["Projeto", "Você manda o desenho do móvel"],
        ["Alinhamento", "Combinamos apoio, recortes e quem faz o quê"],
        ["Medição", "Sobre o móvel instalado"],
        ["Instalação", "No dia combinado com você"],
      ],
    },
    cuidados: {
      h2: "O que conferimos no seu móvel",
      ps: [
        "Antes do corte, conferimos nível, esquadro, apoio e o peso que o móvel aguenta. Se algo não fecha, avisamos você antes de cortar, e a conversa com o cliente continua sendo sua.",
      ],
    },
    quando: {
      h2: "Em que fase do móvel nos chamar",
      itens: [
        ["Ao fechar o projeto", "Para alinhar apoios, recortes e a espessura do tampo."],
        ["Antes de montar o móvel", "Para combinar a ordem das etapas na obra."],
        ["Móvel instalado", "Para a medição final da pedra."],
      ],
    },
    preparar: {
      h2: "O que mandar do seu projeto",
      itens: [
        ["Projeto do móvel", "Com medidas e a espessura prevista do tampo."],
        ["Modelo da cuba e do cooktop", "Para o recorte sair certo."],
        ["Data de montagem do móvel", "Para marcar a medição da pedra logo depois."],
      ],
    },
    faq: [
      ["Quem mede, vocês ou eu?", "A medida de corte é nossa, tirada no local. As suas medidas servem para orçar."],
      ["Se a medida não bater, quem paga?", "Se o erro for da nossa medida, a refação da pedra é nossa."],
      ["Vocês falam de preço com o meu cliente?", "Não sem a sua autorização. A relação com o cliente é sua, e isso vai por escrito antes da primeira obra."],
      ["Vocês emitem nota fiscal?", "Emitimos, no nome de quem pagar a pedra: você ou o seu cliente, como combinarmos."],
    ],
  }),

  base({
    slug: "comercial-construtoras",
    url: "/comercial/construtoras/",
    nome: "Construtoras, incorporadoras e empreiteiros",
    resumo: "Pedra com quantitativo conferido, prazo em contrato, nota fiscal e entrega por unidade.",
    title: "Marmoraria para Construtoras em Campinas | Obras em Volume",
    meta: "Bancadas, soleiras e peitoris em pedra para construtoras e incorporadoras em Campinas, com quantitativo conferido, contrato, nota fiscal e certidões.",
    h1: "Marmoraria para construtoras, incorporadoras e empreiteiros",
    eyebrow: "Comercial · Construtoras",
    lead: "A pedra costuma travar a entrega das chaves e a medição da obra. Trabalhamos com cronograma, quantitativo conferido e contrato.",
    img: "escada-granito-claro",
    imgAlt: "Escada com degraus de granito claro instalada em obra",
    whats: "Olá! Sou de construtora e quero orçamento de pedra para uma obra.",
    relacionados: ["soleiras-peitoris", "escadas", "instalacao"],
    intro: {
      h2: "Pedra no prazo da obra, com papel em ordem",
      ps: [
        "Conferimos o quantitativo do projeto antes de orçar, para não aparecer diferença de metragem no meio da obra. Depois, medimos por pavimento, porque a parede construída nunca é igual ao desenho, e as peças saem numeradas por unidade.",
        "O prazo vai em contrato, com data de entrega por etapa. Emitimos nota fiscal e apresentamos a documentação que a sua empresa exigir para o cadastro de fornecedor.",
        "Para empreiteiro e mestre de obras que indica o cliente, o contato continua sendo seu, e o combinado fica por escrito.",
      ],
    },
    opcoes: {
      h2: "O que fornecemos para obras",
      intro: "Peças que se repetem em muitas unidades e precisam sair iguais.",
      itens: [
        ["Bancadas de cozinha e banheiro", "Padronizadas por tipologia, com o mesmo lote de pedra em toda a torre."],
        ["Soleiras e peitoris", "Em todas as portas e janelas, com [pingadeira](/pingadeira/) no peitoril para a fachada não manchar."],
        ["Escadas e halls", "[Degraus](/escadas/), pisos e revestimentos das áreas comuns."],
        ["Assistência pós-entrega", "Atendimento nas unidades depois da entrega das chaves."],
      ],
    },
    pedras: {
      h2: "Pedras para obra em volume",
      intro: "Aqui, padrão e regularidade de lote contam mais do que exclusividade.",
      itens: [
        ["Granito", "Boa relação entre custo e durabilidade, com oferta para obra grande."],
        ["Quartzo", "Cor igual de uma unidade para a outra."],
        ["Porcelanato", "Placa grande para empreendimento com padrão específico."],
      ],
    },
    preco: {
      h2: "O que define o preço da obra",
      intro: "A condição para volume fica combinada em contrato.",
      itens: [
        ["Metragem total", "Quantitativo conferido com o projeto antes da proposta."],
        ["Tipologias", "Quanto menos modelos diferentes, melhor o aproveitamento da chapa."],
        ["Cronograma de entregas", "Remessas por pavimento ou por torre."],
        ["Forma de pagamento", "Por etapa ou por medição, conforme o contrato."],
      ],
    },
    etapas: {
      h2: "Como fornecemos para a obra",
      itens: [
        ["Quantitativo", "Conferência do projeto e das metragens"],
        ["Proposta e contrato", "Prazo, multa e garantia por escrito"],
        ["Produção", "Peças numeradas por unidade"],
        ["Instalação e entrega", "Por pavimento, com limpeza"],
      ],
    },
    cuidados: {
      h2: "Assistência nas unidades",
      ps: [
        "Depois da entrega, atendemos ajustes e reparos nas unidades, com registro de cada chamado para a sua equipe acompanhar. Trinca e lascado pequenos costumam ter [reparo](/restauracao/reparo-de-trincas/) sem troca da peça.",
      ],
    },
    quando: {
      h2: "Em que fase da obra nos chamar",
      itens: [
        ["Na fase de projeto", "Para definir tipologias e a pedra padrão."],
        ["Antes do acabamento", "Para a pedra entrar no cronograma sem segurar o pintor."],
        ["Reposição de unidades", "Para lotes menores no pós-obra."],
      ],
    },
    preparar: {
      h2: "O que mandar da obra",
      itens: [
        ["Projeto e quantitativo", "Plantas e lista de ambientes por tipologia."],
        ["Cronograma da obra", "Datas previstas de cada pavimento."],
        ["Documentação exigida", "O que o seu cadastro de fornecedor pede."],
      ],
    },
    faq: [
      ["Aceitam prazo contratual com multa?", "Aceitamos prazo por etapa em contrato. As condições de multa são definidas na proposta."],
      ["Têm capacidade para muitas unidades?", "Combinamos o volume por remessa de acordo com o cronograma da obra, para prometer só o que entregamos."],
      ["Vocês emitem nota fiscal e apresentam certidões?", "Emitimos nota fiscal e apresentamos as certidões que o seu cadastro exigir."],
    ],
  }),

  base({
    slug: "comercial-engenheiros",
    url: "/comercial/engenheiros/",
    nome: "Engenheiros civis e gerenciadores de obra",
    resumo: "Apoio técnico em balanço, apoio, espessura e peso, com medição conferida e prazo por etapa.",
    title: "Marmoraria para Engenheiros de Obra em Campinas",
    meta: "Apoio técnico para engenheiros e gerenciadores de obra em Campinas: balanço de bancada, peso, espessura, medição em obra e cronograma por etapa.",
    h1: "Marmoraria para engenheiros e gerenciadores de obra",
    eyebrow: "Comercial · Engenheiros",
    lead: "Você responde pelo cronograma de vários fornecedores. A pedra entra com apoio técnico, medição em obra e data por escrito.",
    img: "bancada-granito-preto-veios",
    imgAlt: "Bancada de granito preto com veios sobre estrutura de obra",
    whats: "Olá! Sou engenheiro e quero falar sobre pedra para uma obra.",
    relacionados: ["instalacao", "bancada-formatos", "escadas"],
    intro: {
      h2: "Detalhe técnico resolvido antes do corte",
      ps: [
        "Balanço de bancada, apoio, espessura, peso sobre laje e fixação são decisões que pedem conferência antes do corte. Revisamos o projeto e apontamos o que não fecha enquanto ainda dá para mudar sem custo.",
        "A medida de corte é tirada em obra, depois que o apoio e as instalações estão prontos. A conferência de nível e esquadro faz parte do serviço, e a diferença encontrada vai registrada para você.",
        "Em prédio, o [içamento](/instalacao/) e as regras do condomínio entram no planejamento da entrega, com a data reservada junto com a administração.",
      ],
    },
    opcoes: {
      h2: "Pontos técnicos em que damos apoio",
      intro: "São os que mais geram retrabalho quando ficam para a hora da instalação.",
      itens: [
        ["Balanço e apoio", "Até onde a bancada pode avançar sem apoio e onde entra mão-francesa ou estrutura metálica."],
        ["Peso e fixação", "Conferência da parede, da laje e da estrutura que vai receber a pedra."],
        ["Espessura e emendas", "Qual espessura usar e onde a emenda cai, longe de cuba e de ponto de carga."],
        ["Içamento e acesso", "Como a peça grande chega ao andar: elevador, escada ou guincho."],
      ],
    },
    pedras: {
      h2: "Pedras e comportamento técnico",
      intro: "Cada pedra reage de um jeito a peso, calor e água.",
      itens: [
        ["Granito", "Alta resistência a impacto e a calor."],
        ["Quartzito", "Resistente, mas com absorção que pede selagem."],
        ["Mármore", "Sensível a ácido, indicado conforme o uso do ambiente."],
        ["Porcelanato", "Fino e leve, mas pede cuidado no transporte e apoio contínuo."],
      ],
    },
    preco: {
      h2: "O que pesa no custo técnico da pedra",
      intro: "Orçamento detalhado para o seu controle de custos da obra.",
      itens: [
        ["Pedra e espessura", "Material e dimensão de cada peça, por ambiente."],
        ["Reforços", "Estrutura extra, quando o balanço pede."],
        ["Içamento e logística", "Acesso, guincho e exigências do condomínio."],
        ["Medição em obra", "Conferência no local antes do corte, com registro."],
      ],
    },
    etapas: {
      h2: "Como entramos na obra",
      itens: [
        ["Revisão do projeto", "Apontamos conflitos antes de orçar"],
        ["Medição em obra", "Com apoio e instalações prontos"],
        ["Corte e conferência", "Peças conferidas antes de sair"],
        ["Instalação", "Na janela do cronograma"],
      ],
    },
    cuidados: {
      h2: "Entrega e documentação",
      ps: [
        "Entregamos contrato com escopo e prazo, nota fiscal e o registro da medição, para você arquivar na pasta da obra.",
      ],
    },
    quando: {
      h2: "Em que fase da obra trazer a pedra",
      itens: [
        ["Projeto executivo", "Para validar balanços e apoios antes de fechar o detalhamento."],
        ["Antes da concretagem", "Quando há embutido ou reforço que a pedra vai precisar."],
        ["Fase de acabamento", "Para a medição final em obra."],
      ],
    },
    preparar: {
      h2: "O que mandar para a análise técnica",
      itens: [
        ["Projeto executivo", "Plantas, cortes e detalhes das peças."],
        ["Cronograma", "A janela prevista para medição e instalação."],
        ["Regras do local", "Condomínio, elevador e horários de carga."],
      ],
    },
    faq: [
      ["Vocês assinam laudo ou ART?", "Não substituímos o responsável técnico da obra. Damos o apoio de execução e a conferência de medidas."],
      ["Qual o limite de balanço sem apoio?", "Depende da pedra, da espessura e do uso. Avaliamos cada caso no projeto e indicamos reforço quando precisa."],
      ["O prazo da pedra vai em contrato?", "Vai, com data por etapa, escopo e nota fiscal. Assim ele entra no seu cronograma geral."],
    ],
  }),

  base({
    slug: "comercial-arquitetos",
    url: "/comercial/arquitetos/",
    nome: "Arquitetos e designers de interiores",
    resumo: "Seu projeto executado como desenhado, com plano de veios aprovado e sigilo da parceria.",
    title: "Marmoraria para Arquitetos e Designers em Campinas",
    meta: "Marmoraria para arquitetos e designers em Campinas: leitura do detalhamento, plano de veios aprovado, prazo por etapa e sem contornar o profissional.",
    h1: "Marmoraria parceira de arquitetos e designers de interiores",
    eyebrow: "Comercial · Arquitetos",
    lead: "Seu projeto executado como foi desenhado, com o seu cliente atendido do jeito que você combinou com ele.",
    img: "bancada-marmore-calacatta-dourado",
    imgAlt: "Bancada em mármore Calacatta com veios dourados em projeto de interiores",
    whats: "Olá! Sou arquiteto(a) e quero falar sobre parceria.",
    relacionados: ["ilha-cozinha", "paineis", "pias-esculpidas"],
    intro: {
      h2: "Quem desenha precisa de quem executa como foi desenhado",
      ps: [
        "Para quem especifica pedra, o risco está na execução: uma emenda no lugar errado, um veio que não continua na cascata ou uma medida que não bate com a marcenaria. Quem responde ao cliente final é você.",
        "Por isso trabalhamos a partir do seu detalhamento. Planejamos veios e emendas sobre a foto da chapa, mandamos para a sua aprovação e só então cortamos. Em [ilha com cascata](/bancadas/ilha/) e [painel](/paineis/), esse plano é o que separa uma peça contínua de três peças diferentes.",
        "A relação com o cliente é sua. Não falamos de preço com ele sem a sua autorização, e as condições da parceria ficam por escrito, com discrição.",
      ],
    },
    opcoes: {
      h2: "O que você recebe na parceria",
      intro: "São os pontos que ouvimos de arquitetos que já tiveram problema com marmoraria.",
      itens: [
        ["Detalhamento lido de verdade", "Apontamos o que não fecha antes de cortar, e não no dia da instalação."],
        ["Plano de veios aprovado", "Você aprova, sobre a foto da chapa, onde ficam veios e emendas."],
        ["Escolha da chapa acompanhada", "Você e o cliente escolhem na fábrica, ou por vídeo quando não dá para vir."],
        ["Material para apresentar", "Fotos das chapas e proposta pronta para mostrar ao cliente."],
      ],
    },
    pedras: {
      h2: "Pedras para projetos de destaque",
      intro: "Do clássico ao autoral, com a indicação de onde cada uma aguenta o uso.",
      itens: [
        ["Quartzito", "Veios marcantes e mais resistência que o mármore."],
        ["Mármore", "Visual clássico para área de pouco desgaste."],
        ["Ônix", "[Peça translúcida](/pedras/onix/) para painel iluminado e lavabo."],
        ["Quartzo e ultracompacto", "Uniformidade e desempenho no uso intenso."],
      ],
    },
    preco: {
      h2: "Como é a parceria com o escritório",
      intro: "Regras claras e sigilo.",
      itens: [
        ["Proposta por item", "Sempre com referência à prancha do seu projeto."],
        ["Bonificação", "Combinada por escrito, com discrição total."],
        ["Prazo", "Por etapa, comprometido por escrito."],
        ["Teste", "Você pode começar com uma obra pequena."],
      ],
    },
    etapas: {
      h2: "Do projeto à pedra instalada",
      itens: [
        ["Projeto", "Detalhamento em PDF ou DWG pelo WhatsApp"],
        ["Proposta", "Por item, com sugestão de chapas"],
        ["Escolha da chapa", "Com você e o cliente"],
        ["Plano de corte", "Aprovação de veios e emendas"],
        ["Execução", "Medição, corte e instalação nas datas da obra"],
      ],
    },
    cuidados: {
      h2: "Proteção ao seu portfólio",
      ps: [
        "Cuidamos da emenda, da quina e do tom para a peça sair bem na foto da obra. Se a peça não casar com o projeto aprovado, refazemos.",
      ],
    },
    quando: {
      h2: "Em que momento do projeto nos chamar",
      itens: [
        ["Na especificação", "Para validar a pedra e se o detalhe é possível de executar."],
        ["Antes da escolha da chapa", "Para agendar a visita à fábrica com o cliente."],
        ["Antes do corte", "Para aprovar o plano de veios."],
      ],
    },
    preparar: {
      h2: "O que mandar do projeto",
      itens: [
        ["Detalhamento", "PDF ou DWG com as cotas."],
        ["Referência de pedra", "Render ou foto aprovada pelo cliente."],
        ["Cronograma", "Datas da obra e da entrega ao cliente."],
      ],
    },
    faq: [
      ["Vocês recebem DWG?", "Recebemos DWG e PDF. Se faltar alguma cota, avisamos antes de orçar."],
      ["Posso acompanhar a escolha da chapa?", "Pode. Agendamos a visita só para você e o cliente, ou mandamos foto e vídeo da chapa."],
      ["Vocês falam de preço com o meu cliente?", "Não sem a sua autorização. Isso vai por escrito antes da primeira obra."],
    ],
  }),
];
