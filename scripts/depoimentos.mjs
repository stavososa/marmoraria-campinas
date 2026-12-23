// Depoimentos de clientes mostrados na home (bloco "depoimentos" do index.html).
// ATENÇÃO: os itens com exemplo: true são TEXTO PROVISÓRIO para montar o layout. Publicar depoimento
// inventado engana o consumidor (CDC, art. 37) e fere as regras do Google. Troque por depoimentos reais,
// com autorização do cliente, e tire o "exemplo: true". O build avisa enquanto houver exemplo.
// Depoimento não vai para o schema: o Google não aceita avaliação que a empresa publica sobre si mesma.
// destaque: true vai para o card grande da esquerda (só um). nota vai de 1 a 5.
export const DEPOIMENTOS = [
  {
    exemplo: true,
    destaque: true,
    nota: 5,
    nome: "Renata M.",
    lugar: "Cambuí, Campinas",
    obra: "Ilha de cozinha em quartzito",
    texto: "Eu tinha medo de a pedra chegar diferente da foto. Aí fui até a fábrica, vi a chapa inteira e mostrei o pedaço do veio que eu queria bem no meio da ilha. Chegou exatamente assim. Foi a única parte da reforma que não me deu dor de cabeça.",
  },
  {
    exemplo: true,
    nota: 5,
    nome: "Carlos e Patrícia",
    lugar: "Valinhos",
    obra: "Escada e soleiras em granito",
    texto: "Pedimos três orçamentos e só esse vinha com tudo separado. Deu para ver onde os outros estavam escondendo o frete e os recortes.",
  },
  {
    exemplo: true,
    nota: 5,
    nome: "Marcelo A.",
    lugar: "Sousas, Campinas",
    obra: "Área gourmet com churrasqueira",
    texto: "Eu queria quartzo branco na varanda. Me explicaram com calma que o sol ia amarelar a bancada e me mostraram um granito que eu nem conhecia. Hoje agradeço.",
  },
  {
    exemplo: true,
    nota: 5,
    nome: "Juliana R.",
    lugar: "Swiss Park, Campinas",
    obra: "Bancadas de banheiro e lavabo",
    texto: "Condomínio é chato com obra, né? Eles mandaram os dados da equipe antes, chegaram no horário e forraram tudo. A síndica até elogiou.",
  },
  {
    exemplo: true,
    nota: 5,
    nome: "Arq. Fernanda L.",
    lugar: "Vinhedo",
    obra: "Painel e lavabo em mármore",
    texto: "Mando os clientes sem receio. Respeitam o projeto, casam os veios do jeito que desenhei e nunca passaram preço por fora.",
  },
];
