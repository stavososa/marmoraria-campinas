// Páginas institucionais, legais e de cidade e bairro. Cada página é uma lista de blocos
// (texto, cards, links, lista, etapas, faq) renderizada por contentPage() em gerar-paginas.mjs.
// Regras: sem travessão, sem número sem fonte, resposta logo no início de cada seção.
// Nas páginas de cidade e bairro, nada de texto que funcione trocando só o nome do lugar:
// cada uma fala do tipo de imóvel, do acesso e das obras mais comuns ali.
import { SERVICOS } from "./servicos.mjs";
import { CIDADES_EXTRA } from "./cidades-extra.mjs";
import { CIDADES_EXTENSAO } from "./cidades-extensao.mjs";
import { cidade, bairro } from "./geo.mjs";
import { SOBRE } from "./sobre.mjs";

const servico = Object.fromEntries(SERVICOS.map((s) => [s.slug, s]));
// Cada item é o slug do serviço ou [slug, texto]: nas cidades, o texto próprio troca o resumo padrão.
const linksServicos = (itens) => itens.map((item) => {
  const [slug, texto] = [].concat(item);
  const s = servico[slug];
  if (!s) throw new Error(`Serviço inexistente em paginas.mjs: ${slug}`);
  return [s.nome, s.url, texto ?? s.resumo];
});

const EMPRESA = { "@id": "https://www.marmorariacampinas.com.br/#empresa" };
// Lugares no schema (QID do Wikidata, cidade e bairro): scripts/geo.mjs

// ---------------------------------------------------------------------------
// Institucionais
// ---------------------------------------------------------------------------

