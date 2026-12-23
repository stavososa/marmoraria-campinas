// Página Sobre (/a-marmoraria/): a página de entidade da empresa. Define quem é a Marmoraria Campinas,
// o que faz, onde fica e para quem trabalha, e liga para todos os hubs (pedras, serviços, cidades).
// O schema da empresa parte do mesmo nó da home (#empresa), para endereço, telefone e horário nunca divergirem.
import { readFileSync } from "node:fs";
import { MATERIAIS } from "./materiais.mjs";

const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const empresa = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"]
  .find((n) => n["@id"]?.endsWith("/#empresa"));
if (!empresa) throw new Error("index.html sem o nó #empresa no JSON-LD");

export const SOBRE = {
  url: "/a-marmoraria/",
  nome: "Sobre",
  schema: "AboutPage",
  title: "Sobre a Marmoraria Campinas | Fábrica, Equipe e Método",
  meta: "A Marmoraria Campinas corta e instala bancadas, escadas e pisos em pedra na fábrica própria em Campinas. Conheça a equipe, o método e as garantias.",
  h1: "Marmoraria Campinas: quem somos e como trabalhamos",
  eyebrow: "Sobre nós",
  lead: "A Marmoraria Campinas é uma marmoraria com fábrica própria em Campinas, SP. Cortamos, acabamos e instalamos bancadas, escadas, pisos, banheiros e áreas gourmet em granito, quartzito, mármore, quartzo e outras pedras, com medição feita pela nossa equipe, contrato e nota fiscal.",
  img: "fabrica-corte-de-pedra-campinas",
  imgAlt: "Fábrica da Marmoraria Campinas com chapas de pedra e máquina de corte",
  contato: {
    h2: "Fale com a Marmoraria Campinas",
    p: "Conte o que você quer fazer e mande fotos ou o projeto. Quem responde é a nossa equipe, não um robô.",
  },
  ld: [{
    ...empresa,
    knowsAbout: [
      "Marmoraria", "Corte de pedra sob medida", "Medição técnica de bancadas", "Instalação de bancadas",
      "Polimento e restauração de pedras", ...MATERIAIS.map((m) => m.nome),
    ],
  }],
  blocos: [
    {
      tipo: "lista",
      eyebrow: "Ficha da empresa",
      h2: "A Marmoraria Campinas em poucas linhas",
      intro: "Os dados que identificam a empresa, iguais no site, no contrato e na nota fiscal.",
      itens: [
        ["Nome", "Marmoraria Campinas"],
        ["O que é", "Marmoraria: empresa que transforma chapas de pedra em peças sob medida e instala na obra."],
        ["Fábrica e showroom", "Av. Francisco Glicério, 1757, Centro, Campinas, SP, CEP 13012-000"],
        ["WhatsApp e e-mail", "WhatsApp pelo botão do site e contato@marmorariacampinas.com"],
        ["Horário", "Segunda a sexta, das 8h às 18h. Sábado, das 8h às 12h."],
        ["Cidades atendidas", "Campinas, Valinhos, Vinhedo, Paulínia, Sumaré, Hortolândia e Indaiatuba"],
        ["Pedras", "Granito, quartzito, mármore, quartzo, ultracompactas, porcelanato e pedras rústicas"],
        ["Documentos", "Orçamento por item, contrato com data de instalação e nota fiscal em todo serviço"],
      ],
    },
    {
      tipo: "texto",
      h2: "O que a Marmoraria Campinas faz, e o que não faz",
      img: "amostras-granito-quartzito-marmore-quartzo",
      imgAlt: "Amostras de granito, quartzito, mármore e quartzo lado a lado",
      ps: [
        "Uma marmoraria compra chapas de pedra, corta cada peça na medida do lugar, faz o acabamento das bordas e dos recortes e instala na casa ou na obra. A Marmoraria Campinas faz todas essas etapas com equipe própria, da medição à vedação final.",
        "O corte acontece na nossa fábrica em Campinas. Não somos revenda de chapa nem intermediários: quem mede, corta e instala é a mesma empresa, e por isso a responsabilidade pela peça também é uma só.",
        "A Marmoraria Campinas não faz a obra inteira. Alvenaria, marcenaria, hidráulica e elétrica ficam com outros profissionais. Nossa parte é a pedra, e combinamos as datas com quem cuida do resto da obra.",
      ],
    },
    {
      tipo: "cards",
      h2: "Os compromissos da Marmoraria Campinas",
      intro: "Valem para qualquer serviço, da troca de uma pia a uma casa inteira.",
      itens: [
        ["Fábrica própria", "Cortamos e acabamos as peças aqui em Campinas. O corte não é terceirizado."],
        ["Chapa aprovada por você", "Você vê a chapa inteira na fábrica ou por vídeo antes de qualquer corte."],
        ["Medida por nossa conta", "Medimos no local. Se a peça não encaixar por erro da nossa medida, refazemos."],
        ["Orçamento por item", "Pedra, recortes, acabamentos, frete e instalação aparecem em linhas separadas."],
        ["Data no contrato", "O prazo é definido depois da medição e a data de instalação vai escrita."],
        ["Nota fiscal", "Todo serviço sai com nota fiscal em nome da Marmoraria Campinas."],
      ],
    },
    {
      tipo: "etapas",
      eyebrow: "Como trabalhamos",
      h2: "Do primeiro contato à pedra instalada",
      itens: [
        ["Conversa e orçamento", "Você conta o que quer por telefone ou na fábrica, manda fotos ou o projeto e recebe o orçamento item por item."],
        ["Medição técnica", "Com armários e paredes prontos, nossa equipe mede no local. É essa medida que vale para o corte."],
        ["Escolha da chapa", "Você aprova a chapa que será cortada, vendo os veios e a cor da peça real, não só a amostra."],
        ["Corte e acabamento", "Na fábrica, a chapa vira peça: recortes de cuba e cooktop, bordas, saia e frontão."],
        ["Instalação e vedação", "A equipe leva, instala, nivela e veda as peças, protegendo piso e marcenaria durante o serviço."],
      ],
    },
    {
      tipo: "texto",
      h2: "Por que a Marmoraria Campinas trabalha desse jeito",
      ps: [
        "Pedra cortada sob medida não volta para a prateleira. Quem compra uma bancada não consegue testar antes, e a maioria das pessoas não sabe julgar se a chapa é boa, se a medida está certa ou se o orçamento está completo.",
        "Os compromissos da Marmoraria Campinas existem para tirar esse risco do cliente. Ver a chapa antes do corte resolve o medo de receber uma pedra diferente da amostra. A medida sob nossa responsabilidade resolve o medo da peça que não encaixa. O orçamento em linhas resolve a surpresa do item que ficou de fora.",
        "A bancada costuma ser uma das últimas etapas da obra, quando a família já está cansada e sem pia. Por isso a data de instalação vai no contrato: para o cliente saber quando volta a usar a cozinha.",
      ],
    },
    {
      tipo: "materiais",
      eyebrow: "Pedras",
      h2: "Pedras que a Marmoraria Campinas corta e instala",
      intro: "Cada pedra tem uma página com uso indicado, cuidados e acabamentos. As quatro primeiras são as mais pedidas.",
      itens: [
        ["granito", "Aguenta calor e risco e tem o melhor custo. É a pedra mais usada em cozinha, área gourmet e escada."],
        ["quartzito", "Pedra natural com visual de mármore e dureza próxima à do granito. Pede selante para não absorver óleo."],
        ["marmore", "Veios marcantes e acabamento nobre. Mancha com limão e vinagre, por isso indicamos para banheiro, lavabo e parede."],
        ["quartzo", "Superfície industrializada de cor uniforme, que quase não mancha. Panela quente direto na pedra deve ser evitada."],
      ],
    },
    {
      tipo: "lista",
      eyebrow: "Para quem fazemos",
      h2: "Para quem a Marmoraria Campinas trabalha",
      intro: "A mesma fábrica atende pessoas com necessidades bem diferentes.",
      itens: [
        ["Quem está reformando", "Precisa de explicação simples, prazo firme e de não ficar semanas sem pia."],
        ["Quem está construindo", "Quer escolher a chapa com calma, ver os veios e acompanhar o corte com hora marcada na fábrica."],
        ["Arquitetos e designers", "Recebem projeto técnico das peças e prazo combinado. Não falamos de preço com o cliente final sem autorização."],
        ["Marceneiros e lojas de planejados", "Combinam a medição com a montagem dos móveis, para a pedra entrar logo depois."],
        ["Construtoras e empreiteiros", "Contam com corte fiel ao detalhamento e entregas encaixadas no cronograma da obra."],
        ["Comércio e empresas", "Restaurantes, clínicas e salões com bancadas, balcões e sanitários feitos para uso intenso."],
      ],
    },
    {
      tipo: "links",
      h2: "Serviços da Marmoraria Campinas",
      intro: "Cada grupo de serviço tem a sua página, com preços, prazos e dúvidas.",
      itens: [
        ["Bancadas em pedra", "/bancadas/", "Cozinha, ilha, área gourmet, lavanderia e varanda."],
        ["Banheiro e lavabo", "/banheiro/", "Bancadas, cubas esculpidas e revestimentos."],
        ["Escadas", "/escadas/", "Degraus e espelhos em granito e mármore."],
        ["Pisos e acabamentos", "/pisos/", "Pisos, soleiras, peitoris, rodapés e pingadeiras."],
        ["Polimento e restauração", "/restauracao/", "Brilho, manchas, trincas e impermeabilização."],
        ["Para empresas", "/comercial/", "Gastronomia, saúde, beleza, construtoras e parceiros."],
      ],
    },
    {
      tipo: "texto",
      h2: "Onde fica e onde atende a Marmoraria Campinas",
      ps: [
        "A fábrica e o showroom da Marmoraria Campinas ficam na Av. Francisco Glicério, 1757, no Centro de Campinas. A visita é aberta em horário comercial, e com hora marcada você vê as chapas inteiras e o corte das peças.",
        "A equipe de medição e instalação atende Campinas, Valinhos, Vinhedo, Paulínia, Sumaré, Hortolândia e Indaiatuba. Em condomínio, fazemos o cadastro da equipe e seguimos os horários de obra do prédio.",
      ],
    },
    {
      tipo: "links",
      h2: "Cidades atendidas pela Marmoraria Campinas",
      itens: [
        ["Campinas", "/", "Fábrica, showroom e atendimento em todos os bairros."],
        ["Valinhos", "/valinhos/", "Casas e condomínios da cidade vizinha."],
        ["Vinhedo", "/vinhedo/", "Obras de alto padrão e áreas gourmet."],
        ["Paulínia", "/paulinia/", "Casas novas e reformas."],
        ["Sumaré", "/sumare/", "Apartamentos, casas e comércio."],
        ["Hortolândia", "/hortolandia/", "Primeiro imóvel e reformas."],
        ["Indaiatuba", "/indaiatuba/", "Condomínios e casas térreas."],
        ["Todas as regiões", "/onde-atendemos/", "Lista de cidades e bairros."],
      ],
    },
    {
      tipo: "faq",
      h2: "Perguntas sobre a Marmoraria Campinas",
      itens: [
        ["A Marmoraria Campinas é uma empresa registrada?", "Sim. A Marmoraria Campinas tem endereço fixo em Campinas, fecha cada serviço com contrato e emite nota fiscal em todo serviço."],
        ["A Marmoraria Campinas tem fábrica própria?", "Sim. As peças são cortadas e acabadas na nossa fábrica em Campinas, e você pode visitar com hora marcada para ver as chapas."],
        ["Vocês instalam ou só cortam a pedra?", "Fazemos o serviço completo: medição, corte, acabamento, transporte, instalação e vedação. Quando contratado, também retiramos a bancada antiga."],
        ["Vocês fazem a reforma inteira?", "Não. A Marmoraria Campinas cuida só da pedra. Alvenaria, marcenaria e hidráulica ficam com outros profissionais, e combinamos as datas com eles."],
        ["Posso escolher a chapa que vai ser cortada?", "Sim. Você aprova a chapa inteira na fábrica ou por vídeo antes do corte."],
        ["Vocês trabalham com arquitetos?", "Sim. Atendemos arquitetos, designers e marceneiros com projeto técnico das peças e não falamos de preço com o cliente final sem autorização."],
      ],
    },
  ],
};
