// Extensão das páginas das cidades vizinhas, no mesmo espírito da home: tabela de uso da pedra,
// erros de compra que mais vemos em cada cidade e dúvidas extras. Somado por local() (paginas.mjs).
// Cada cidade fala do seu tipo de obra: não copie linhas de uma para outra trocando o nome.

export const CIDADES_EXTENSAO = {
  valinhos: {
    tabela: {
      h2: "Qual pedra aguenta o quintal de Valinhos",
      intro: "Em chácara e casa com quintal, a pedra fica no sol, na chuva e perto da churrasqueira. Granito escuro flameado ou levigado é o mais tranquilo para área aberta. Mármore polido fica melhor dentro de casa.",
      colunas: ["Pedra", "Sol e chuva", "Gordura de churrasco", "Piso molhado"],
      linhas: [
        ["[Granito](/pedras/granito/) escuro flameado", "Aguenta sem desbotar", "Quase não mancha", "Não fica liso"],
        ["[Granito](/pedras/granito/) claro polido", "Aguenta", "Pede impermeabilização", "Escorrega quando molha"],
        ["[Quartzito](/pedras/quartzito/)", "Aguenta", "Depende da chapa; testamos antes", "Só com acabamento rústico"],
        ["[Quartzo](/pedras/quartzo/)", "Pode amarelar no sol direto", "Quase não mancha", "Não indicado"],
        ["[Mármore](/pedras/marmore/)", "Perde o brilho", "Mancha", "Escorrega quando molha"],
      ],
      cta: ["Ver pedras para área externa", "/piscina/"],
    },
    erros: {
      h2: "Erros de compra que a marmoraria em Valinhos mais vê no quintal",
      intro: "Área externa perdoa menos que cozinha. Estes são os três tropeços que mais aparecem nas chácaras e casas da cidade.",
      itens: [
        ["Pedra polida na beira da piscina", "Fica bonita seca e escorrega molhada. Para [borda de piscina](/piscina/), o acabamento certo é flameado ou levigado."],
        ["Bancada clara na churrasqueira", "Gordura e carvão marcam granito claro sem proteção. Na [bancada de churrasqueira](/bancadas/churrasqueira/), pedra escura dá menos trabalho."],
        ["Esquecer a pingadeira", "Sem o friso embaixo da borda, a água da chuva escorre e mancha a parede. Veja como é a [pingadeira](/pingadeira/)."],
      ],
      cta: ["Pedir orçamento para área externa", "/pedir-orcamento/"],
    },
    faqExtra: [
      ["Pedra de área externa precisa de manutenção em Valinhos?", "Precisa de pouca. Granito escuro flameado só pede lavagem com água e sabão neutro. Pedra clara ao ar livre deve ser impermeabilizada de tempos em tempos, e avisamos na entrega qual é o caso da sua."],
    ],
  },
  vinhedo: {
    tabela: {
      h2: "Como cada pedra nobre se comporta nas casas de Vinhedo",
      intro: "Em projeto com arquiteto, a pergunta não é só se a pedra aguenta, mas como ela vai ficar com o tempo. A tabela compara as pedras que, como marmoraria em Vinhedo, mais cortamos para a cidade.",
      colunas: ["Pedra", "Visual", "Com o uso", "Onde vai melhor"],
      linhas: [
        ["[Mármore](/pedras/marmore/) branco", "Veios suaves e fundo claro", "Ganha marcas de ácido e perde o brilho em pontos de uso", "Lavabo, parede e painel de sala"],
        ["[Quartzito](/pedras/quartzito/)", "Parece mármore, com veios fortes", "Aguenta calor e risco; algumas chapas pedem proteção", "Ilha com cascata e bancada principal"],
        ["[Granito](/pedras/granito/) exótico", "Movimento e cor intensos", "Envelhece pouco", "Área gourmet e bancada de uso pesado"],
        ["[Quartzo](/pedras/quartzo/)", "Cor uniforme, sem surpresa entre peças", "Quase não mancha; evite panela quente direto", "Cozinha de uso diário e banheiro"],
      ],
      cta: ["Comparar todas as pedras", "/pedras/"],
    },
    erros: {
      h2: "Onde a escolha de pedra nobre costuma errar em Vinhedo",
      intro: "Em casa de alto padrão, o erro raramente é a pedra ruim. É a pedra certa no lugar errado, ou a chapa aprovada só pela foto.",
      itens: [
        ["Mármore na bancada da cozinha", "Limão, vinho e vinagre marcam o mármore em pouco tempo. Para a cozinha, o [quartzito](/pedras/quartzito/) dá o mesmo visual com mais resistência."],
        ["Veios que não se encontram", "Em [ilha com cascata](/bancadas/ilha/), o veio da tampa precisa continuar na lateral. Isso se resolve no corte, com a chapa inteira à vista."],
        ["Obra de fim de semana sem acompanhamento", "Quem mora em São Paulo e vem só no sábado perde etapas. Mandamos fotos da chapa, do corte e da instalação para quem está longe."],
      ],
      cta: ["Pedir orçamento com escolha de chapa", "/pedir-orcamento/"],
    },
    faqExtra: [
      ["O arquiteto pode aprovar a chapa no meu lugar?", "Pode. Enviamos fotos e vídeo da chapa reservada para o arquiteto ou recebemos a visita dele na fábrica. O corte só começa com a aprovação de quem você indicar."],
    ],
  },
  paulinia: {
    tabela: {
      h2: "Uma pedra para a casa nova inteira em Paulínia",
      intro: "No pacote da casa nova, a mesma pedra pode ir para a cozinha, os banheiros, a lavanderia e as soleiras. A tabela mostra onde cada uma funciona bem para quem quer repetir o material.",
      colunas: ["Pedra", "Cozinha", "Banheiro", "Lavanderia e soleira"],
      linhas: [
        ["[Granito](/pedras/granito/)", "Aguenta panela e faca", "Aguenta", "Aguenta, e é o mais usado"],
        ["[Quartzo](/pedras/quartzo/)", "Aguenta; evite panela quente direto", "Aguenta", "Custa mais para uma peça simples"],
        ["[Quartzito](/pedras/quartzito/)", "Aguenta", "Aguenta", "Pouco usado: o visual se perde em peça pequena"],
        ["[Mármore](/pedras/marmore/)", "Mancha com ácidos", "Vai bem em lavabo", "Não indicado em área de água e sabão"],
      ],
      cta: ["Ver bancadas de cozinha", "/bancadas/cozinha/"],
    },
    erros: {
      h2: "Erros comuns ao fechar a pedra da casa nova com a marmoraria em Paulínia",
      intro: "Casa nova tem muitas peças e muita gente na obra. Os tropeços mais comuns vêm de dividir o serviço.",
      itens: [
        ["Comprar cômodo por cômodo", "Cada pedido sai de uma chapa diferente, e o tom muda entre cozinha e banheiro. Fechar tudo junto mantém a pedra igual."],
        ["Esquecer soleiras e peitoris", "Eles ficam para o fim e atrasam a pintura. Entram no mesmo orçamento: veja [soleiras e peitoris](/soleira/)."],
        ["Marcar a medição antes do armário", "Sem a marcenaria instalada, a medida da bancada não é a final. Medimos quando armários e paredes estão prontos."],
      ],
      cta: ["Pedir orçamento da casa toda", "/pedir-orcamento/"],
    },
    faqExtra: [
      ["Vocês instalam no sábado em Paulínia?", "Sim, aos sábados pela manhã, para quem trabalha em turno durante a semana. O horário vai combinado na medição."],
    ],
  },
  indaiatuba: {
    tabela: {
      h2: "Pedra certa para cada parte da casa térrea em Indaiatuba",
      intro: "Casa térrea de condomínio costuma juntar cozinha aberta, área gourmet e piscina no mesmo projeto. Cada lugar pede uma pedra diferente.",
      colunas: ["Lugar", "Pedra indicada", "Acabamento", "Por quê"],
      linhas: [
        ["Cozinha aberta", "[Granito](/pedras/granito/) ou [quartzo](/pedras/quartzo/)", "Polido", "Fica à vista da sala e precisa aguentar o uso diário"],
        ["Área gourmet", "[Granito](/pedras/granito/) escuro", "Polido ou escovado", "Não mancha com gordura de churrasco"],
        ["Borda de piscina", "Granito claro ou pedra rústica", "Flameado ou levigado", "Não escorrega e esquenta menos no sol"],
        ["Banheiros", "[Quartzo](/pedras/quartzo/) ou [granito](/pedras/granito/)", "Polido", "Água e produtos de limpeza todos os dias"],
      ],
      cta: ["Ver cozinha gourmet", "/bancadas/gourmet/"],
    },
    erros: {
      h2: "O que atrasa a obra com marmoraria em Indaiatuba",
      intro: "Em casa nova, a pedra está no meio do cronograma. Quando ela atrasa, o marceneiro e o mestre de obras param junto.",
      itens: [
        ["Prazo combinado só de boca", "Sem data no contrato, a pedra vira o gargalo da obra. A nossa data de instalação vai escrita."],
        ["Escolher pedra sem ver", "Quem acabou de chegar à cidade nem sempre vai à fábrica. Mandamos fotos e vídeo da chapa inteira antes do corte."],
        ["Borda de piscina deixada para depois", "Ela depende do nível do deck e do revestimento. Medimos junto com a área gourmet: veja [borda de piscina](/piscina/)."],
      ],
      cta: ["Pedir orçamento com data no contrato", "/pedir-orcamento/"],
    },
    faqExtra: [
      ["Dá para escolher a pedra sem ir à fábrica?", "Dá. Mandamos fotos e vídeo da chapa inteira pelo WhatsApp e reservamos a que você aprovar. Se quiser ver ao vivo, a visita à fábrica em Campinas é agendada."],
    ],
  },
  sumare: {
    tabela: {
      h2: "Trocar a pia antiga em Sumaré: o que cada pedra resolve",
      intro: "Na primeira reforma da casa, quase sempre sai um mármore manchado ou uma bancada trincada. A tabela ajuda a decidir o que colocar no lugar.",
      colunas: ["Pedra nova", "Custo", "Manchas", "Combina com"],
      linhas: [
        ["[Granito](/pedras/granito/) nacional escuro", "O mais em conta", "Quase não mancha", "Cozinha de uso pesado"],
        ["[Granito](/pedras/granito/) nacional claro", "Em conta", "Pede impermeabilização", "Cozinha e lavanderia claras"],
        ["[Quartzo](/pedras/quartzo/)", "Mais alto", "Quase não mancha", "Banheiro e cozinha modernos"],
        ["[Mármore](/pedras/marmore/) novo", "Médio a alto", "Mancha com ácidos, como o antigo", "Lavabo, longe da cozinha"],
      ],
      cta: ["Ver bancada de granito", "/bancadas/granito/"],
    },
    erros: {
      h2: "Erros na troca de bancada que a marmoraria em Sumaré mais conserta",
      intro: "Casa antiga tem parede fora de esquadro, azulejo velho e encanamento no lugar errado. É aí que a troca costuma dar errado, e é por isso que uma marmoraria em Sumaré mede tudo de novo.",
      itens: [
        ["Medir a pedra nova pela antiga", "A bancada velha já foi ajustada à parede torta. Medimos o vão de novo, para não sobrar fresta junto ao azulejo."],
        ["Trocar quando dava para restaurar", "Mancha leve e perda de brilho saem com [polimento](/restauracao/polimento/). Mandamos o diagnóstico antes de vender pedra nova."],
        ["Repetir o mármore na cozinha", "O antigo manchou por causa do uso, não da idade. Na cozinha, [granito](/pedras/granito/) evita o mesmo problema."],
      ],
      cta: ["Mandar fotos da pia antiga", "/pedir-orcamento/"],
    },
    faqExtra: [
      ["A bancada antiga de mármore tem conserto?", "Muitas vezes tem. Mancha superficial e falta de brilho saem com polimento. Trinca que atravessa a peça ou quebra perto da cuba pedem troca. Pelas fotos já dizemos qual é o caso."],
    ],
  },
  hortolandia: {
    tabela: {
      h2: "Trocar a pia que veio com o apartamento em Hortolândia",
      intro: "O imóvel novo costuma vir com pia de inox ou bancada simples. A tabela mostra o que cada pedra muda em cada cômodo, sem obra grande, e é a primeira conversa que temos como marmoraria em Hortolândia.",
      colunas: ["Pedra", "Cozinha", "Banheiro", "Lavanderia"],
      linhas: [
        ["[Granito](/pedras/granito/)", "Aguenta tudo e custa menos", "Aguenta", "A escolha mais comum"],
        ["[Quartzo](/pedras/quartzo/)", "Visual limpo; evite panela quente direto", "Quase não mancha", "Pouco usado: custa mais para peça simples"],
        ["[Mármore](/pedras/marmore/)", "Mancha com ácidos", "Bonito, pede cuidado", "Não indicado"],
      ],
      cta: ["Ver bancada de banheiro", "/banheiro/"],
    },
    erros: {
      h2: "Onde a troca da pia de apartamento costuma travar em Hortolândia",
      intro: "Apartamento novo tem regras de condomínio e pouco espaço para manobra. Estes são os pontos que mais seguram a instalação quando a marmoraria em Hortolândia chega ao prédio.",
      itens: [
        ["Peça grande demais para o elevador", "A bancada inteira pode não caber. Avaliamos o acesso na medição e, se precisar, a peça vem em partes com emenda combinada."],
        ["Esquecer o cadastro no condomínio", "Sem a equipe cadastrada, a portaria não libera a entrada. Cuidamos do cadastro antes do dia."],
        ["Cuba de embutir sem recorte certo", "A cuba precisa estar comprada na medição para o recorte sair na medida. Veja as [cubas](/bancadas/cubas/) que trabalhamos."],
      ],
      cta: ["Pedir orçamento do apartamento", "/pedir-orcamento/"],
    },
    faqExtra: [
      ["Dá para trocar só a pia de inox por granito?", "Dá. Retiramos a pia de inox, aproveitamos o armário se estiver bom e instalamos a bancada de granito com cuba. Os outros cômodos podem ficar para depois."],
    ],
  },
};