export const PAGINAS = [
  SOBRE,
  {
    url: "/fale-conosco/",
    nome: "Contato",
    schema: "ContactPage",
    title: "Contato | Marmoraria Campinas | WhatsApp, E-mail e Endereço",
    meta: "Fale com a Marmoraria Campinas pelo WhatsApp ou pelo e-mail contato@marmorariacampinas.com, ou visite a fábrica e o showroom em Campinas, de segunda a sábado.",
    h1: "Contato da Marmoraria Campinas",
    eyebrow: "Contato",
    lead: "O jeito mais rápido de falar com a gente é pelo WhatsApp. Se preferir ver as chapas pessoalmente, a fábrica fica aberta para visita.",
    img: "amostras-granito-quartzito-marmore-quartzo",
    imgAlt: "Amostras de pedra no showroom da marmoraria",
    blocos: [
      {
        tipo: "lista",
        eyebrow: "Fale com a gente",
        h2: "WhatsApp, e-mail, endereço e horário",
        intro: "As mesmas informações estão no rodapé de todas as páginas.",
        itens: [
          ["WhatsApp", "Pelo botão [Chamar no WhatsApp](/fale-conosco/#contato), que abre a conversa com a mensagem pronta. Respondemos em horário comercial."],
          ["E-mail", "contato@marmorariacampinas.com, para mandar projeto, planta ou pedido de orçamento de obra."],
          ["Fábrica e showroom", "Av. Francisco Glicério, 1757, Centro, Campinas, SP, CEP 13012-000."],
          ["Horário", "Segunda a sexta, das 8h às 18h. Sábado, das 8h às 12h."],
          ["CNPJ", "00.000.000/0001-00"],
          ["Cidades atendidas", "Campinas, Valinhos, Vinhedo, Paulínia, Sumaré, Hortolândia e Indaiatuba."],
        ],
      },
      {
        tipo: "cards",
        h2: "Qual é o melhor caminho para você",
        intro: "Cada assunto tem um caminho mais rápido.",
        itens: [
          ["Quero um orçamento", "Preencha o formulário no fim desta página. A mensagem abre pronta no WhatsApp."],
          ["Quero ver as chapas", "Marque uma visita pelo WhatsApp para a chapa estar separada quando você chegar."],
          ["Já sou cliente", "Fale pelo WhatsApp informando o nome do contrato. Assim encontramos o seu pedido rápido."],
        ],
      },
      {
        tipo: "faq",
        h2: "Dúvidas sobre o atendimento",
        itens: [
          ["Preciso marcar hora para visitar a fábrica?", "É melhor marcar. Assim separamos as chapas que combinam com o seu projeto e alguém da equipe fica disponível para você."],
          ["Vocês fazem orçamento pelo WhatsApp?", "Sim. Com fotos e medidas aproximadas mandamos uma estimativa por item. O valor fecha depois da medição no local."],
          ["Atendem fora do horário comercial?", "As mensagens que chegam fora do horário são respondidas no próximo dia útil."],
        ],
      },
    ],
  },
  {
    url: "/pedir-orcamento/",
    nome: "Orçamento",
    title: "Pedir Orçamento de Pedra Item por Item | Marmoraria",
    meta: "Peça orçamento de bancada, escada ou revestimento em pedra. Estimativa pelas fotos no WhatsApp e valor fechado depois da medição, item por item.",
    h1: "Orçamento de pedra, item por item",
    eyebrow: "Orçamento",
    lead: "Mande fotos e medidas aproximadas pelo WhatsApp e receba uma estimativa separada por item. O valor fecha depois da medição no local.",
    img: "bancada-cozinha-granito-preto",
    imgAlt: "Bancada de cozinha em granito preto pronta para orçamento",
    formOpcao: null,
    blocos: [
      {
        tipo: "etapas",
        eyebrow: "Como funciona",
        h2: "Do primeiro contato ao valor fechado",
        itens: [
          ["Você manda fotos", "Do ambiente, com medidas aproximadas e o que você quer fazer."],
          ["Estimativa", "Respondemos com uma estimativa por item, para você comparar."],
          ["Medição", "Se fizer sentido para você, agendamos a medição no local."],
          ["Valor final", "Fechamos o valor com a medida real e a chapa escolhida."],
          ["Contrato", "Prazo, data de instalação e garantia vão por escrito."],
        ],
      },
      {
        tipo: "lista",
        eyebrow: "O que vem no orçamento",
        h2: "Cada coisa em uma linha",
        intro: "Assim você sabe o que está pagando e consegue comparar com outra marmoraria item por item.",
        itens: [
          ["Pedra", "Material, espessura e metragem."],
          ["Acabamentos", "Saia, frontão, rodabanca e tipo de borda."],
          ["Recortes", "Cuba, cooktop, torneira e tomadas, um por um."],
          ["Retirada", "Da bancada antiga, quando houver."],
          ["Frete e instalação", "Transporte, subida das peças e instalação."],
          ["Prazo", "Data de medição e data de instalação."],
        ],
      },
      {
        tipo: "cards",
        h2: "Antes de comparar orçamentos, pergunte",
        intro: "Orçamentos de valor único escondem diferenças que aparecem depois.",
        itens: [
          ["A espessura é a mesma?", "Uma proposta de 2 cm e outra de 3 cm não são a mesma bancada."],
          ["Os recortes estão inclusos?", "Cuba, cooktop e torneira costumam virar cobrança extra."],
          ["Quem mede?", "E quem paga se a medida errar."],
          ["Frete e instalação estão no preço?", "Em muitos orçamentos, não estão."],
          ["O prazo está no contrato?", "Prazo combinado de boca não vale na hora do atraso."],
          ["A chapa é aprovada antes do corte?", "Pedra natural muda de chapa para chapa."],
        ],
      },
      {
        tipo: "faq",
        h2: "Dúvidas sobre orçamento",
        itens: [
          ["O orçamento é gratuito?", "Sim. A estimativa pelas fotos não tem custo e não obriga a nada."],
          ["Por que o valor pode mudar depois da medição?", "Porque é na medição que aparecem paredes fora de esquadro, recortes a mais ou acesso difícil. Se nada disso aparecer, o valor se mantém."],
          ["Como funciona o sinal?", "O sinal fica ligado a uma etapa que você consegue ver: medição feita ou chapa reservada em seu nome. Tudo com contrato e nota fiscal."],
          ["Vocês passam preço por metro?", "Passamos uma faixa por material, mas o valor certo depende dos recortes e do acabamento. Por isso preferimos orçar a peça inteira."],
        ],
      },
      {
        tipo: "texto",
        h2: "Como mandar as fotos para a estimativa sair certa",
        ps: [
          "Fotografe o ambiente inteiro de longe e depois cada canto de perto, principalmente onde a pedra encosta na parede. Isso mostra se há janela, tomada ou coluna no caminho.",
          "Para as medidas, uma trena basta: comprimento e profundidade de cada parte da bancada, em centímetros. Se for em L, meça cada lado separado até o canto.",
          "Conte também qual pedra você tem em mente, ou a cor que procura, e se a cuba e o cooktop já estão comprados. Com isso, a estimativa já vem com os recortes e o acabamento certos.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Legais. O site não usa cookies nem ferramentas de terceiros hoje (fontes e scripts
  // são servidos do próprio domínio). Se entrar Analytics, Pixel ou mapa, atualizar as três.
  // ---------------------------------------------------------------------------
  {
    url: "/privacidade/",
    nome: "Política de privacidade",
    title: "Política de Privacidade | Marmoraria Campinas",
    meta: "Como a Marmoraria Campinas trata os dados que você manda pelo formulário e pelo WhatsApp: o que coletamos, para quê, por quanto tempo e como pedir a exclusão.",
    h1: "Política de privacidade",
    eyebrow: "Privacidade",
    lead: "Explicamos aqui, sem juridiquês, quais dados você nos passa, o que fazemos com eles e como pedir para apagar.",
    img: "pedra-limestone",
    imgAlt: "Textura de pedra calcária clara",
    formOpcao: null,
    blocos: [
      {
        tipo: "texto",
        h2: "Quem cuida dos seus dados",
        ps: [
          "A responsável pelos dados é a Marmoraria Campinas, CNPJ 00.000.000/0001-00, com sede na Av. Francisco Glicério, 1757, Centro, Campinas, SP, CEP 13012-000. Para qualquer pedido sobre os seus dados, escreva para contato@marmorariacampinas.com ou fale pelo WhatsApp.",
        ],
      },
      {
        tipo: "texto",
        h2: "Quais dados recebemos",
        ps: ["Recebemos só o que você mesmo nos manda:"],
        ul: [
          "Pelo formulário de orçamento: nome, tipo de projeto, cidade e a mensagem que você escrever. O formulário não guarda nada no site; ele só abre o WhatsApp com a mensagem pronta.",
          "Pelo WhatsApp: número de telefone, fotos, medidas, projetos e o endereço da obra, quando você manda.",
          "No contrato: nome, CPF ou CNPJ, endereço e dados de pagamento, necessários para emitir contrato e nota fiscal.",
        ],
      },
      {
        tipo: "texto",
        h2: "Para que usamos",
        ul: [
          "Fazer o orçamento e responder às suas dúvidas.",
          "Agendar medição e instalação no endereço da obra.",
          "Emitir contrato e nota fiscal e cumprir obrigações fiscais.",
          "Atender garantia e assistência depois da instalação.",
        ],
        depois: ["Não vendemos, alugamos nem repassamos seus dados para fins de propaganda. Também não mandamos mensagens de promoção sem você pedir."],
      },
      {
        tipo: "texto",
        h2: "Com quem compartilhamos",
        ps: [
          "Só com quem é necessário para o serviço: o contador, para a nota fiscal; a administração do condomínio, quando é preciso liberar a entrada da equipe; e o próprio WhatsApp, que é o canal da conversa e tem a sua política de privacidade.",
        ],
      },
      {
        tipo: "texto",
        h2: "Por quanto tempo guardamos",
        ps: [
          "Conversas de orçamento que não viraram serviço são apagadas quando deixam de ser úteis. Dados de contrato e nota fiscal ficam guardados pelo tempo que a lei fiscal exige e pelo período da garantia.",
        ],
      },
      {
        tipo: "texto",
        h2: "Seus direitos",
        ps: ["Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode a qualquer momento:"],
        ul: [
          "Confirmar se temos dados seus e pedir uma cópia.",
          "Corrigir dados errados ou desatualizados.",
          "Pedir a exclusão dos dados que não precisamos guardar por lei.",
          "Retirar o consentimento para contato.",
        ],
        depois: ["Basta pedir pelo e-mail contato@marmorariacampinas.com ou pelo WhatsApp. Respondemos em até 15 dias, como prevê a lei."],
      },
      {
        tipo: "texto",
        h2: "Cookies",
        ps: ["Este site não usa cookies de rastreamento. Os detalhes estão na política de cookies."],
      },
    ],
  },
  {
    url: "/termos/",
    nome: "Termos de uso",
    title: "Termos de Uso | Marmoraria Campinas",
    meta: "Termos de uso do site da Marmoraria Campinas: valor das informações publicadas, orçamentos, fotos, conteúdo e responsabilidades.",
    h1: "Termos de uso do site",
    eyebrow: "Termos",
    lead: "Regras simples sobre o que este site é, o que ele não é e como usar o conteúdo publicado aqui.",
    img: "pedra-limestone",
    imgAlt: "Textura de pedra calcária clara",
    formOpcao: null,
    blocos: [
      {
        tipo: "texto",
        h2: "Para que serve este site",
        ps: [
          "Este site apresenta os serviços da Marmoraria Campinas, CNPJ 00.000.000/0001-00, e ajuda você a escolher pedra e pedir orçamento. Usar o site não cria nenhum contrato. O serviço só é contratado com orçamento aprovado e contrato assinado.",
        ],
      },
      {
        tipo: "texto",
        h2: "Informações sobre pedras e preços",
        ps: [
          "As orientações sobre pedras, cuidados e preços são gerais. Pedra natural muda de chapa para chapa, e o comportamento de cada peça depende do uso. A recomendação que vale para a sua obra é a que fazemos depois de ver o local e a chapa.",
          "Estimativas feitas pelo WhatsApp a partir de fotos são aproximadas. O valor final é o do orçamento fechado depois da medição.",
        ],
      },
      {
        tipo: "texto",
        h2: "Fotos e conteúdo",
        ps: [
          "Os textos deste site são da Marmoraria Campinas. Algumas fotos de pedras são de bancos de imagem, com o crédito indicado na própria página. As cores na tela podem ser diferentes da pedra real; por isso a chapa é aprovada pessoalmente ou por vídeo antes do corte.",
          "Você pode compartilhar links das páginas. Copiar textos ou fotos para outro site precisa de autorização.",
        ],
      },
      {
        tipo: "texto",
        h2: "Links para outros sites",
        ps: [
          "Os botões de WhatsApp levam para o aplicativo do WhatsApp, que tem termos próprios. Não respondemos pelo conteúdo de sites de terceiros.",
        ],
      },
      {
        tipo: "texto",
        h2: "Mudanças e foro",
        ps: [
          "Estes termos podem mudar, e a versão publicada aqui é a que vale. Fica eleito o foro da comarca de Campinas, SP, para qualquer questão sobre eles.",
        ],
      },
    ],
  },
  {
    url: "/cookies/",
    nome: "Política de cookies",
    title: "Política de Cookies | Marmoraria Campinas",
    meta: "O site da Marmoraria Campinas não usa cookies de rastreamento nem de publicidade. Veja o que isso significa e como avisaremos se algo mudar.",
    h1: "Política de cookies",
    eyebrow: "Cookies",
    lead: "Resposta curta: este site não usa cookies de rastreamento, de publicidade nem de análise.",
    img: "pedra-limestone",
    imgAlt: "Textura de pedra calcária clara",
    formOpcao: null,
    blocos: [
      {
        tipo: "texto",
        h2: "O que são cookies",
        ps: [
          "Cookies são pequenos arquivos que um site grava no seu navegador para lembrar de você, medir visitas ou mostrar anúncios em outros sites.",
        ],
      },
      {
        tipo: "texto",
        h2: "O que este site usa",
        ps: [
          "Nenhum cookie. As fontes, as imagens e o código do site vêm do nosso próprio domínio, sem ferramentas de análise, pixels de anúncio ou mapas incorporados.",
          "O formulário de orçamento não guarda dados no site. Ele só monta a mensagem e abre o WhatsApp. A partir daí, valem as regras do WhatsApp.",
        ],
      },
      {
        tipo: "texto",
        h2: "Se isso mudar",
        ps: [
          "Se um dia passarmos a usar alguma ferramenta que grave cookies, esta página será atualizada antes, e o site vai pedir a sua autorização para os cookies que não forem essenciais.",
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Cidades e bairros
// ---------------------------------------------------------------------------

// Monta a página de um lugar a partir do que é único dele. O que se repete (links e formulário)
// fica no fim, para o começo da página ser só sobre o lugar.
// Seções do mesmo formato não podem ficar seguidas (dois textos, duas grades de cards, duas listas)
const FORMATO = { texto: "texto", cards: "cards", materiais: "cards", links: "cards", vizinhas: "cards", lista: "lista", tabela: "tabela" };
const semVizinhosIguais = (p) => {
  p.blocos.forEach((b, i) => {
    const antes = p.blocos[i - 1];
    if (antes && FORMATO[b.tipo] && FORMATO[antes.tipo] === FORMATO[b.tipo])
      throw new Error(`${p.url}: "${antes.h2}" e "${b.h2}" têm o mesmo formato e estão seguidas`);
  });
  return p;
};

const local = (base) => {
  const l = { ...base, ...CIDADES_EXTRA[base.slug], ...CIDADES_EXTENSAO[base.slug] };
  const ehBairro = Boolean(l.cidadePai);
  const url = ehBairro ? `/campinas/${l.slug}/` : `/${l.slug}/`;
  const pai = [["Onde atendemos", "/onde-atendemos/"]];
  return semVizinhosIguais({
    url,
    bairro: ehBairro,
    nome: l.nome,
    trilha: pai,
    title: l.title,
    meta: l.meta,
    h1: l.h1,
    eyebrow: ehBairro ? `Campinas · ${l.nome}` : `${l.nome}, SP`,
    lead: l.lead,
    img: l.img,
    imgAlt: l.imgAlt,
    whats: `Olá! Vim pelo site e quero orçamento em ${l.nome}.`,
    formCidade: ehBairro ? "Campinas" : l.nome,
    contato: l.contato,
    ld: [{
      "@type": "Service",
      "@id": `https://www.marmorariacampinas.com.br${url}#servico`,
      name: l.h1,
      description: l.meta,
      url: `https://www.marmorariacampinas.com.br${url}`,
      serviceType: "Marmoraria",
      provider: EMPRESA,
      areaServed: ehBairro
        ? bairro(l.slug, l.nome)
        : cidade(l.nome),
    }],
    blocos: [
      { tipo: "texto", h2: l.intro.h2, ps: l.intro.ps, img: l.img2, imgAlt: l.img2Alt },
      l.galeria && { tipo: "galeria", eyebrow: "Trabalhos feitos", ...l.galeria },
      l.cidade && { tipo: "texto", eyebrow: `Sobre ${l.nome}`, ...l.cidade },
      { tipo: "cards", ...l.obras },
      { tipo: "lista", eyebrow: "Atendimento", h2: l.atendimento.h2, intro: l.atendimento.intro, itens: l.atendimento.itens },
      l.materiais && { tipo: "materiais", eyebrow: "Tipos de pedra", ...l.materiais },
      l.regioes && { tipo: "texto", eyebrow: "Bairros atendidos", ...l.regioes },
      l.pedras && { tipo: "cards", ...l.pedras },
      l.tabela && { tipo: "tabela", eyebrow: "Uso no dia a dia", ...l.tabela },
      l.preco && { tipo: "lista", eyebrow: "Preço", ...l.preco },
      l.etapas && { tipo: "etapas", eyebrow: "Passo a passo", ...l.etapas },
      l.pontos && { tipo: "lista", eyebrow: `${l.nome} de perto`, ...l.pontos },
      l.erros && { tipo: "cards", eyebrow: "Antes de fechar", ...l.erros },
      l.cuidados && { tipo: "texto", eyebrow: "Conservação", ...l.cuidados },
      { tipo: "links", h2: `Serviços mais pedidos em ${l.nome}`, itens: linksServicos(l.servicos) },
      { tipo: "faq", h2: `Dúvidas de quem mora em ${l.nome}`, itens: [...l.faq, ...(l.faqExtra ?? [])] },
      ehBairro && { tipo: "vizinhas", eyebrow: "Campinas", h2: `Outros bairros de Campinas perto de ${l.nome}`, itens: LUGARES.filter((o) => o.cidadePai && o.slug !== l.slug).map((o) => [o.nome, `/campinas/${o.slug}/`, o.lead]), cta: ["Ver todas as regiões", "/onde-atendemos/"] },
      l.tabela && { tipo: "vizinhas", eyebrow: "Região", h2: `Cidades vizinhas de ${l.nome} que também atendemos`, itens: LUGARES.filter((o) => !o.cidadePai && o.slug !== l.slug).map((o) => [o.nome, `/${o.slug}/`, o.lead]), cta: ["Ver todas as regiões", "/onde-atendemos/"] },
    ].filter(Boolean),
  });
};

const LUGARES = [
  {
    slug: "valinhos",
    nome: "Valinhos",
    title: "Marmoraria em Valinhos | Bancadas e Escadas em Pedra",
    meta: "Marmoraria que atende Valinhos: bancadas de cozinha, banheiros, escadas e áreas gourmet em pedra, com medição no local e fábrica em Campinas.",
    h1: "Marmoraria em Valinhos",
    lead: "Valinhos é vizinha de Campinas, e boa parte das nossas obras lá são casas em condomínio com cozinha, banheiros e área gourmet no mesmo projeto.",
    img: "area-gourmet-churrasqueira-granito",
    imgAlt: "Área gourmet com bancada de granito em casa de condomínio",
    intro: {
      h2: "Casas de condomínio pedem projeto completo",
      ps: [
        "Em Valinhos, a maior parte dos pedidos vem de casas em condomínio fechado, muitas delas novas ou passando pela primeira reforma. É comum o mesmo cliente precisar de bancada de cozinha, bancadas de banheiro, soleiras, escada e a bancada da área gourmet de uma vez.",
        "Quando tudo sai da mesma fábrica, a pedra combina entre os ambientes e a obra tem uma equipe só para medir e instalar. Isso evita o vai e vem de fornecedores diferentes dentro do condomínio.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Valinhos",
      intro: "Casas com quintal e área de lazer mudam a escolha da pedra.",
      itens: [
        ["Área gourmet com churrasqueira", "Com granito que aguenta sol, gordura e calor."],
        ["Escada interna", "Em sobrados, com degraus medidos um a um."],
        ["Borda de piscina", "Com pedra que não esquenta no sol."],
        ["Cozinha completa", "Bancada, ilha e frontão na mesma chapa."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Valinhos",
      intro: "Para quem busca marmoraria em Valinhos, ter a fábrica do lado deixa a logística simples.",
      itens: [
        ["Medição", "Agendada como em Campinas, sem custo de deslocamento a mais."],
        ["Condomínio", "Mandamos com antecedência os dados da equipe e do veículo para liberação."],
        ["Entrega", "Peças grandes chegam montadas para encaixar nos horários de obra do condomínio."],
        ["Visita à fábrica", "Fica fácil vir de Valinhos para ver a chapa pessoalmente."],
      ],
    },
    cidade: {
      h2: "Terra do figo, de chácaras e de casas com quintal",
      ps: [
        "Valinhos é conhecida como a Capital do Figo Roxo, e a Festa do Figo ainda reúne a cidade todo ano. Essa vocação rural aparece nas obras: muita gente mora em chácara ou em casa com quintal grande, perto da Serra dos Cocais, e quer pedra que aguente o tempo aberto.",
        "Por isso, quem procura uma marmoraria em Valinhos costuma pedir mais área externa do que em Campinas: bancada de churrasqueira, borda de piscina, degrau de varanda e pia de quintal. Para esses lugares, granito escuro com acabamento flameado ou levigado é a escolha mais segura, porque não mancha com gordura e não fica liso quando molha.",
        "Nas chácaras de estrada de terra, combinamos antes o tipo de caminhão e o melhor horário. Em dia de chuva, a entrega pode ser remarcada para a peça não correr risco no caminho.",
      ],
    },
    pedras: {
      h2: "Pedras que funcionam bem nas casas de Valinhos",
      intro: "Aqui, a pedra é escolhida pelo uso, não só pela cor.",
      itens: [
        ["Granito São Gabriel", "Escuro, resistente e fácil de limpar. Bom para churrasqueira e cozinha de uso pesado."],
        ["Granito Branco Itaúnas", "Claro e com preço acessível. Vai bem em cozinha interna e lavanderia."],
        ["Pedra Miracema ou Goiás", "Áreas de piscina e quintal, porque esquentam pouco e não escorregam."],
        ["Quartzito", "Para a ilha da casa de condomínio, quando a ideia é uma pedra clara que dure."],
      ],
    },
    etapas: {
      h2: "Como funciona a obra com a marmoraria em Valinhos",
      itens: [
        ["Conversa e fotos", "Você manda fotos dos ambientes e o projeto, se tiver. Já dizemos quais pedras fazem sentido."],
        ["Visita e medição", "Medimos casa e área externa na mesma visita, com os móveis e a churrasqueira prontos."],
        ["Escolha da chapa na fábrica", "Fica a poucos minutos de Valinhos. Você vê a chapa inteira antes do corte."],
        ["Instalação", "Equipe própria, com retirada do entulho e limpeza no fim do dia."],
      ],
    },
    servicos: [
      ["cozinha-gourmet", "A churrasqueira é o pedido que mais chega à marmoraria em Valinhos, com bancada escura que esconde gordura e carvão."],
      ["escada-granito", "Escada de sobrado em granito, com degrau antiderrapante na parte que pega chuva."],
      ["piscina", "Borda flameada ou levigada para a piscina da chácara, que não fica lisa quando molha."],
    ],
    faq: [
      ["Vocês atendem condomínios em Valinhos?", "Sim, e boa parte das nossas obras na cidade é em condomínio. A portaria recebe antes os nomes da equipe e a placa do caminhão, e a instalação segue o horário de obra da administração."],
      ["O frete para Valinhos é cobrado à parte?", "O frete aparece como item no orçamento. Por ser cidade vizinha, o valor é próximo ao de Campinas."],
      ["Fazem borda de piscina em Valinhos?", "Fazemos. Usamos pedras que esquentam pouco no sol e têm acabamento antiderrapante."],
      ["Por que não escolher qualquer marmoraria em Valinhos pelo menor preço?", "Porque o preço baixo às vezes esconde pedra de outra chapa, recorte cobrado depois ou instalação terceirizada. Compare se o orçamento traz o nome da pedra, a espessura e quem instala."],
      ["Vocês atendem chácaras na Serra dos Cocais?", "Atendemos. Só pedimos para saber antes como é o acesso, para mandar o veículo certo."],
    ],
  },
  {
    slug: "vinhedo",
    nome: "Vinhedo",
    title: "Marmoraria em Vinhedo | Pedra para Casas e Condomínios",
    meta: "Marmoraria que atende Vinhedo com bancadas, ilhas, lavabos, escadas e áreas externas em pedra. Escolha da chapa na fábrica, medição e instalação.",
    h1: "Marmoraria em Vinhedo",
    lead: "Em Vinhedo, muitas obras são casas de alto padrão em condomínio, onde a pedra é escolhida com calma e precisa combinar com o projeto de arquitetura.",
    img: "ilha-cozinha-branca-cascata",
    imgAlt: "Ilha de cozinha em quartzito com cascata em casa de alto padrão",
    intro: {
      h2: "Projetos com arquiteto e escolha de chapa",
      ps: [
        "Boa parte dos clientes de Vinhedo chega com projeto de arquitetura e uma ideia clara do resultado: ilha em cascata, lavabo em mármore, escada com veios contínuos. Nesses casos, a escolha da chapa é a etapa mais importante, e costuma ser feita na fábrica, junto com o arquiteto.",
        "Casas grandes também significam peças grandes. Planejamos a entrega para que tampos de ilha e placas de painel cheguem inteiros e passem pelas portas e escadas da casa.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Vinhedo",
      intro: "Em Vinhedo, pedras de destaque aparecem mais do que em outras cidades.",
      itens: [
        ["Ilha em quartzito", "Com cascata e veios casados nas laterais."],
        ["Lavabo em mármore", "Com cuba esculpida e painel na parede."],
        ["Painel de sala", "Parede de TV ou lareira em pedra natural."],
        ["Área externa", "Piscina, varanda e churrasqueira com pedra resistente ao sol."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Vinhedo",
      intro: "Como marmoraria em Vinhedo, trabalhamos muito com arquitetos, e isso pede mais etapas de aprovação.",
      itens: [
        ["Escolha da chapa", "Na fábrica, com o cliente e o arquiteto, ou por vídeo."],
        ["Plano de veios", "Mandamos o plano de corte para aprovação antes de cortar."],
        ["Condomínio", "Liberação da equipe e do caminhão combinada com antecedência."],
        ["Peças grandes", "Conferimos portas, escadas e acesso antes da entrega."],
      ],
    },
    cidade: {
      h2: "Da Festa da Uva às casas de alto padrão",
      ps: [
        "Vinhedo nasceu entre parreirais, e a Festa da Uva lembra isso todo verão. Hoje a cidade também é endereço de condomínios grandes, perto da Anhanguera e da Bandeirantes, com casas amplas e muita área de convívio.",
        "Esse perfil muda o que se espera de uma marmoraria em Vinhedo. O cliente quer ver a chapa, entender os veios e saber como a pedra vai envelhecer. Mármore branco em lavabo, quartzito em ilha e painel de pedra na sala aparecem aqui com mais frequência do que nas cidades vizinhas.",
        "Também há muita casa de fim de semana, usada por famílias de São Paulo. Nesses casos, combinamos a obra com o caseiro ou com o arquiteto, e mandamos fotos de cada etapa para quem está longe.",
      ],
    },
    pedras: {
      h2: "Pedras mais escolhidas em Vinhedo",
      intro: "Projetos de arquitetura pedem pedra com desenho bonito, e o nosso papel é cortar sem perder esse desenho.",
      itens: [
        ["Quartzito Taj Mahal", "Claro, com veios suaves. Muito usado em ilha com cascata."],
        ["Mármore Carrara", "Para lavabo e banheiro social, onde o uso é leve."],
        ["Granito Preto Absoluto", "Para cozinha gourmet e churrasqueira, sem medo de mancha."],
        ["Travertino", "Em painéis, pisos internos e escadas com visual mais quente."],
      ],
    },
    etapas: {
      h2: "Do projeto do arquiteto à pedra instalada",
      itens: [
        ["Leitura do projeto pela marmoraria em Vinhedo", "Conferimos medidas, recortes e detalhes de borda no desenho."],
        ["Escolha da chapa", "Na fábrica ou por vídeo, com o arquiteto junto, se ele quiser."],
        ["Plano de veios", "Mostramos onde cada parte da chapa vai ficar antes de cortar."],
        ["Entrega e montagem", "Conferimos o acesso da casa e instalamos com a nossa equipe."],
      ],
    },
    servicos: [
      ["ilha-cozinha", "A peça mais pedida à nossa marmoraria em Vinhedo, com cascata e veio que segue da tampa para a lateral."],
      ["bancada-lavabo", "Mármore branco ou ônix no lavabo social, onde a pedra é muito vista e pouco molhada."],
      ["paineis", "Painel de pedra na sala de pé direito alto, com as chapas casadas pelo desenho do veio."],
    ],
    faq: [
      ["Vocês trabalham com o meu arquiteto?", "Trabalhamos. Lemos o detalhamento, mandamos o plano de veios para aprovação e não falamos de preço sem a autorização do arquiteto, quando ele pede."],
      ["Posso escolher a chapa por vídeo?", "Pode. Fazemos vídeo da chapa inteira com boa luz. Para pedras de destaque, recomendamos a visita."],
      ["Atendem casas fora de condomínio em Vinhedo?", "Sim. Atendemos qualquer endereço na cidade."],
      ["Moro em São Paulo e tenho casa em Vinhedo. Dá para acompanhar de longe?", "Dá. Mandamos vídeo da chapa, o plano de corte e fotos da instalação. A visita só é necessária se você quiser."],
      ["O que pedir a uma marmoraria em Vinhedo antes de fechar?", "Peça o nome da pedra, a espessura, o tipo de borda e o plano de veios por escrito. Assim você compara orçamentos de igual para igual."],
    ],
  },
  {
    slug: "paulinia",
    nome: "Paulínia",
    title: "Marmoraria em Paulínia | Bancadas e Banheiros em Pedra",
    meta: "Marmoraria que atende Paulínia: bancadas de cozinha, banheiros, soleiras, escadas e troca de bancada, com medição no local e fábrica em Campinas.",
    h1: "Marmoraria em Paulínia",
    lead: "Paulínia tem muitas casas e condomínios novos. Atendemos desde a primeira bancada da casa até a troca de pedra em imóveis mais antigos.",
    img: "bancada-granito-preto-veios",
    imgAlt: "Bancada de granito preto em cozinha de casa",
    intro: {
      h2: "Primeira bancada e reforma, lado a lado",
      ps: [
        "A cidade cresceu bastante com loteamentos e condomínios novos, e isso aparece nos pedidos: muita casa recém-construída que precisa de todas as pedras de uma vez, de cozinha a soleira de porta.",
        "Ao mesmo tempo, os bairros mais antigos têm casas que já passaram da hora de trocar a bancada. Nesses casos, retiramos a pedra antiga e instalamos a nova no mesmo serviço, aproveitando cuba e torneira quando dá.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Paulínia",
      intro: "Casas térreas e sobrados com quintal são a maioria dos pedidos à marmoraria em Paulínia.",
      itens: [
        ["Pacote de casa nova", "Cozinha, banheiros, soleiras e peitoris no mesmo orçamento."],
        ["Troca de bancada", "Retirada da antiga e instalação da nova no mesmo dia."],
        ["Bancada de churrasqueira", "Para a área de lazer do quintal."],
        ["Soleiras e peitoris", "Para todas as portas e janelas da casa."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Paulínia",
      intro: "Nossa equipe chega rápido pela rodovia Zeferino Vaz.",
      itens: [
        ["Medição", "Agendamos em bloco quando a casa tem muitas peças."],
        ["Frete", "Aparece como item no orçamento."],
        ["Entrega", "Casas com muitas peças podem receber tudo de uma vez."],
        ["Garantia", "A mesma das obras em Campinas, escrita no contrato."],
      ],
    },
    cidade: {
      h2: "Cidade da refinaria, do teatro e dos bairros novos",
      ps: [
        "Paulínia é conhecida pela Replan, a grande refinaria da Petrobras, e também pelo Theatro Municipal e pelo antigo polo de cinema. Muita gente que trabalha no polo industrial mora na cidade, e isso explica a quantidade de bairros e condomínios novos.",
        "Para uma marmoraria em Paulínia, o pedido mais comum é o pacote da casa nova: bancada de cozinha, banheiros, lavanderia, soleiras e peitoris. Fazer tudo junto sai mais em conta e deixa a pedra igual em todos os cômodos.",
        "Quem trabalha em turno costuma ter horários diferentes. Por isso marcamos a medição e a instalação no dia que for melhor para a família, inclusive aos sábados pela manhã.",
      ],
    },
    pedras: {
      h2: "O que mais sai para as casas de Paulínia",
      intro: "Pedras resistentes e de preço justo. É o que mais cortamos como marmoraria em Paulínia para o dia a dia de família.",
      itens: [
        ["Granito Cinza Andorinha", "Barato, discreto e difícil de manchar. Ótimo para a casa toda."],
        ["Granito Preto São Gabriel", "Cozinha e churrasqueira, com visual mais forte."],
        ["Granito Branco Dallas", "Para quem quer cozinha clara sem pagar preço de quartzito."],
        ["Mármore Travertino", "Em lavabo ou banheiro social, quando se quer um toque diferente."],
      ],
    },
    etapas: {
      h2: "Como fazemos as pedras de uma casa inteira",
      itens: [
        ["Lista de peças", "Juntos, listamos cada bancada, soleira e peitoril da casa."],
        ["Medição em bloco pela marmoraria em Paulínia", "Uma visita só para medir todos os ambientes."],
        ["Corte na fábrica", "Todas as peças saem da mesma chapa ou do mesmo lote."],
        ["Instalação por etapa", "Seguimos a ordem da obra, para não atrapalhar pintor e eletricista."],
      ],
    },
    servicos: [
      ["bancadas-cozinha", "O pacote da casa nova em Paulínia começa pela cozinha, com a mesma pedra que vai para banheiro e lavanderia."],
      ["soleiras-peitoris", "Soleiras e peitoris de casa térrea saem da sobra da chapa da cozinha, e a pedra fica igual em todos os cômodos."],
      ["polimento", "Serviço que a marmoraria em Paulínia faz muito na pia de mármore dos bairros antigos que perdeu o brilho e ainda não precisa de troca."],
    ],
    faq: [
      ["Vocês fazem todas as pedras de uma casa nova?", "Fazemos. Cozinha, banheiros, lavabo, soleiras, peitoris e escada no mesmo orçamento, com uma medição e uma equipe."],
      ["Quanto tempo leva para trocar uma bancada?", "A troca é feita no dia da instalação, depois da medição e do corte. A data vai escrita no contrato."],
      ["O frete para Paulínia é caro?", "O frete aparece separado no orçamento. Como Paulínia fica perto de Campinas, ele não pesa muito no total."],
      ["Vocês instalam aos sábados?", "Sim, com horário combinado. Ajuda muito para quem trabalha em turno no polo industrial."],
      ["Por que contratar uma marmoraria em Paulínia que tem fábrica própria?", "Porque quem corta é quem instala. Se uma peça precisar de ajuste, resolvemos direto, sem empurrar a culpa para outra empresa."],
    ],
  },
  {
    slug: "indaiatuba",
    nome: "Indaiatuba",
    title: "Marmoraria em Indaiatuba | Pedra para Cozinha e Banheiro",
    meta: "Marmoraria que atende Indaiatuba: bancadas, ilhas, banheiros, escadas e áreas gourmet em pedra. Escolha da chapa, medição e instalação com data no contrato.",
    h1: "Marmoraria em Indaiatuba",
    lead: "Indaiatuba tem muitos condomínios de casas e apartamentos novos. Atendemos a cidade pela rodovia Santos Dumont, com a mesma equipe que mede e instala em Campinas.",
    img: "bancada-travertino",
    imgAlt: "Bancada de pedra clara em banheiro de casa",
    intro: {
      h2: "Muitas casas novas, muitas pedras de uma vez",
      ps: [
        "Indaiatuba cresceu com bairros planejados e condomínios, e muitos clientes nos procuram na fase final da obra, quando chega a hora de fechar cozinha, banheiros e área gourmet ao mesmo tempo.",
        "Como a cidade fica um pouco mais longe da fábrica do que as vizinhas de Campinas, organizamos a medição e a instalação para resolver o máximo possível em cada visita. Isso economiza frete e encurta a obra.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Indaiatuba",
      intro: "Quem chama uma marmoraria em Indaiatuba quase sempre tem casa térrea com área de lazer.",
      itens: [
        ["Cozinha e área gourmet", "Com a mesma pedra ou pedras que combinam."],
        ["Bancadas de banheiro", "Com cuba esculpida ou de embutir."],
        ["Borda de piscina", "Com pedra que não esquenta e não escorrega."],
        ["Escada de sobrado", "Com acabamento antiderrapante quando precisa."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Indaiatuba",
      intro: "Nossa fábrica fica em Campinas, então organizamos as visitas para reduzir idas e vindas.",
      itens: [
        ["Medição única", "Medimos todos os ambientes na mesma visita, sempre que possível."],
        ["Entrega programada", "Peças de vários ambientes vão juntas."],
        ["Frete", "Aparece como item separado no orçamento."],
        ["Escolha da chapa", "Por vídeo, para quem prefere não vir até a fábrica."],
      ],
    },
    cidade: {
      h2: "Parque Ecológico, Viracopos e bairros planejados",
      ps: [
        "Indaiatuba é famosa pelo Parque Ecológico, que corta a cidade de ponta a ponta, e por ficar ao lado do aeroporto de Viracopos. A cidade cresceu de forma organizada, com bairros planejados e muitos condomínios de casas térreas.",
        "Esse jeito de crescer pesa na escolha de uma marmoraria em Indaiatuba. As casas são novas, o cliente está terminando a obra e precisa de prazo certo, porque o mestre de obras e o marceneiro dependem da pedra para seguir.",
        "Também atendemos famílias que se mudam para a cidade por causa do trabalho perto do aeroporto e das indústrias. Para quem ainda não conhece a região, explicamos tudo pelo WhatsApp, com fotos e vídeos das pedras.",
      ],
    },
    pedras: {
      h2: "Pedras mais pedidas para Indaiatuba",
      intro: "Casas térreas com área gourmet pedem pedra bonita e fácil de cuidar, e é isso que a marmoraria em Indaiatuba mais entrega.",
      itens: [
        ["Granito Verde Ubatuba", "Escuro e muito resistente. Clássico em cozinha de casa."],
        ["Granito Branco Siena", "Claro, para cozinha e banheiro com visual leve."],
        ["Quartzito Branco", "Para a ilha ou a bancada gourmet, com mais destaque."],
        ["Pedra Hijau", "Borda de piscina com tom esverdeado e superfície fresca."],
      ],
    },
    etapas: {
      h2: "Como organizamos a obra em Indaiatuba",
      itens: [
        ["Estimativa por foto", "Com a planta ou fotos, mandamos uma estimativa antes de ir."],
        ["Uma visita de medição", "Medimos todos os ambientes de uma vez."],
        ["Aprovação por vídeo", "Você escolhe a chapa sem precisar vir até Campinas."],
        ["Entrega única", "Levamos as peças da casa toda na mesma viagem, sempre que dá."],
      ],
    },
    servicos: [
      ["cozinha-gourmet", "Área gourmet da casa térrea de condomínio, fechada junto com a cozinha para aproveitar a mesma chapa."],
      ["bancada-banheiro", "Banheiros da casa nova medidos todos na mesma visita, com cuba e nicho combinando."],
      ["piscina", "Borda antiderrapante para as piscinas de condomínio e das chácaras de Helvetia e Itaici."],
    ],
    faq: [
      ["Vale a pena contratar uma marmoraria de Campinas morando em Indaiatuba?", "Vale quando a fábrica organiza a obra para poucas visitas. Medimos tudo de uma vez e entregamos junto, e o frete vem separado no orçamento para você comparar."],
      ["Posso escolher a pedra sem ir a Campinas?", "Pode. Mandamos vídeo da chapa inteira, e você aprova por lá."],
      ["Atendem condomínios em Indaiatuba?", "Atendemos. Como muitos condomínios da cidade só liberam obra em dia útil, já marcamos a instalação dentro desse horário e mandamos o cadastro da equipe antes."],
      ["Qual o prazo de uma marmoraria em Indaiatuba para casa nova?", "Depende da quantidade de peças e da pedra escolhida. O prazo vai escrito no contrato, contado a partir da medição."],
      ["Posso combinar a entrega com o marceneiro?", "Pode e é o ideal. Medimos depois dos armários prontos e instalamos antes do acabamento final."],
    ],
  },
  {
    slug: "sumare",
    nome: "Sumaré",
    title: "Marmoraria em Sumaré | Bancadas e Troca de Pia",
    meta: "Marmoraria que atende Sumaré: troca de bancada e pia, bancadas de cozinha e banheiro, soleiras e escadas em granito, com orçamento item por item.",
    h1: "Marmoraria em Sumaré",
    lead: "Em Sumaré, a maior parte dos pedidos é de cozinha e banheiro: troca de pia velha, bancada nova em reforma e soleiras para a casa toda.",
    img: "bancada-cozinha-granito-preto",
    imgAlt: "Bancada de granito em cozinha reformada",
    intro: {
      h2: "Reforma bem feita com orçamento claro",
      ps: [
        "Muitos clientes de Sumaré estão reformando a cozinha ou o banheiro com orçamento contado. Para eles, o mais importante é saber exatamente o que está pagando e não ter surpresa no fim. Por isso o orçamento vem item por item: pedra, recortes, saia, retirada da antiga, frete e instalação.",
        "O granito nacional costuma ser a escolha mais certa nesses casos. Aguenta o uso pesado, tem preço acessível e dura muitos anos.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Sumaré",
      intro: "Cozinha e banheiro respondem pela maior parte do que fazemos como marmoraria em Sumaré.",
      itens: [
        ["Troca de pia de cozinha", "Retirada da antiga e instalação da nova."],
        ["Bancada de banheiro", "Com cuba de embutir, a opção mais econômica."],
        ["Soleiras e peitoris", "Para portas e janelas da casa toda."],
        ["Escada de granito", "Para sobrados, com degraus sob medida."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Sumaré",
      intro: "A cidade fica perto de Campinas pela Anhanguera.",
      itens: [
        ["Orçamento por foto", "Mande fotos e medidas aproximadas pelo WhatsApp."],
        ["Medição", "Agendada depois que você aprova a estimativa."],
        ["Retirada", "A bancada antiga sai no mesmo dia da instalação."],
        ["Aproveitamento", "Cuba e torneira são reaproveitadas quando estão boas."],
      ],
    },
    cidade: {
      h2: "De Nova Veneza ao centro, muita casa em reforma",
      ps: [
        "Sumaré fica na beira da Anhanguera e tem bairros bem diferentes entre si, como o distrito de Nova Veneza e a região central. Muitas casas foram construídas há décadas e estão passando agora pela primeira grande reforma.",
        "Por isso, o trabalho de uma marmoraria em Sumaré é muito de troca: tirar a pia de mármore antiga, que já está manchada ou trincada, e colocar granito novo no lugar. O mesmo vale para banheiros com bancada baixa ou cuba de louça velha.",
        "Em casa antiga, a parede raramente está no esquadro. Medimos com cuidado e ajustamos o corte para a pedra encostar bem, sem fresta entre a bancada e o azulejo.",
      ],
    },
    pedras: {
      h2: "Pedras de bom preço para reformas em Sumaré",
      intro: "Na reforma com orçamento contado, a pedra certa é a que dura e cabe no bolso. Estes são os granitos que mais saem.",
      itens: [
        ["Granito Cinza Andorinha", "O mais procurado para troca de pia. Preço baixo e boa resistência."],
        ["Granito Preto Via Láctea", "Escuro com pontos claros, disfarça respingos do dia a dia."],
        ["Granito Ocre Itabira", "Tom amarelado que combina com cozinhas de madeira."],
        ["Granito Branco Fortaleza", "Para quem quer clarear a cozinha gastando pouco."],
      ],
    },
    etapas: {
      h2: "Como é a troca de pia com a nossa marmoraria em Sumaré",
      itens: [
        ["Foto e medida", "Você manda pelo WhatsApp e recebe uma estimativa."],
        ["Medição no local", "Conferimos parede, armário e o tamanho da cuba."],
        ["Retirada da antiga", "No dia da instalação, a pedra velha sai e vai embora com a gente."],
        ["Pia nova no lugar pela marmoraria em Sumaré", "Instalamos, vedamos e deixamos tudo limpo no mesmo dia."],
      ],
    },
    servicos: [
      ["restauracao", "Antes de trocar a pia antiga, a marmoraria em Sumaré avalia pelas fotos se a mancha ou a trinca têm conserto."],
      ["bancada-granito", "Granito nacional para a reforma com orçamento contado, com retirada da pedra velha no mesmo dia."],
      ["soleiras-peitoris", "Soleira nova para quem trocou o piso da casa antiga, cortada na medida de cada porta."],
    ],
    faq: [
      ["Vocês trocam só a pedra da pia?", "Sim. Retiramos a pedra antiga, instalamos a nova e reaproveitamos cuba e torneira quando dá."],
      ["Qual o granito mais barato para cozinha?", "Os granitos nacionais mais comuns, como o Cinza Andorinha e alguns pretos, costumam ter o melhor preço. Mostramos as opções no orçamento."],
      ["Fica muito tempo sem pia?", "Não. A pedra antiga sai e a nova entra no mesmo dia da instalação."],
      ["Atendem Nova Veneza?", "Sim. Nova Veneza e todos os bairros de Sumaré, com o mesmo frete."],
      ["Como comparar orçamento de marmoraria em Sumaré?", "Veja se cada item está separado: pedra, recortes, retirada da antiga, frete e instalação. Orçamento com valor único esconde o que está sendo cobrado."],
    ],
  },
  {
    slug: "hortolandia",
    nome: "Hortolândia",
    title: "Marmoraria em Hortolândia | Bancadas e Soleiras em Granito",
    meta: "Marmoraria que atende Hortolândia: bancadas de cozinha e banheiro, troca de pia, soleiras e escadas em granito, com medição feita pela nossa equipe.",
    h1: "Marmoraria em Hortolândia",
    lead: "Somos a marmoraria em Hortolândia com fábrica própria, e o serviço é completo: medição, corte na nossa fábrica, instalação e retirada da pedra antiga.",
    img: "pedra-granito",
    imgAlt: "Chapa de granito usada em bancadas e soleiras",
    intro: {
      h2: "Casas e apartamentos em fase de acabamento",
      ps: [
        "Hortolândia tem muitos conjuntos de apartamentos e casas em loteamentos recentes. Uma parte grande dos pedidos vem de quem recebeu o imóvel com acabamento simples e quer trocar a bancada da cozinha e do banheiro por uma pedra melhor.",
        "Em apartamentos, a cozinha costuma ser compacta e a bancada é reta ou em L. Isso deixa a obra rápida e o orçamento previsível, desde que a medida seja tirada com os armários já instalados.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Hortolândia",
      intro: "Peças menores e obras rápidas são o nosso dia a dia na cidade.",
      itens: [
        ["Bancada de apartamento", "Reta ou em L, com recorte de cuba e cooktop."],
        ["Bancada de banheiro", "Com cuba de embutir ou esculpida."],
        ["Soleiras", "Para separar piso de cozinha, banheiro e sala."],
        ["Lavanderia", "Bancada com tanque embutido."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Hortolândia",
      intro: "A cidade fica a oeste de Campinas, perto da fábrica.",
      itens: [
        ["Medição", "Com os armários instalados, para a pedra assentar sem folga."],
        ["Elevador", "Conferimos se a peça passa antes de cortar."],
        ["Instalação", "Obras pequenas costumam ser instaladas em uma visita."],
        ["Frete", "Aparece separado no orçamento."],
      ],
    },
    cidade: {
      h2: "Uma cidade jovem, com muito imóvel recém-entregue",
      ps: [
        "Hortolândia já foi distrito de Sumaré e é uma das cidades mais jovens da região. Cresceu rápido, entre a Bandeirantes e a rodovia que leva a Monte Mor, com muitos conjuntos de apartamentos e loteamentos de casas.",
        "Quem procura marmoraria em Hortolândia geralmente acabou de pegar as chaves. O imóvel veio com pia de inox ou bancada simples, e o plano é trocar por granito na cozinha, no banheiro e na lavanderia, sem obra grande.",
        "Como os apartamentos são parecidos dentro do mesmo conjunto, a gente já conhece bem as medidas e os desafios de cada tipo de planta. Isso ajuda a dar uma estimativa mais certa logo no primeiro contato.",
      ],
    },
    pedras: {
      h2: "Granitos que a marmoraria em Hortolândia mais instala",
      intro: "Para imóvel recém-entregue, o melhor é pedra resistente e de manutenção simples. Esta é a lista que mais recomendamos.",
      itens: [
        ["Granito Preto São Gabriel", "Cozinha compacta fica elegante e fácil de limpar."],
        ["Granito Cinza Corumbá", "Neutro, combina com qualquer armário planejado."],
        ["Granito Branco Itaúnas", "Ajuda a clarear cozinha e banheiro pequenos."],
        ["Granito Marrom Absoluto", "Opção escura com tom mais quente que o preto."],
      ],
    },
    etapas: {
      h2: "Do apartamento novo à bancada de granito",
      itens: [
        ["Planta do imóvel", "Mande a planta ou fotos. Muitas vezes já conhecemos o modelo."],
        ["Armários prontos", "Medimos depois da marcenaria instalada, para não sobrar fresta."],
        ["Elevador e escada", "Conferimos se a peça passa antes de cortar."],
        ["Marmoraria em Hortolândia que instala em uma visita", "Cozinha, banheiro e lavanderia no mesmo dia, quando dá."],
      ],
    },
    servicos: [
      ["bancada-granito", "Troca da pia de inox do apartamento recém-entregue por granito, com cuidado para não estragar o azulejo."],
      ["bancada-banheiro", "Bancada para o banheiro compacto dos conjuntos, com cuba de embutir que cabe no espaço."],
      ["soleiras-peitoris", "Soleiras de porta e de box para o apartamento inteiro, medidas no mesmo dia da bancada."],
    ],
    faq: [
      ["Atendem apartamentos em Hortolândia?", "Sim. Conferimos antes se a peça passa pelo elevador e combinamos o horário com o condomínio."],
      ["Precisa ter os armários prontos para medir?", "Sim. A medida de corte é tirada com os armários instalados e nivelados."],
      ["Fazem bancada de lavanderia?", "Fazemos, com recorte para tanque de embutir ou tanque esculpido."],
      ["Vocês conseguem trocar a pia de inox por granito?", "Conseguimos. Retiramos a pia de inox, instalamos a bancada de granito com cuba e devolvemos a pia velha para você, se quiser."],
      ["Fazem o apartamento inteiro de uma vez?", "Fazemos. Cozinha, banheiro, lavanderia e soleiras com uma medição e uma instalação."],
    ],
  },
  {
    slug: "cambui",
    cidadePai: true,
    nome: "Cambuí",
    title: "Marmoraria no Cambuí, Campinas | Pedra para Apartamentos",
    meta: "Marmoraria que atende o Cambuí, em Campinas: troca de bancada em apartamento, cozinhas integradas e lavabos em pedra, com içamento quando precisa.",
    h1: "Marmoraria no Cambuí, em Campinas",
    lead: "O Cambuí é bairro de apartamento. Atendemos de prédios antigos com elevador pequeno a lançamentos com cozinha integrada.",
    img: "bancada-marmore-calacatta-dourado",
    imgAlt: "Bancada de mármore em cozinha de apartamento",
    intro: {
      h2: "Apartamento muda a logística da pedra",
      ps: [
        "No Cambuí, quase toda obra é em apartamento. Isso traz duas perguntas que precisam de resposta antes do corte: a peça passa pelo elevador? E, se não passar, o prédio permite içamento pela fachada?",
        "Nos prédios mais antigos do bairro, o elevador costuma ser pequeno. Às vezes a solução é dividir a bancada com uma emenda bem posicionada; às vezes é içar a peça inteira. A decisão é tomada na medição, com você e com o síndico.",
      ],
    },
    obras: {
      h2: "O que mais fazemos no Cambuí",
      intro: "Reforma de apartamento é a obra mais comum no bairro.",
      itens: [
        ["Troca de bancada", "Cozinha de prédio antigo com pia de mármore manchada ou granito trincado. Tiramos a pedra velha sem quebrar o azulejo e instalamos a nova no mesmo dia."],
        ["Cozinha integrada", "Na reforma que derruba a parede da sala, a [ilha](/bancadas/ilha/) ou o balcão em quartzito vira o centro do apartamento."],
        ["Lavabo", "Bancada suspensa em mármore com cuba esculpida, que cabe no lavabo pequeno dos apartamentos do bairro."],
        ["Banheiro", "Bancada, soleira e nicho de box na mesma pedra, para o banheiro parecer maior e mais limpo."],
      ],
    },
    atendimento: {
      h2: "Como atendemos no Cambuí",
      intro: "Regras de condomínio pesam tanto quanto a medida.",
      itens: [
        ["Elevador", "Na medição, medimos a cabine e as portas do prédio junto com a cozinha. É isso que define se a bancada vem inteira ou com emenda."],
        ["Içamento", "Quando a peça não passa, combinamos o içamento pela fachada com a administração e o síndico."],
        ["Horário", "O prédio diz o horário de obra e de uso do elevador de serviço, e a equipe chega dentro dele."],
        ["Proteção", "Forramos elevador, corredor e piso do apartamento antes de entrar com a pedra."],
      ],
    },
    servicos: ["bordas-bancada", "ilha-cozinha", "bancada-lavabo"],
    faq: [
      ["A bancada passa no elevador do meu prédio?", "Medimos o elevador na visita de medição. Se a peça não passar, propomos uma emenda bem posicionada ou o içamento pela fachada."],
      ["O condomínio precisa autorizar?", "Para obras e içamento, sim. Mandamos os dados da equipe e seguimos o horário de obra do prédio."],
      ["Dá para trocar a bancada sem quebrar o azulejo?", "Na maioria dos casos, sim. Retiramos a pedra antiga com cuidado e avaliamos o frontão antes."],
    ],
  },
  {
    slug: "nova-campinas",
    cidadePai: true,
    nome: "Nova Campinas",
    title: "Marmoraria em Nova Campinas | Casas de Alto Padrão",
    meta: "Marmoraria que atende Nova Campinas: reformas de casas com mármore, quartzito, escadas e lavabos em pedra. Escolha da chapa na fábrica e plano de veios.",
    h1: "Marmoraria em Nova Campinas",
    lead: "Nova Campinas é bairro de casas amplas, muitas passando por reforma completa. Aqui a pedra costuma ser escolhida pela beleza e com calma.",
    img: "pedra-marmore",
    imgAlt: "Chapa de mármore branco com veios cinza",
    intro: {
      h2: "Reformas de casa, com pedra escolhida a dedo",
      ps: [
        "Em Nova Campinas, muitas obras são reformas de casas construídas há décadas, que ganham cozinha nova, banheiros refeitos e às vezes uma escada nova. É comum o projeto vir de um arquiteto, e a escolha da chapa ser feita na fábrica, com tempo.",
        "Reforma de casa antiga tem uma particularidade: paredes fora de esquadro e pisos fora de nível. A medição técnica é o que garante que uma pedra nobre, que não pode ser cortada de novo, encaixe na primeira vez.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Nova Campinas",
      intro: "Pedras nobres aparecem mais nas casas do bairro.",
      itens: [
        ["Escada de mármore", "Degrau e espelho com o veio planejado, para a escada da sala parecer feita de uma peça só."],
        ["Cozinha em quartzito", "Ilha e bancadas saindo da mesma chapa, para o desenho seguir de uma peça para a outra."],
        ["Lavabo de destaque", "O lavabo social é onde a casa aceita uma pedra mais ousada: ônix, mármore de veio forte ou quartzito raro."],
        ["Restauração", "Piso e escada de mármore das casas mais antigas do bairro recuperam o brilho com [polimento](/restauracao/polimento/), sem trocar a pedra."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Nova Campinas",
      intro: "Casas em reforma pedem atenção a medidas e acabamentos.",
      itens: [
        ["Visita à fábrica", "A fábrica fica perto, e dá para escolher a chapa com calma, ao lado do arquiteto."],
        ["Medição", "Casa antiga tem parede fora de esquadro e piso fora de nível. Medimos ponto a ponto antes de cortar pedra nobre."],
        ["Plano de veios", "Mandamos a foto da chapa marcada com cada peça, e você ou o arquiteto aprovam antes do corte."],
        ["Restauro", "Antes de vender pedra nova, avaliamos se a pedra que já está na casa pode ser recuperada."],
      ],
    },
    servicos: ["escada-marmore", "bancada-quartzito", "restauracao"],
    faq: [
      ["Vale restaurar o mármore antigo da casa?", "Muitas vezes, sim. O polimento tira riscos e marcas de superfície e sai mais barato que trocar. Avaliamos antes de orçar."],
      ["Vocês trabalham com o arquiteto da reforma?", "Sim. Lemos o projeto e mandamos o plano de veios para aprovação antes do corte."],
      ["Paredes antigas atrapalham a bancada?", "Não, desde que a medição seja feita no local. É nela que ajustamos o corte às paredes fora de esquadro."],
    ],
  },
  {
    slug: "barao-geraldo",
    cidadePai: true,
    nome: "Barão Geraldo",
    title: "Marmoraria em Barão Geraldo, Campinas | Bancadas e Escadas",
    meta: "Marmoraria que atende Barão Geraldo, em Campinas: casas, condomínios e apartamentos perto da Unicamp. Bancadas, banheiros, escadas e troca de pia.",
    h1: "Marmoraria em Barão Geraldo",
    lead: "Barão Geraldo mistura casas de família, condomínios e apartamentos perto da Unicamp. Atendemos de troca de pia a cozinha nova.",
    img: "bancada-granito-preto-veios",
    imgAlt: "Bancada de granito em cozinha de casa",
    intro: {
      h2: "Um distrito com imóveis de todo tipo",
      ps: [
        "Barão Geraldo tem casas antigas de famílias que vivem ali há muito tempo, condomínios mais recentes e muitos apartamentos e casas de aluguel por causa da Unicamp e da PUC. Cada um desses imóveis pede um tipo de obra.",
        "Proprietários que alugam costumam querer uma bancada resistente e de boa relação de custo, que aguente inquilinos e dure anos. Já as famílias que reformam a casa própria tendem a escolher com mais calma, às vezes com ilha e área gourmet.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Barão Geraldo",
      intro: "A mistura de imóveis aparece nos pedidos.",
      itens: [
        ["Bancada para imóvel de aluguel", "Granito escuro de bom custo, que aguenta a troca de morador sem marcar e sem pedir cuidado especial."],
        ["Troca de pia", "Nas casas antigas do distrito, a pia velha sai inteira e a nova entra com o corte ajustado à parede."],
        ["Cozinha com ilha", "Nas casas reformadas e nos condomínios novos, a ilha ganha espaço para refeição rápida."],
        ["Escada", "Sobrado com escada de granito, com degrau de borda arredondada e faixa antiderrapante quando precisa."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Barão Geraldo",
      intro: "O distrito fica ao norte de Campinas, a caminho de Paulínia.",
      itens: [
        ["Medição", "Marcada pelo WhatsApp, com a mesma equipe que atende o resto de Campinas."],
        ["Imóvel alugado", "Combinamos o acesso com o dono e com quem mora no imóvel, e mandamos fotos para o dono que não pode ir."],
        ["Condomínio", "A portaria recebe antes o nome da equipe e a placa do veículo."],
        ["Retirada", "A bancada velha sai no dia da instalação, e o imóvel fica pronto para o próximo morador."],
      ],
    },
    servicos: ["polimento", "bancada-granito", "escada-granito"],
    faq: [
      ["Qual pedra usar em imóvel de aluguel?", "Granito nacional. Aguenta uso pesado, quase não mancha nas cores escuras e tem bom custo. É a escolha que menos dá dor de cabeça entre um inquilino e outro."],
      ["Vocês combinam a obra com o inquilino?", "Sim. Agendamos medição e instalação com quem está no imóvel, com o seu aval."],
      ["Atendem condomínios em Barão Geraldo?", "Atendemos. Mandamos os dados da equipe para a portaria antes da visita."],
    ],
  },
  {
    slug: "sousas",
    cidadePai: true,
    nome: "Sousas",
    title: "Marmoraria em Sousas, Campinas | Pedra para Casas e Chácaras",
    meta: "Marmoraria que atende Sousas, em Campinas: casas, chácaras e condomínios com áreas gourmet, piscinas, lareiras e escadas em pedra resistente ao tempo.",
    h1: "Marmoraria em Sousas",
    lead: "Em Sousas, muitas casas têm área externa grande, lareira e churrasqueira. A pedra precisa aguentar sol, chuva e serra fria.",
    img: "area-gourmet-churrasqueira-granito",
    imgAlt: "Área gourmet com churrasqueira e bancada de granito em casa de campo",
    intro: {
      h2: "Casa de campo pede pedra para área externa",
      ps: [
        "Sousas tem um jeito de interior dentro de Campinas: casas em terrenos grandes, chácaras e condomínios cercados de verde. Por isso uma parte grande dos pedidos é para fora de casa: área gourmet, borda de piscina, lareira, escada externa e capeamento de muro.",
        "Pedra em área externa precisa de escolha diferente. Ela recebe sol forte, chuva e, nas noites frias, aquecimento da lareira. Granito e pedras rústicas como a Miracema e a São Tomé funcionam bem; mármore e quartzo, não.",
      ],
    },
    obras: {
      h2: "O que mais fazemos em Sousas",
      intro: "Áreas externas e lareiras são mais comuns aqui que no resto da cidade.",
      itens: [
        ["Lareira", "Revestimento e boca de lareira em pedra que aguenta calor, para as noites frias da serra."],
        ["Área gourmet", "Bancada e churrasqueira em granito escuro, que esconde gordura e quase não mancha."],
        ["Borda de piscina", "Pedra que esquenta pouco no sol e não fica lisa quando molha, como a São Tomé e a basaltina."],
        ["Muros e fachadas", "Filetes de pedra rústica e capa de muro com pingadeira, para a chuva não manchar a parede."],
      ],
    },
    atendimento: {
      h2: "Como atendemos em Sousas",
      intro: "Acesso e terreno pesam no dia da entrega.",
      itens: [
        ["Acesso", "Pedimos fotos da rua e do portão para escolher o veículo certo para subir até a casa."],
        ["Terreno", "Em terreno com desnível, levamos as peças em carrinho próprio até o ponto de instalação."],
        ["Condomínio", "A liberação da equipe e do caminhão fica combinada antes da visita."],
        ["Pedra externa", "Onde molha, indicamos acabamento flameado ou levigado no lugar do polido."],
      ],
    },
    servicos: ["lareiras-churrasqueiras", "piscina", "revestimentos"],
    faq: [
      ["Qual pedra usar em área externa?", "Granito com acabamento flameado ou escovado, e pedras rústicas como Miracema e São Tomé. Mármore e quartzo não são indicados no sol."],
      ["Fazem lareira em pedra?", "Fazemos o revestimento e a boca da lareira, com pedra que aguenta o calor."],
      ["Atendem chácaras fora de condomínio?", "Sim. Só conferimos antes o acesso do caminhão até a casa."],
    ],
  },
  {
    slug: "alphaville-campinas",
    cidadePai: true,
    nome: "Alphaville Campinas",
    title: "Marmoraria no Alphaville Campinas | Pedra em Condomínio",
    meta: "Marmoraria que atende o Alphaville Campinas: casas em condomínio com cozinha, ilha, lavabo, escada e área gourmet em pedra, seguindo as regras de obra.",
    h1: "Marmoraria no Alphaville Campinas",
    lead: "Casas em condomínio fechado, quase sempre com projeto de arquitetura e regras de obra bem definidas. A pedra precisa caber nos dois.",
    img: "ilha-cozinha-branca-cascata",
    imgAlt: "Ilha de cozinha com cascata em casa de condomínio",
    intro: {
      h2: "Projeto de arquitetura e regra de condomínio",
      ps: [
        "No Alphaville Campinas, a maior parte das obras é casa nova ou reforma grande em condomínio fechado, com arquiteto envolvido desde o começo. A pedra aparece em muitos ambientes ao mesmo tempo: cozinha com ilha, lavabo, suítes, escada e área gourmet.",
        "Os condomínios têm horário de obra, cadastro de prestadores e regras para entrada de caminhão. Nada disso é problema se for organizado antes; vira atraso se for descoberto no dia da entrega.",
      ],
    },
    obras: {
      h2: "O que mais fazemos no Alphaville Campinas",
      intro: "Casas inteiras com pedra em vários ambientes.",
      itens: [
        ["Ilha e cozinha", "Ilha com cascata em quartzito ou ultracompacta, desenhada junto com o projeto de marcenaria."],
        ["Lavabo", "Bancada suspensa e painel de parede saindo da mesma chapa, com o veio continuando de uma peça para a outra."],
        ["Escada", "Degraus e espelhos com o veio planejado, medidos depois do concreto curado."],
        ["Área gourmet e piscina", "Bancada, churrasqueira e borda de piscina pensadas juntas para a área de lazer ter uma pedra só."],
      ],
    },
    atendimento: {
      h2: "Como atendemos no Alphaville",
      intro: "Organizamos a obra dentro das regras do condomínio.",
      itens: [
        ["Cadastro", "Mandamos os dados da equipe e do veículo para você ou para a administração antes da primeira visita."],
        ["Regras de obra", "Seguimos o horário, o uso de caçamba e as regras de descarga do condomínio."],
        ["Arquiteto", "Lemos o detalhamento do projeto e mandamos o plano de corte para aprovação antes de cortar."],
        ["Cronograma", "Instalamos tudo de uma vez ou por ambiente, na ordem da obra."],
      ],
    },
    servicos: ["ilha-cozinha", "bancada-lavabo", "escada-marmore"],
    faq: [
      ["Vocês fazem o cadastro no condomínio?", "Mandamos os dados da equipe e do veículo para você ou para a administração antes da primeira visita."],
      ["Dá para entregar tudo de uma vez?", "Dá, ou por etapas, conforme o cronograma da obra. Combinamos com você e com o arquiteto."],
      ["Trabalham com o meu arquiteto?", "Sim. Recebemos o detalhamento e mandamos o plano de corte para aprovação."],
    ],
  },
  {
    slug: "swiss-park",
    cidadePai: true,
    nome: "Swiss Park",
    title: "Marmoraria no Swiss Park, Campinas | Pedra em Condomínio",
    meta: "Marmoraria que atende o Swiss Park, em Campinas: casas em condomínio com cozinhas, banheiros, escadas e áreas de lazer em pedra, com medição e instalação.",
    h1: "Marmoraria no Swiss Park",
    lead: "O Swiss Park é um bairro planejado de condomínios de casas. Atendemos obras novas e reformas, sempre dentro das regras de cada condomínio.",
    img: "escada-granito-claro",
    imgAlt: "Escada de granito claro em sobrado de condomínio",
    intro: {
      h2: "Sobrados em condomínio, do acabamento à reforma",
      ps: [
        "Boa parte das casas do Swiss Park são sobrados em condomínio, construídos em fases. Hoje convivem casas recém-entregues, que precisam de todas as pedras, e casas que já estão na primeira reforma, trocando bancada ou modernizando a cozinha.",
        "Em sobrado, a escada é peça central da casa e uma das primeiras coisas que se vê na entrada. Por isso ela aparece com frequência nos pedidos do bairro, junto com cozinha e banheiros.",
      ],
    },
    obras: {
      h2: "O que mais fazemos no Swiss Park",
      intro: "Sobrados pedem escada, e escada pede atenção.",
      itens: [
        ["Escada de sobrado", "Granito ou mármore, com cada degrau medido um a um, porque raramente dois têm a mesma medida."],
        ["Cozinha", "Bancada, ilha ou balcão que liga a cozinha à sala, comum nas casas de planta aberta."],
        ["Banheiros", "Bancadas, soleiras e nichos de box, medidos todos na mesma visita."],
        ["Área de lazer", "Bancada de churrasqueira e borda de piscina para o quintal da casa."],
      ],
    },
    atendimento: {
      h2: "Como atendemos no Swiss Park",
      intro: "Cada condomínio do bairro tem as suas regras.",
      itens: [
        ["Cadastro", "Os dados da equipe chegam à portaria antes da visita."],
        ["Horário", "Cada condomínio do bairro tem o seu horário de obra, e marcamos a instalação dentro dele."],
        ["Escada", "Medimos só depois que a estrutura de concreto está pronta e curada, para o degrau não ficar torto."],
        ["Entrega", "As peças chegam numeradas na ordem de instalação, e a obra anda mais rápido."],
      ],
    },
    servicos: ["escada-granito", "bancadas-cozinha", "bancada-banheiro"],
    faq: [
      ["Quando medir a escada do sobrado?", "Depois que a estrutura de concreto estiver pronta e curada. Medimos cada degrau, porque raramente são todos iguais."],
      ["Escada de granito ou de mármore?", "Granito aguenta mais o tráfego e não marca com produtos. Mármore é mais nobre, mas pede mais cuidado."],
      ["Atendem todos os condomínios do bairro?", "Sim. Seguimos as regras de cada um."],
    ],
  },
  {
    slug: "taquaral",
    cidadePai: true,
    nome: "Taquaral",
    title: "Marmoraria no Taquaral, Campinas | Casas e Apartamentos",
    meta: "Marmoraria que atende o Taquaral, em Campinas: troca de bancada em casas e apartamentos, cozinhas, banheiros e escadas em pedra, com orçamento item por item.",
    h1: "Marmoraria no Taquaral",
    lead: "O Taquaral, em volta da lagoa, tem casas térreas, sobrados e prédios. Atendemos reformas de todos os tamanhos no bairro.",
    img: "bancada-cozinha-granito-preto",
    imgAlt: "Bancada de granito em cozinha reformada",
    intro: {
      h2: "Casas que estão sendo renovadas",
      ps: [
        "Muitas casas do Taquaral foram construídas há décadas e estão sendo reformadas, por quem mora há muito tempo ou por novas famílias que acabaram de comprar. As obras mais comuns são cozinha, banheiros e, nos sobrados, a escada.",
        "Os prédios do bairro trazem outro tipo de pedido: troca de bancada em cozinha de apartamento, com retirada da pedra antiga e cuidado com elevador e áreas comuns.",
      ],
    },
    obras: {
      h2: "O que mais fazemos no Taquaral",
      intro: "Reforma é a palavra que mais aparece nos pedidos do bairro.",
      itens: [
        ["Troca de bancada", "Nas casas e nos prédios antigos do bairro, a pedra velha sai e a nova entra no mesmo dia."],
        ["Cozinha", "Na casa térrea que ganhou cozinha aberta, a bancada em L vira balcão para a sala."],
        ["Banheiro", "Bancada e soleira novas para o banheiro que trocou o piso na reforma."],
        ["Escada", "Sobrados antigos trocam a escada de granitina por granito ou mármore."],
      ],
    },
    atendimento: {
      h2: "Como atendemos no Taquaral",
      intro: "O bairro fica perto da fábrica, o que facilita a obra.",
      itens: [
        ["Orçamento por item", "Cada peça vem com o seu valor, e você decide o que faz agora e o que deixa para depois."],
        ["Prédios", "Conferimos elevador e áreas comuns na medição."],
        ["Casas", "Nas casas térreas, a pedra entra pela garagem ou pelo corredor lateral."],
        ["Retirada", "A pedra velha sai com a equipe no dia da instalação."],
      ],
    },
    servicos: ["reparo-trincas", "bancada-banheiro", "restauracao"],
    faq: [
      ["Dá para recuperar o piso antigo de mármore da casa?", "Muitas vezes, sim. O polimento tira riscos e marcas e devolve o brilho sem trocar a pedra."],
      ["Vocês trocam a bancada sem mexer no armário?", "Na maioria das vezes, sim. Retiramos a pedra antiga com cuidado e instalamos a nova sobre o mesmo armário."],
      ["Atendem prédios do Taquaral?", "Sim. Conferimos o elevador e combinamos o horário com o condomínio."],
    ],
  },
];

const locais = LUGARES.map(local);
const cidades = locais.filter((l) => !l.bairro);
const bairros = locais.filter((l) => l.bairro);
const resumoDe = (slug) => LUGARES.find((l) => l.slug === slug).lead;
const cardLocal = (l) => [l.nome, l.url, resumoDe(l.url.split("/").filter(Boolean).pop())];

const hub = {
  url: "/onde-atendemos/",
  nome: "Onde atendemos",
  schema: "CollectionPage",
  title: "Onde Atendemos | Campinas, Valinhos, Vinhedo e Região",
  meta: "A Marmoraria Campinas atende Campinas, Valinhos, Vinhedo, Paulínia, Sumaré, Hortolândia e Indaiatuba, com medição, corte na fábrica e instalação.",
  h1: "Onde atendemos",
  eyebrow: "Campinas e região",
  lead: "Atendemos Campinas e as cidades vizinhas com a mesma equipe que mede, corta e instala. O frete aparece separado no orçamento.",
  img: "fabrica-corte-de-pedra-campinas",
  imgAlt: "Fábrica de pedra da Marmoraria Campinas",
  ld: [{
    "@type": "ItemList",
    itemListElement: locais.map((l, i) => ({ "@type": "ListItem", position: i + 1, name: l.nome, url: "https://www.marmorariacampinas.com.br" + l.url })),
  }],
  blocos: [
    { tipo: "links", h2: "Cidades", intro: "Cidades vizinhas onde fazemos medição e instalação. Em Campinas atendemos a cidade inteira, a partir da fábrica.", itens: [["Campinas", "/", "A fábrica fica aqui. Medição, escolha da chapa e instalação saem daqui para todos os bairros."], ...cidades.map(cardLocal)] },
    { tipo: "links", h2: "Bairros de Campinas", intro: "Bairros de onde mais vêm pedidos. Atendemos também Joaquim Egídio, Gramado, Mansões Santo Antônio e o restante da cidade.", itens: bairros.map(cardLocal) },
    {
      tipo: "faq",
      h2: "Dúvidas sobre a área de atendimento",
      itens: [
        ["Minha cidade não está na lista. Vocês atendem?", "Fale com a gente pelo WhatsApp. Avaliamos o deslocamento e, se der, o frete vem separado no orçamento."],
        ["O frete muda de uma cidade para outra?", "Muda conforme a distância e o acesso. Ele aparece como item separado no orçamento."],
        ["A garantia é a mesma fora de Campinas?", "É a mesma, escrita no contrato, em qualquer cidade que atendemos."],
      ],
    },
  ],
};

export const LOCAIS = [hub, ...locais];
