// Gera as páginas de serviço (scripts/servicos.mjs), as de cada pedra (scripts/materiais.mjs),
// as institucionais e as de cidade e bairro (scripts/paginas.mjs),
// os índices /servicos/ e /pedras/ e o sitemap.xml.
// Cabeçalho, formulário de orçamento e rodapé são copiados do index.html,
// então rode de novo sempre que eles mudarem na home:
//   node scripts/gerar-paginas.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { SITE, CIDADES, SERVICOS } from "./servicos.mjs";
import { MATERIAIS, ENTIDADES } from "./materiais.mjs";
import { PAGINAS as BASE, LOCAIS } from "./paginas.mjs";
import { CONFIANCA } from "./paginas-confianca.mjs";
import { DEPOIMENTOS } from "./depoimentos.mjs";
import { ESCOPO, PRODUTO } from "./servicos-entidades.mjs";
import { cidade, AREA_ATENDIMENTO, ENDERECO, MAPA } from "./geo.mjs";
const PAGINAS = [...BASE, ...CONFIANCA];

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const home = readFileSync(join(root, "index.html"), "utf8");

const between = (start, end, from = 0) => {
  const a = home.indexOf(start, from);
  const b = home.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error(`Trecho não encontrado no index.html: ${start}`);
  return home.slice(a, b + end.length);
};

// Âncoras da home viram links absolutos; #contato e #conteudo existem nas páginas geradas
const absolutize = (html) =>
  html.replace(/href="#(?!contato"|conteudo")([\w-]+)"/g, (_, id) => (id === "servicos" ? 'href="/servicos/"' : `href="/#${id}"`));

const chrome = absolutize(between('<a class="skip"', "</header>"));
const closingRaw = absolutize(between('<section class="closing"', "</section>", home.indexOf('<section class="closing"')));
const footerTail = '\n  <script src="/assets/js/main.js" defer></script>\n</body>\n</html>\n';

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Link no meio do texto das páginas de serviço: [âncora](/caminho/). Os caminhos são conferidos no fim do build.
const linksNoTexto = new Set();
const plain = (s) => esc(s).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
const rich = (s) => esc(s).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, t, href) => (linksNoTexto.add(href), `<a href="${href}">${t}</a>`));
const abs = (path) => SITE + path;
const ARROW = '<span class="btn-ico"><svg aria-hidden="true"><use href="#i-arrow"/></svg></span>';
// Botão e link que abrem o WhatsApp levam o ícone do WhatsApp, para ficar claro onde a conversa acontece
const ICO_WHATS = '<span class="btn-ico"><svg aria-hidden="true"><use href="#i-whats"/></svg></span>';
const LINK_WHATS = (href, texto) => `<a class="link-whats" href="${href}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whats"/></svg>${texto}</a>`;
const WHATS = (msg) => `https://wa.me/5519999999999?text=${encodeURIComponent(msg)}`;
const bySlug = Object.fromEntries(SERVICOS.map((s) => [s.slug, s]));

// Deixa já marcadas no formulário as opções da página (tipo de projeto e, nas páginas de cidade, a cidade)
const closingFor = (...options) => options.filter(Boolean).reduce((html, option) => {
  const marked = html.replace(`<option>${option}</option>`, `<option selected>${option}</option>`);
  if (marked === html) throw new Error(`Opção "${option}" não existe no formulário da home`);
  return marked;
}, closingRaw);

const head = ({ title, meta, path, img, ogAlt, jsonld }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(meta)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${abs(path)}">

  <meta property="og:locale" content="pt_BR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Marmoraria Campinas">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(meta)}">
  <meta property="og:url" content="${abs(path)}">
  <meta property="og:image" content="${abs(`/assets/img/${img}-lg.webp`)}">
  <meta property="og:image:alt" content="${esc(ogAlt)}">
  <meta name="twitter:card" content="summary_large_image">

  <meta name="theme-color" content="#181312">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/gambarino-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/switzer-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" as="image" href="/assets/img/${img}-lg.webp" imagesrcset="/assets/img/${img}-sm.webp 800w, /assets/img/${img}-lg.webp 1472w" imagesizes="100vw" fetchpriority="high">
  <link rel="stylesheet" href="/assets/css/style.css">

  <script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
  </script>
</head>
<body>
  `;

const breadcrumbLd = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

const breadcrumbNav = (trail) => `<nav class="breadcrumb" aria-label="Você está em">
          <ol>
${trail.map(([name, path], i) => i === trail.length - 1
    ? `            <li><span aria-current="page">${esc(name)}</span></li>`
    : `            <li><a href="${path}">${esc(name)}</a></li>`).join("\n")}
          </ol>
        </nav>`;

const hero = ({ img, eyebrow, h1, lead, trail, whats }) => `<section class="hero hero--page" aria-labelledby="titulo-hero">
      <img class="hero-bg" src="/assets/img/${img}-lg.webp"
           srcset="/assets/img/${img}-sm.webp 800w, /assets/img/${img}-lg.webp 1472w"
           sizes="100vw" width="1472" height="1104" alt="">
      <div class="wrap hero-inner">
        <div>
          ${breadcrumbNav(trail)}
          <p class="eyebrow">${esc(eyebrow)}</p>
          <h1 id="titulo-hero">${esc(h1)}</h1>
        </div>
        <div class="hero-foot">
          <p>${esc(lead)}</p>
          <p class="hero-byline">Texto da <a href="/a-marmoraria/">equipe da Marmoraria Campinas</a> · Atualizado em <time datetime="${DATA_ISO}">${DATA_BR}</time></p>
          <div class="hero-actions">
            <a class="btn" href="#contato">Pedir orçamento${ARROW}</a>
            <a class="btn btn--ghost" href="${WHATS(whats)}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whats"/></svg>Falar no WhatsApp</a>
          </div>
        </div>
      </div>
    </section>`;

const cards = (items, cls = "cards") => `<ul class="${cls}">
${items.map(([t, d]) => {
  const href = linkDoCard(t);
  return href
    ? `          <li class="card"><a href="${href}">
            <h3>${esc(t)}</h3>
            <p>${plain(d)}</p>
          </a></li>`
    : `          <li class="card">
            <h3>${esc(t)}</h3>
            <p>${rich(d)}</p>
          </li>`;
}).join("\n")}
        </ul>`;

const cardsSection = (id, block, sand) => !block ? "" : `<section class="section${sand ? " section--soft" : ""}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        <div class="head-row">
          <h2 id="titulo-${id}">${esc(block.h2)}</h2>
          <p>${esc(block.intro)}</p>
        </div>
        ${cards(block.itens)}
      </div>
    </section>`;

// Lugares cuja página lista este serviço entre os mais pedidos: o link de volta sai do mesmo dado
const ondePedem = (url) => LOCAIS.filter((l) => l.blocos.some((b) => b.tipo === "links" && /^Serviços mais pedidos/.test(b.h2) && b.itens.some((i) => i[1] === url)));

// Escopo de cada serviço (o que a página trata e o que fica em outra): obrigatório para todo serviço
const semLinks = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
for (const s of SERVICOS) if (!ESCOPO[s.slug]) throw new Error(`Falta o escopo de ${s.slug} em scripts/servicos-entidades.mjs`);
for (const k of [...Object.keys(ESCOPO), ...Object.keys(PRODUTO)]) if (!SERVICOS.some((s) => s.slug === k)) throw new Error(`servicos-entidades.mjs: serviço inexistente ${k}`);
const escopoDe = (s) => ESCOPO[s.slug];

// Páginas institucionais e índices: o que cada uma é, no schema (as de serviço, pedra e lugar têm o próprio)
const DISTINGUE_PAGINA = {
  "/servicos/": "Índice de todos os serviços em pedra, agrupados por ambiente. Cada serviço tem a sua página.",
  "/pedras/": "Índice dos tipos de pedra, com o guia de cada material. O serviço feito com cada pedra fica nas páginas de serviço.",
  "/a-marmoraria/": "Página institucional: quem é a Marmoraria Campinas, a fábrica, a equipe e o jeito de trabalhar.",
  "/fale-conosco/": "Contato da Marmoraria Campinas: WhatsApp, e-mail, endereço da fábrica e horário.",
  "/pedir-orcamento/": "Como pedir orçamento de peças em pedra e o que entra em cada item. Não traz tabela de preço.",
  "/projetos/": "Tipos de obra que a marmoraria faz e como pedir referência de obra parecida.",
  "/cuidados/": "Guia de limpeza e manutenção da pedra já instalada. O serviço de restauração fica em /restauracao/.",
  "/duvidas/": "Perguntas sobre pedra, orçamento, medição e instalação, reunidas numa página.",
  "/onde-atendemos/": "Lista das cidades e dos bairros de Campinas atendidos, com a página de cada um.",
  "/privacidade/": "Política de privacidade do site da Marmoraria Campinas.",
  "/termos/": "Termos de uso do site da Marmoraria Campinas.",
  "/cookies/": "Política de cookies do site da Marmoraria Campinas.",
};

function servicePage(s) {
  const pai = s.pai && bySlug[s.pai];
  if (s.pai && !pai) throw new Error(`Página-mãe inexistente em ${s.slug}: ${s.pai}`);
  // migalha: hub que fica direto abaixo do Início (ex.: Início / Bordas / Borda reta)
  const trail = s.migalha ? [["Início", "/"], [s.migalha, s.url]]
    : pai?.migalha ? [["Início", "/"], [pai.migalha, pai.url], [s.nome, s.url]]
    : [["Início", "/"], ["Serviços", "/servicos/"], ...(pai ? [[pai.nome, pai.url]] : []), [s.nome, s.url]];
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": abs(s.url) + "#servico",
        name: s.h1,
        serviceType: s.nome,
        description: s.meta,
        url: abs(s.url),
        image: abs(`/assets/img/${s.img}-lg.webp`),
        provider: { "@id": SITE + "/#empresa" },
        disambiguatingDescription: "Página sobre " + semLinks(escopoDe(s)),
        ...(PRODUTO[s.slug] && { serviceOutput: { "@type": "Thing", name: PRODUTO[s.slug][0], sameAs: `https://www.wikidata.org/wiki/${PRODUTO[s.slug][1]}` } }),
        areaServed: [...CIDADES.map(cidade), AREA_ATENDIMENTO],
      },
      {
        "@type": "WebPage",
        "@id": abs(s.url) + "#pagina",
        url: abs(s.url),
        name: s.title,
        inLanguage: "pt-BR",
        isPartOf: { "@id": SITE + "/#site" },
        about: { "@id": abs(s.url) + "#servico" },
        // /bancadas/quartzo/ e /escadas/granito/ falam da peça feita com aquela pedra; a pedra em si é da página /pedras/
        ...mencoes([byMaterial[s.url.split("/").at(-2)] && materialUrl(byMaterial[s.url.split("/").at(-2)]), ...(s.pedras?.itens ?? []).map(([t]) => linkDoCard(t))]),
      },
      breadcrumbLd(trail),
    ],
  };
  // Na página-mãe, as subpáginas vêm primeiro nos relacionados
  const filhas = SERVICOS.filter((f) => f.pai === s.slug);
  const related = [...filhas, ...s.relacionados.map((slug) => {
    const r = bySlug[slug];
    if (!r) throw new Error(`Relacionado inexistente em ${s.slug}: ${slug}`);
    return r;
  })].filter((r, i, all) => all.indexOf(r) === i);

  const main = `<main id="conteudo">
    ${hero({ img: s.img, eyebrow: s.eyebrow, h1: s.h1, lead: s.lead, trail, whats: s.whats })}

    <section class="section" aria-labelledby="titulo-intro">
      <div class="wrap split">
        <figure class="split-media notch-bl">
          <img src="/assets/img/${s.img}-lg.webp"
               srcset="/assets/img/${s.img}-sm.webp 800w, /assets/img/${s.img}-lg.webp 1472w"
               sizes="(max-width: 860px) 100vw, 50vw" width="1472" height="1104" loading="lazy"
               alt="${esc(s.imgAlt)}">
        </figure>
        <div class="split-copy prose">
          <p class="eyebrow">${esc(s.nome)}</p>
          <h2 id="titulo-intro">${esc(s.intro.h2)}</h2>
${s.intro.ps.map((p) => `          <p>${rich(p)}</p>`).join("\n")}
          <p class="escopo"><strong>Nesta página:</strong> ${rich(escopoDe(s))}</p>
        </div>
      </div>
    </section>

    ${s.quando ? `<section class="section section--white" aria-labelledby="titulo-quando">
      <div class="wrap">
        <h2 id="titulo-quando" class="section-title section-title--wide">${esc(s.quando.h2)}</h2>
        <ol class="num-grid">
${s.quando.itens.map(([t, d]) => `          <li><h3>${esc(t)}</h3><p>${rich(d)}</p></li>`).join("\n")}
        </ol>
      </div>
    </section>` : ""}

    ${cardsSection("opcoes", s.opcoes, true)}

    ${s.pedras ? `<section class="section section--white" aria-labelledby="titulo-pedras">
      <div class="wrap split split--text">
        <div class="split-copy sticky-head">
          <p class="eyebrow">Materiais</p>
          <h2 id="titulo-pedras">${esc(s.pedras.h2)}</h2>
          <p>${rich(s.pedras.intro)}</p>
        </div>
        <dl class="spec-list">
${s.pedras.itens.map(([t, d]) => `          <div><dt>${esc(t)}</dt><dd>${rich(d)}</dd></div>`).join("\n")}
        </dl>
      </div>
    </section>` : ""}

    <section class="section section--soft" aria-labelledby="titulo-preco">
      <div class="wrap split split--text">
        <div class="split-copy sticky-head">
          <p class="eyebrow">Orçamento</p>
          <h2 id="titulo-preco">${esc(s.preco.h2)}</h2>
          <p>${rich(s.preco.intro)}</p>
          <a class="btn" href="#contato">Pedir orçamento${ARROW}</a>
        </div>
        ${cards(s.preco.itens, "cards cards--stack")}
      </div>
    </section>

    <section class="section section--white" aria-labelledby="titulo-etapas">
      <div class="wrap">
        <p class="eyebrow">Etapas</p>
        <h2 id="titulo-etapas" class="section-title section-title--wide">${esc(s.etapas.h2)}</h2>
        <ol class="timeline">
${s.etapas.itens.map(([t, d]) => `          <li><h3>${esc(t)}</h3><p>${rich(d)}.</p></li>`).join("\n")}
        </ol>
      </div>
    </section>

    ${s.inclui ? `<section class="section section--soft" aria-labelledby="titulo-inclui">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow">O que inclui</p>
            <h2 id="titulo-inclui">${esc(s.inclui.h2)}</h2>
          </div>
          <p>${esc(s.inclui.intro)}</p>
        </div>
        <table class="compare-table compare-table--check">
          <thead><tr><th scope="col">Item</th><th scope="col">Por que importa</th><th scope="col">Na nossa proposta</th></tr></thead>
          <tbody>
${s.inclui.itens.map(([t, porque, como]) => `            <tr><th scope="row">${esc(t)}</th><td>${rich(porque)}</td><td>${rich(como)}</td></tr>`).join("\n")}
          </tbody>
        </table>
      </div>
    </section>` : ""}

    ${s.preparar ? `<section class="section section--dark" aria-labelledby="titulo-preparar">
      <div class="wrap">
        <p class="eyebrow">Antes do orçamento</p>
        <h2 id="titulo-preparar" class="section-title section-title--wide">${esc(s.preparar.h2)}</h2>
        <ol class="num-grid num-grid--4">
${s.preparar.itens.map(([t, d]) => `          <li><h3>${esc(t)}</h3><p>${rich(d)}</p></li>`).join("\n")}
        </ol>
        <a class="btn" href="${WHATS(s.whats)}" target="_blank" rel="noopener">Mandar pelo WhatsApp${ICO_WHATS}</a>
      </div>
    </section>` : ""}

    ${s.cuidados ? `<section class="section section--soft" aria-labelledby="titulo-cuidados">
      <div class="wrap narrow prose">
        <p class="eyebrow">Cuidados</p>
        <h2 id="titulo-cuidados">${esc(s.cuidados.h2)}</h2>
${s.cuidados.ps.map((p) => `        <p>${rich(p)}</p>`).join("\n")}
      </div>
    </section>` : ""}

    <section class="section section--white" aria-labelledby="titulo-duvidas">
      <div class="wrap faq-grid">
        <div>
          <p class="eyebrow">Perguntas frequentes</p>
          <h2 id="titulo-duvidas">Dúvidas sobre ${esc(s.nome.toLowerCase())}</h2>
          <p>Não achou a sua? ${LINK_WHATS(WHATS(s.whats), "Pergunte pelo WhatsApp")}.</p>
        </div>
        <div class="faq">
${s.faq.map(([q, a]) => `          <details>
            <summary>${esc(q)}</summary>
            <p>${rich(a)}</p>
          </details>`).join("\n")}
        </div>
      </div>
    </section>

    <section class="section section--soft" aria-labelledby="titulo-relacionados">
      <div class="wrap">
        <h2 id="titulo-relacionados" class="section-title">${filhas.length ? `Mais sobre ${esc(lower(s.nome))}` : "Serviços relacionados"}</h2>
        <ul class="cards">
${related.map((r) => `          <li class="card">
            <a href="${r.url}">
              <h3>${esc(r.nome)}</h3>
              <p>${esc(r.resumo)}</p>
            </a>
          </li>`).join("\n")}
        </ul>
${ondePedem(s.url).length ? `        <p class="chips-label">Onde ${esc(lower(s.nome))} está entre os pedidos mais comuns</p>
        <ul class="chips chips--sm">
${ondePedem(s.url).map((l) => `          <li><a href="${l.url}">${esc(l.bairro && !l.nome.includes("Campinas") ? `${l.nome}, Campinas` : l.nome)}</a></li>`).join("\n")}
        </ul>` : ""}
      </div>
    </section>

    ${closingFor(s.formOpcao)}
  </main>`;

  return head({ title: s.title, meta: s.meta, path: s.url, img: s.img, ogAlt: s.imgAlt, jsonld }) + chrome + "\n\n  " + main + footerTail;
}


// Grupos da página /servicos/, por ambiente. Todo serviço precisa estar em um grupo, direto ou pela página-mãe.
const GRUPOS = [
  {
    nome: "Cozinha e área gourmet",
    img: "ilha-cozinha-branca-cascata",
    imgAlt: "Ilha de cozinha branca com a pedra descendo em cascata até o piso",
    texto: "É onde a pedra trabalha mais: panela quente, faca, gordura e água todos os dias. Aqui a escolha da pedra pesa mais que em qualquer outro lugar da casa.",
    slugs: ["bancadas", "bancadas-cozinha", "bancada-granito", "bancada-quartzito", "bancada-marmore", "bancada-quartzo", "bancada-porcelanato", "bancada-formatos", "cubas", "saia-frontao-rodabanca", "bordas-bancada", "bancada-lavanderia", "bancada-varanda", "ilha-cozinha", "cozinha-gourmet", "bancada-churrasqueira"],
  },
  {
    nome: "Banheiro e lavabo",
    img: "bancada-banheiro-cuba-esculpida",
    imgAlt: "Bancada de banheiro com cuba esculpida na própria pedra clara",
    texto: "A bancada fica na altura dos olhos e é vista de perto. O acabamento da cuba, da saia e da emenda conta tanto quanto a pedra.",
    slugs: ["bancada-banheiro", "bancada-lavabo", "pias-esculpidas"],
  },
  {
    nome: "Escadas e pisos",
    img: "escada-granito-claro",
    imgAlt: "Escada com degraus de granito claro e rodapé na mesma pedra",
    texto: "Peças de tráfego, que pedem pedra resistente e, nas áreas molhadas e externas, acabamento que não escorrega.",
    slugs: ["escadas", "escada-granito", "escada-marmore", "pisos", "rodape"],
  },
  {
    nome: "Paredes, soleiras e fachadas",
    img: "pedra-onix",
    imgAlt: "Chapa de ônix com veios translúcidos em tons de mel",
    texto: "Painéis com veios contínuos e peças de acabamento que protegem portas, janelas e fachadas da água.",
    slugs: ["revestimentos", "paineis", "fachadas", "soleiras-peitoris", "peitoris", "pingadeira", "moldura"],
  },
  {
    nome: "Área externa e móveis",
    img: "area-gourmet-churrasqueira-granito",
    imgAlt: "Área gourmet com bancada de granito ao lado da churrasqueira",
    texto: "Sol, chuva e calor pedem pedra que não esquenta demais, não escorrega e não mancha com o tempo.",
    slugs: ["piscina", "lareiras-churrasqueiras", "moveis", "mesas"],
  },
  {
    nome: "Medição, instalação e manutenção",
    img: "fabrica-corte-de-pedra-campinas",
    imgAlt: "Serra ponte cortando chapa de pedra na fábrica em Campinas",
    texto: "O que acontece antes e depois do corte: a medida que garante o encaixe, a instalação limpa e o cuidado para a pedra durar.",
    slugs: ["instalacao", "restauracao", "impermeabilizacao", "polimento", "remocao-manchas", "reparo-trincas"],
  },
  {
    nome: "Comercial",
    img: "fabrica-corte-de-pedra-campinas",
    imgAlt: "Fábrica da Marmoraria Campinas com chapas de pedra prontas para corte",
    texto: "Restaurantes, clínicas, salões, lojas e escritórios: pedra para uso intenso, instalada sem parar o seu funcionamento.",
    slugs: ["empresas", "empresas-gastronomia", "empresas-saude", "empresas-beleza", "empresas-balcoes", "empresas-sanitarios", "comercial-imobiliarias", "comercial-planejados", "comercial-construtoras", "comercial-engenheiros", "comercial-arquitetos"],
  },
];

// Comparação simples das pedras mais pedidas. Sem números: só como cada uma se comporta.
const COMPARA = [
  ["Granito", "/pedras/granito/", "Aguenta bem", "Pouco, quando selado", "Resiste bem", "O mais acessível"],
  ["Quartzito", "/pedras/quartzito/", "Aguenta bem", "Pouco, quando selado", "Resiste bem", "Mais alto"],
  ["Quartzo", "/pedras/quartzo/", "Evite panela direto", "Quase não mancha", "Resiste bem", "Médio a alto"],
  ["Mármore", "/pedras/marmore/", "Aguenta", "Mancha com ácido", "Risca com facilidade", "Médio a alto"],
];

const DUVIDAS_SERVICOS = [
  ["Vocês fazem só a pedra ou também instalam?", "Fazemos tudo: medição no local, corte na nossa fábrica em Campinas e instalação com a nossa equipe. Não terceirizamos a instalação."],
  ["Posso pedir mais de um serviço no mesmo orçamento?", "Pode e costuma sair melhor. Cozinha, banheiros e soleiras da mesma obra entram em um orçamento só, com cada peça em uma linha, e a medição e a entrega acontecem juntas."],
  ["Preciso ter projeto de arquiteto?", "Não. Se você tem projeto, seguimos o desenho. Se não tem, levamos sugestões na visita de medição e você aprova o desenho antes do corte."],
  ["Vocês atendem fora de Campinas?", "Atendemos Campinas e as cidades vizinhas: Valinhos, Vinhedo, Paulínia, Indaiatuba, Sumaré e Hortolândia. Para outras cidades, pergunte pelo WhatsApp."],
];

const cardsCidades = (lista) => `        <ul class="cards cards--cidades">
${lista.map((l) => `          <li class="card"><a href="${l.url}"><h3>${esc(l.nome)}</h3><p>${esc(l.lead)}</p><span class="card-more">Ver a página de ${esc(l.nome)}</span></a></li>`).join("\n")}
        </ul>`;

function indexPage() {
  const path = "/servicos/";
  const trail = [["Início", "/"], ["Serviços", path]];
  const title = "Todos os Serviços em Pedra | Bancadas, Escadas e Pisos";
  const meta = "Bancadas, banheiros, escadas, pisos, revestimentos, áreas externas e restauração de pedra em Campinas, com medição no local e fábrica própria.";

  const usados = GRUPOS.flatMap((g) => g.slugs);
  for (const slug of usados) if (!bySlug[slug]) throw new Error(`Serviço inexistente nos grupos de /servicos/: ${slug}`);
  const fora = SERVICOS.filter((s) => !usados.includes(s.slug) && !usados.includes(s.pai));
  if (fora.length) throw new Error(`Serviços fora dos grupos de /servicos/: ${fora.map((s) => s.slug).join(", ")}`);

  const cidades = LOCAIS.filter((l) => /^\/(?!onde-atendemos\/)[^/]+\/$/.test(l.url));
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": abs(path) + "#pagina",
        name: "Serviços de marmoraria, do corte à instalação",
        description: meta,
        disambiguatingDescription: DISTINGUE_PAGINA["/servicos/"],
        url: abs(path),
        inLanguage: "pt-BR",
        about: { "@id": SITE + "/#empresa" },
        hasPart: SERVICOS.map((s) => ({ "@id": abs(s.url) + "#servico" })),
      },
      breadcrumbLd(trail),
    ],
  };

  const grupo = (g, i) => `<div class="svc-group">
          <div class="svc-head">
            <span class="svc-num">${String(i + 1).padStart(2, "0")}</span>
            <h2>${esc(g.nome)}</h2>
            <p>${esc(g.texto)}</p>
            <img class="svc-img notch-tr" src="/assets/img/${g.img}-sm.webp" width="800" height="600" loading="lazy" alt="${esc(g.imgAlt)}">
          </div>
          <ul class="cards">
${g.slugs.map((slug) => bySlug[slug]).map((s) => `            <li class="card">
              <a href="${s.url}">
                <h3>${esc(s.nome)}</h3>
                <p>${esc(s.resumo)}</p>
              </a>
            </li>`).join("\n")}
          </ul>
        </div>`;

  const main = `<main id="conteudo">
    ${hero({
      img: "fabrica-corte-de-pedra-campinas",
      eyebrow: "Marmoraria · Campinas, SP",
      h1: "Serviços de marmoraria, do corte à instalação",
      lead: "Tudo o que cortamos e instalamos em pedra, da bancada da cozinha à borda da piscina. Escolha pelo ambiente da sua obra para ver opções, pedras indicadas e o que entra no orçamento.",
      trail,
      whats: "Olá! Vim pelo site e quero um orçamento.",
    })}

    <section class="section" aria-label="Serviços por ambiente">
      <div class="wrap">
        <p class="svc-intro">Medimos no local, você escolhe a chapa inteira, cortamos na nossa fábrica e a nossa equipe instala. Isso vale para qualquer serviço abaixo, de uma soleira a uma cozinha inteira.</p>
        ${GRUPOS.map(grupo).join("\n        ")}
      </div>
    </section>

    <section class="section section--white" aria-labelledby="titulo-etapas">
      <div class="wrap">
        <p class="eyebrow">Como funciona</p>
        <h2 id="titulo-etapas" class="section-title section-title--wide">Do primeiro contato à pedra instalada</h2>
        <ol class="timeline">
          <li><h3>Conversa e orçamento prévio</h3><p>Você manda fotos e medidas aproximadas pelo WhatsApp. Respondemos com as pedras que fazem sentido e uma faixa de valor.</p></li>
          <li><h3>Medição no local</h3><p>Vamos até a obra com os armários prontos e tiramos a medida exata. Se a nossa medida errar, refazemos a peça sem custo.</p></li>
          <li><h3>Escolha da chapa</h3><p>Você vê a chapa inteira, na fábrica ou por vídeo, e aprova onde cada peça vai sair antes do corte.</p></li>
          <li><h3>Corte na fábrica</h3><p>Cortamos, fazemos os recortes e o acabamento das bordas na nossa fábrica em Campinas.</p></li>
          <li><h3>Instalação</h3><p>A nossa equipe leva, instala, veda e deixa o local limpo, na data que foi escrita no contrato.</p></li>
        </ol>
      </div>
    </section>

    <section class="section" aria-labelledby="titulo-preco">
      <div class="wrap split split--text">
        <div class="split-copy">
          <p class="eyebrow">Orçamento</p>
          <h2 id="titulo-preco">O que entra no preço de um serviço em pedra</h2>
          <p>O orçamento vem item por item, para você comparar com outras propostas pelo que está incluso, e não só pelo total. O valor final é confirmado depois da medição.</p>
          <a class="btn" href="${WHATS("Olá! Vim pelo site e quero um orçamento.")}" target="_blank" rel="noopener">Pedir orçamento pelo WhatsApp${ICO_WHATS}</a>
        </div>
        <div class="prose">
          <h3>O que entra no valor</h3>
          <ul>
            <li>A pedra, cobrada pela metragem das peças</li>
            <li>Acabamento das bordas, saias e frontões</li>
            <li>Recortes de cuba, cooktop e furos de torneira</li>
            <li>Retirada da peça antiga, quando é troca</li>
            <li>Frete, içamento e instalação</li>
          </ul>
          <h3>O que muda o valor</h3>
          <ul>
            <li>A pedra escolhida e a espessura da chapa</li>
            <li>Quantidade de recortes e emendas</li>
            <li>Cuba esculpida, cascata e bordas trabalhadas</li>
            <li>Acesso difícil, como escada estreita ou içamento pela fachada</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section section--white" aria-labelledby="titulo-pedras">
      <div class="wrap">
        <div class="head-row">
          <h2 id="titulo-pedras">Qual pedra para qual uso</h2>
          <p>As quatro pedras mais pedidas, comparadas no que importa no dia a dia. Para ver todas, acesse o <a href="/pedras/">guia de pedras</a>.</p>
        </div>
        <table class="compare-table">
          <thead><tr><th scope="col">Pedra</th><th scope="col">Calor</th><th scope="col">Mancha</th><th scope="col">Risco</th><th scope="col">Preço</th></tr></thead>
          <tbody>
${COMPARA.map(([n, href, ...cols]) => `            <tr><th scope="row"><a href="${href}">${esc(n)}</a></th>${cols.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("\n")}
          </tbody>
        </table>
      </div>
    </section>

    <section class="section" aria-labelledby="titulo-locais">
      <div class="wrap">
        <div class="head-row">
          <h2 id="titulo-locais">Cidades onde atendemos</h2>
          <p>Medição e instalação com a nossa equipe em Campinas e nas cidades vizinhas. Veja <a href="/onde-atendemos/">todas as regiões e bairros</a>.</p>
        </div>
${cardsCidades(cidades)}
      </div>
    </section>

    <section class="section section--white" aria-labelledby="titulo-duvidas">
      <div class="wrap faq-grid">
        <div>
          <p class="eyebrow">Perguntas frequentes</p>
          <h2 id="titulo-duvidas">Dúvidas sobre os serviços</h2>
          <p>Não achou a sua? ${LINK_WHATS(WHATS("Olá! Vim pelo site e tenho uma dúvida."), "Pergunte pelo WhatsApp")}.</p>
        </div>
        <div class="faq">
${DUVIDAS_SERVICOS.map(([q, r]) => `          <details>
            <summary>${esc(q)}</summary>
            <p>${esc(r)}</p>
          </details>`).join("\n")}
        </div>
      </div>
    </section>

    ${closingRaw}
  </main>`;
  return head({ title, meta, path, img: "fabrica-corte-de-pedra-campinas", ogAlt: "Serra ponte cortando chapa de pedra na fábrica em Campinas", jsonld }) + chrome + "\n\n  " + main + footerTail;
}

// ---------- Páginas de pedras (/pedras/) ----------

const lower = (s) => s[0].toLowerCase() + s.slice(1);
const materialUrl = (m) => `/pedras/${m.slug}/`;
// mentions: aponta para a entidade da página de cada pedra citada, sem repetir e só se houver página
const mencoes = (urls) => {
  const ids = [...new Set(urls.filter((u) => u?.startsWith("/pedras/")))].map((u) => ({ "@id": abs(u) + "#pedra" }));
  return ids.length ? { mentions: ids } : {};
};
const materialImg = (m) => `pedra-${m.slug}`;
const byMaterial = Object.fromEntries(MATERIAIS.map((m) => [m.slug, m]));
const pick = (map, slug, where) => {
  if (!map[slug]) throw new Error(`Slug inexistente em ${where}: ${slug}`);
  return map[slug];
};

const linkCards = (items) => `<ul class="cards">
${items.map(({ url, nome, resumo }) => `          <li class="card">
            <a href="${url}">
              <h3>${esc(nome)}</h3>
              <p>${esc(resumo)}</p>
            </a>
          </li>`).join("\n")}
        </ul>`;

function materialPage(m) {
  const url = materialUrl(m);
  const img = materialImg(m);
  const trail = [["Início", "/"], ["Pedras", "/pedras/"], [m.nome, url]];
  const whats = `Olá! Vim pelo site e quero um orçamento em ${lower(m.nome)}.`;
  const ent = pick(ENTIDADES, m.slug, "ENTIDADES (materiais.mjs)");
  const imageLd = {
    "@type": "ImageObject",
    "@id": abs(url) + "#imagem",
    contentUrl: abs(`/assets/img/${img}-lg.webp`),
    caption: m.legenda,
    ...(m.credito && {
      creator: { "@type": "Person", name: m.credito.autor },
      creditText: m.credito.autor,
      license: m.credito.licencaUrl,
      acquireLicensePage: m.credito.fonte,
    }),
  };
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": abs(url) + "#pagina",
        url: abs(url),
        name: m.h1,
        description: m.meta,
        inLanguage: "pt-BR",
        about: { "@id": abs(url) + "#pedra" },
        ...mencoes([ent.familia, ...m.relacionados].filter(Boolean).map((slug) => materialUrl(pick(byMaterial, slug, m.slug)))),
        primaryImageOfPage: { "@id": abs(url) + "#imagem" },
        publisher: { "@id": SITE + "/#empresa" },
        isPartOf: { "@id": abs("/pedras/") + "#pagina" },
      },
      {
        "@type": ent.tipo ?? "Thing",
        "@id": abs(url) + "#pedra",
        name: ent.nome ?? m.nome,
        ...(ent.apelidos && { alternateName: ent.apelidos }),
        description: m.resumo,
        disambiguatingDescription: ent.distingue,
        ...(ent.sameAs && { sameAs: ent.sameAs }),
        url: abs(url),
        image: { "@id": abs(url) + "#imagem" },
      },
      imageLd,
      breadcrumbLd(trail),
    ],
  };
  const c = m.credito;
  const main = `<main id="conteudo">
    ${hero({ img, eyebrow: "Guia de pedras", h1: m.h1, lead: m.lead, trail, whats })}

    <section class="section" aria-labelledby="titulo-intro">
      <div class="wrap split">
        <figure class="media-fig">
          <div class="split-media notch-bl">
            <img src="/assets/img/${img}-lg.webp"
                 srcset="/assets/img/${img}-sm.webp 800w, /assets/img/${img}-lg.webp 1472w"
                 sizes="(max-width: 860px) 100vw, 50vw" width="1472" height="1104" loading="lazy" decoding="async"
                 alt="${esc(m.imgAlt)}">
          </div>
          <figcaption>${esc(m.legenda)}${c ? ` Foto: <a href="${c.fonte}" rel="noopener" target="_blank">${esc(c.autor)}</a>, <a href="${c.licencaUrl}" rel="license noopener" target="_blank">${esc(c.licenca)}</a>.` : ""}</figcaption>
        </figure>
        <div class="split-copy prose">
          <p class="eyebrow">${esc(m.nome)}</p>
          <h2 id="titulo-intro">O que é ${esc(lower(m.nome).replace(/^pedra /, "a pedra "))}</h2>
${m.oQueE.map((p) => `          <p>${esc(p)}</p>`).join("\n")}
          <p class="escopo"><strong>Não confunda:</strong> ${esc(pick(ENTIDADES, m.slug, "ENTIDADES (materiais.mjs)").distingue)}</p>
        </div>
      </div>
    </section>

    <section class="section section--white" aria-labelledby="titulo-ficha">
      <div class="wrap split split--text">
        <div class="split-copy sticky-head">
          <p class="eyebrow">Ficha da pedra</p>
          <h2 id="titulo-ficha">Como a pedra se comporta no dia a dia</h2>
          <p>Resumo do que esperar da pedra depois de instalada. Cada chapa varia, por isso confirmamos tudo na fábrica antes do corte.</p>
        </div>
        <dl class="spec-list">
${m.ficha.map(([t, d]) => `          <div><dt>${esc(t)}</dt><dd>${rich(d)}</dd></div>`).join("\n")}
        </dl>
      </div>
    </section>

    <section class="section section--soft" aria-labelledby="titulo-usos">
      <div class="wrap">
        <div class="head-row">
          <h2 id="titulo-usos">Onde usar ${esc(lower(m.nome))}</h2>
          <p>Os lugares em que a pedra rende melhor, e onde é melhor escolher outra.</p>
        </div>
        <ul class="cards">
${m.usos.bom.map(([t, d]) => `          <li class="card"><h3>${esc(t)}</h3><p>${rich(d)}</p></li>`).join("\n")}
        </ul>
        <h3 class="sub-title">Onde evitar</h3>
        <ul class="cards">
${m.usos.evitar.map(([t, d]) => `          <li class="card card--warn"><h3>${esc(t)}</h3><p>${rich(d)}</p></li>`).join("\n")}
        </ul>
      </div>
    </section>

    <section class="section section--white" aria-labelledby="titulo-escolher">
      <div class="wrap narrow prose">
        <h2 id="titulo-escolher">${esc(m.escolher.h2)}</h2>
${m.escolher.ps.map((p) => `        <p>${esc(p)}</p>`).join("\n")}
        <h2 id="titulo-comparar">${esc(m.comparar.h2)}</h2>
${m.comparar.ps.map((p) => `        <p>${esc(p)}</p>`).join("\n")}
        <h2 id="titulo-cuidados">Limpeza e cuidados</h2>
${m.cuidados.map((p) => `        <p>${esc(p)}</p>`).join("\n")}
      </div>
    </section>

    <section class="section section--soft" aria-labelledby="titulo-duvidas">
      <div class="wrap faq-grid">
        <div>
          <p class="eyebrow">Perguntas frequentes</p>
          <h2 id="titulo-duvidas">Dúvidas sobre ${esc(lower(m.nome))}</h2>
          <p>Não achou a sua? ${LINK_WHATS(WHATS(whats), "Pergunte pelo WhatsApp")}.</p>
        </div>
        <div class="faq">
${m.faq.map(([q, a]) => `          <details>
            <summary>${esc(q)}</summary>
            <p>${esc(a)}</p>
          </details>`).join("\n")}
        </div>
      </div>
    </section>

    <section class="section section--white" aria-labelledby="titulo-servicos">
      <div class="wrap">
        <h2 id="titulo-servicos" class="section-title">Serviços em ${esc(lower(m.nome))}</h2>
        ${linkCards(m.servicos.map((slug) => pick(bySlug, slug, m.slug)))}
      </div>
    </section>

    <section class="section section--soft" aria-labelledby="titulo-relacionados">
      <div class="wrap">
        <h2 id="titulo-relacionados" class="section-title">Compare com outras pedras</h2>
        ${linkCards(m.relacionados.map((slug) => { const r = pick(byMaterial, slug, m.slug); return { ...r, url: materialUrl(r) }; }))}
        <p class="more-row"><a class="btn" href="/pedras/">Ver todas as pedras${ARROW}</a></p>
      </div>
    </section>

    ${closingRaw}
  </main>`;

  return head({ title: m.title, meta: m.meta, path: url, img, ogAlt: m.imgAlt, jsonld }) + chrome + "\n\n  " + main + footerTail;
}

function materiaisIndex() {
  const path = "/pedras/";
  const trail = [["Início", "/"], ["Pedras", path]];
  const title = "Tipos de Pedra para Bancada e Piso | Marmoraria Campinas";
  const meta = "Guia das pedras que trabalhamos em Campinas, do granito ao travertino: o que é cada uma, onde usar, onde evitar e os prós e contras.";
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": abs(path) + "#pagina",
        name: "Tipos de pedra",
        disambiguatingDescription: DISTINGUE_PAGINA["/pedras/"],
        url: abs(path),
        inLanguage: "pt-BR",
        publisher: { "@id": SITE + "/#empresa" },
        hasPart: MATERIAIS.map((m) => ({ "@id": abs(materialUrl(m)) + "#pagina" })),
      },
      breadcrumbLd(trail),
    ],
  };
  const grupo = (titulo, id, slugs) => `<section class="section${id === "naturais" ? "" : " section--soft"}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        <h2 id="titulo-${id}" class="section-title">${titulo}</h2>
        ${linkCards(slugs.map((slug) => { const m = pick(byMaterial, slug, "índice"); return { ...m, url: materialUrl(m) }; }))}
      </div>
    </section>`;
  const main = `<main id="conteudo">
    ${hero({
      img: "pedra-quartzito",
      eyebrow: "Guia de pedras · Campinas",
      h1: "Tipos de pedra para bancada, piso e parede",
      lead: "Cada pedra tem um ponto forte e uma limitação. Veja como cada uma se comporta com calor, mancha, risco e sol antes de escolher.",
      trail,
      whats: "Olá! Vim pelo site e quero ajuda para escolher a pedra.",
    })}

    ${grupo("Pedras naturais para bancada", "naturais", ["granito", "quartzito", "marmore", "onix"])}
    ${grupo("Superfícies industrializadas", "industrializadas", ["quartzo", "silestone", "superficie-ultracompacta", "dekton", "porcelanato", "nanoglass", "supernano", "marmoglass"])}
    ${grupo("Pedras para piso, parede e área externa", "externas", ["travertino", "limestone", "sao-tome", "miracema", "basaltina", "ardosia"])}

    ${closingRaw}
  </main>`;
  return head({ title, meta, path, img: "pedra-quartzito", ogAlt: "Chapa de quartzito polido com veios longos", jsonld }) + chrome + "\n\n  " + main + footerTail;
}

// Páginas institucionais, legais e de cidade: uma lista de blocos de conteúdo (scripts/paginas.mjs).
// Os fundos alternam sozinhos, para nenhuma página ter duas seções seguidas da mesma cor.
// Botão amarelo no fim da seção, quando o bloco tem cta: [texto, href]
const bloco = (b, id, fundo) => {
  const html = blocoBase(b, id, fundo);
  if (!b.cta) return html;
  const fim = html.lastIndexOf("      </div>\n    </section>");
  return html.slice(0, fim) + `        <p class="more-row"><a class="btn" href="${b.cta[1]}">${esc(b.cta[0])}${ARROW}</a></p>\n` + html.slice(fim);
};
const blocoBase = (b, id, fundo) => {
  const cls = `section${fundo ? " " + fundo : ""}`;
  const eyebrow = b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>\n          ` : "";
  const ps = (list, pad) => (list ?? []).map((p) => `${pad}<p>${esc(p)}</p>`).join("\n");
  const ul = (list, pad) => list ? `${pad}<ul>\n${list.map((li) => `${pad}  <li>${esc(li)}</li>`).join("\n")}\n${pad}</ul>` : "";
  switch (b.tipo) {
    case "texto":
      if (b.img) return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap split">
        <figure class="split-media notch-bl">
          <img src="/assets/img/${b.img}-lg.webp"
               srcset="/assets/img/${b.img}-sm.webp 800w, /assets/img/${b.img}-lg.webp 1472w"
               sizes="(max-width: 860px) 100vw, 50vw" width="1472" height="1104" loading="lazy"
               alt="${esc(b.imgAlt)}">
        </figure>
        <div class="split-copy prose">
          ${eyebrow}<h2 id="titulo-${id}">${esc(b.h2)}</h2>
${ps(b.ps, "          ")}
${ul(b.ul, "          ")}
        </div>
      </div>
    </section>`;
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap narrow prose">
        ${eyebrow}<h2 id="titulo-${id}">${esc(b.h2)}</h2>
${ps(b.ps, "        ")}
${ul(b.ul, "        ")}
${ps(b.depois, "        ")}
      </div>
    </section>`;
    case "cards":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        <div class="head-row">
          <h2 id="titulo-${id}">${esc(b.h2)}</h2>
          <p>${rich(b.intro)}</p>
        </div>
        <ul class="cards">
${b.itens.map(([t, d]) => {
  const href = linkDoCard(t);
  const corpo = `<h3>${esc(t)}</h3>
              <p>${href ? plain(d) : rich(d)}</p>`;
  return `          <li class="card">
            ${href ? `<a href="${href}">
              ${corpo}
            </a>` : corpo}
          </li>`;
}).join("\n")}
        </ul>
      </div>
    </section>`;
    case "links":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        <div class="head-row">
          <h2 id="titulo-${id}">${esc(b.h2)}</h2>
          ${b.intro ? `<p>${rich(b.intro)}</p>` : ""}
        </div>
        <ul class="cards">
${b.itens.map(([t, href, d]) => `          <li class="card">
            <a href="${href}">
              <h3>${esc(t)}</h3>
              <p>${plain(d)}</p>
            </a>
          </li>`).join("\n")}
        </ul>
      </div>
    </section>`;
    case "lista":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap split split--text">
        <div class="split-copy sticky-head">
          ${eyebrow}<h2 id="titulo-${id}">${esc(b.h2)}</h2>
          ${b.intro ? `<p>${rich(b.intro)}</p>` : ""}
        </div>
        <dl class="spec-list">
${b.itens.map(([t, d]) => `          <div><dt>${esc(t)}</dt><dd>${rich(d)}</dd></div>`).join("\n")}
        </dl>
      </div>
    </section>`;
    case "tabela":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        <div class="head-row">
          <div>
            ${eyebrow}<h2 id="titulo-${id}">${esc(b.h2)}</h2>
          </div>
          <p>${rich(b.intro)}</p>
        </div>
        <table class="compare-table">
          <thead><tr>${b.colunas.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
          <tbody>
${b.linhas.map(([t, ...tds]) => `            <tr><th scope="row">${rich(t)}</th>${tds.map((d) => `<td>${rich(d)}</td>`).join("")}</tr>`).join("\n")}
          </tbody>
        </table>
      </div>
    </section>`;
    case "vizinhas":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        ${eyebrow}<h2 id="titulo-${id}" class="section-title section-title--wide">${esc(b.h2)}</h2>
        <ul class="cards cards--cidades">
${b.itens.map(([nome, href, d]) => `          <li class="card"><a href="${href}"><h3>${esc(nome)}</h3><p>${esc(d)}</p><span class="card-more">Ver a página de ${esc(nome)}</span></a></li>`).join("\n")}
        </ul>
      </div>
    </section>`;
    case "etapas":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        ${eyebrow}<h2 id="titulo-${id}" class="section-title section-title--wide">${esc(b.h2)}</h2>
        <ol class="timeline">
${b.itens.map(([t, d]) => `          <li><h3>${esc(t)}</h3><p>${rich(d)}</p></li>`).join("\n")}
        </ol>
      </div>
    </section>`;
    case "faq":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap faq-grid">
        <div>
          <p class="eyebrow">Perguntas frequentes</p>
          <h2 id="titulo-${id}">${esc(b.h2)}</h2>
          <p>Não achou a sua? ${LINK_WHATS(WHATS("Olá! Vim pelo site e tenho uma dúvida."), "Pergunte pelo WhatsApp")}.</p>
        </div>
        <div class="faq">
${b.itens.map(([q, a]) => `          <details>
            <summary>${esc(q)}</summary>
            <p>${esc(a)}</p>
          </details>`).join("\n")}
        </div>
      </div>
    </section>`;
    case "galeria":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        ${eyebrow}<h2 id="titulo-${id}" class="section-title">${esc(b.h2)}</h2>
        ${b.intro ? `<p>${rich(b.intro)}</p>` : ""}
        <div class="gallery">
${b.itens.map(([img, legenda, alt], i) => `          <figure class="gallery-item${i === 0 ? " gallery-item--big" : ""}">
            <img src="/assets/img/${img}-sm.webp" srcset="/assets/img/${img}-sm.webp 800w, /assets/img/${img}-lg.webp 1472w" sizes="(max-width: 860px) 100vw, 50vw" width="800" height="600" loading="lazy" alt="${esc(alt)}">
            <figcaption>${esc(legenda)}</figcaption>
          </figure>`).join("\n")}
        </div>
      </div>
    </section>`;
    case "materiais":
      return `<section class="${cls}" aria-labelledby="titulo-${id}">
      <div class="wrap">
        <div class="center-head">
          ${eyebrow}<h2 id="titulo-${id}">${esc(b.h2)}</h2>
          ${b.intro ? `<p>${rich(b.intro)}</p>` : ""}
        </div>
        <ul class="cards cards--5">
${[...b.itens, ...MATERIAIS.filter((m) => !b.itens.some(([s]) => s === m.slug)).map((m) => [m.slug, m.resumo])].map(([slug, texto]) => {
  const m = byMaterial[slug];
  if (!m) throw new Error(`Pedra inexistente: ${slug}`);
  return `          <li class="card card--stone">
            <a href="${materialUrl(m)}">
              <img class="stone-tex" src="/assets/img/pedra-${slug}-sm.webp" width="800" height="600" loading="lazy" alt="Textura de ${esc(m.nome.toLowerCase())}">
              <div class="stone-body"><h3>${esc(m.nome)}</h3>
              <p>${esc(texto)}</p></div>
            </a>
          </li>`;
}).join("\n")}
        </ul>
      </div>
    </section>`;
    default:
      throw new Error(`Bloco desconhecido: ${b.tipo}`);
  }
};

// Título e texto próprios da seção de orçamento, para cada página não repetir o da home
const contato = (html, c) => !c ? html : html
  .replace('<h2 id="titulo-contato">Pedir orçamento</h2>', `<h2 id="titulo-contato">${esc(c.h2)}</h2>`)
  .replace("<p>Preencha o básico e a mensagem abre pronta no WhatsApp. Fotos e projeto você manda por lá.</p>", `<p>${esc(c.p)}</p>`);

// Card de página de cidade ganha link quando existe página do mesmo assunto:
// serviço com o mesmo nome ou pedra citada no título ("Granito Preto São Gabriel" -> /pedras/granito/)
const normal = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const APELIDOS = { "pedra miracema": "miracema", "pedra sao tome": "sao-tome", "ultracompacta": "superficie-ultracompacta", "marmore": "marmore", "pedra hijau": "basaltina" };
// Títulos de card que não batem pelo nome, mas têm página do mesmo assunto
const CARD_SERVICO = {
  "cozinha integrada": "bancadas-cozinha", "cozinha completa": "bancadas-cozinha", "bancada de apartamento": "bancada-granito",
  "lavanderia": "bancada-lavanderia", "cozinha e area gourmet": "cozinha-gourmet", "bancadas de banheiro": "bancada-banheiro",
  "escada de sobrado": "escadas", "escada interna": "escadas", "soleiras e peitoris": "soleiras-peitoris",
  "area gourmet com churrasqueira": "bancada-churrasqueira", "ilha em quartzito": "ilha-cozinha",
  "lavabo em marmore": "bancada-lavabo",
  "bordas": "bordas-bancada", "tipo de borda": "bordas-bancada", "bordas e espessura": "bordas-bancada",
  "meia-esquadria": "borda-meia-esquadria", "corte e meia-esquadria": "borda-meia-esquadria",
  "boleada": "borda-boleada", "chanfrada": "borda-chanfrada", "meia-cana": "borda-meia-cana",
  "engrossada": "borda-engrossada", "bisote": "borda-bisote", "ogiva": "borda-ogiva", "painel de sala": "paineis", "area externa": "bancada-varanda",
};
function linkDoCard(titulo) {
  const t = normal(titulo);
  if (t === "marmore travertino") return materialUrl(byMaterial.travertino);
  if (CARD_SERVICO[t]) return bySlug[CARD_SERVICO[t]].url;
  const s = SERVICOS.find((x) => normal(x.nome) === t);
  if (s) return s.url;
  const m = MATERIAIS.find((x) => t === normal(x.nome) || t.startsWith(normal(x.nome) + " "));
  if (m) return materialUrl(m);
  const apelido = Object.keys(APELIDOS).find((k) => t === k || t.startsWith(k + " "));
  return apelido ? materialUrl(byMaterial[APELIDOS[apelido]]) : null;
}

function contentPage(p) {
  const trail = [["Início", "/"], ...(p.trilha ?? []), [p.nome, p.url]];
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": p.schema ?? "WebPage",
        "@id": abs(p.url) + "#pagina",
        name: p.title,
        description: p.meta,
        ...(DISTINGUE_PAGINA[p.url] && { disambiguatingDescription: DISTINGUE_PAGINA[p.url] }),
        url: abs(p.url),
        inLanguage: "pt-BR",
        isPartOf: { "@id": SITE + "/#site" },
        about: { "@id": SITE + "/#empresa" },
        ...(p.schema === "AboutPage" ? { mainEntity: { "@id": SITE + "/#empresa" } } : {}),
        breadcrumb: { "@id": abs(p.url) + "#trilha" },
      },
      ...(p.ld ?? []),
      { ...breadcrumbLd(trail), "@id": abs(p.url) + "#trilha" },
    ],
  };
  const fundos = ["", "section--white"];
  const main = `<main id="conteudo">
    ${hero({ img: p.img, eyebrow: p.eyebrow, h1: p.h1, lead: p.lead, trail, whats: p.whats ?? "Olá! Vim pelo site e quero um orçamento." })}

    ${p.blocos.map((b, i) => bloco(b, b.id ?? `b${i + 1}`, fundos[i % 2])).join("\n\n    ")}

    ${contato(closingFor(p.formOpcao, p.formCidade), p.contato)}
  </main>`;
  return head({ title: p.title, meta: p.meta, path: p.url, img: p.img, ogAlt: p.imgAlt, jsonld }) + chrome + "\n\n  " + main + footerTail;
}

// ---------- Data de atualização ----------
// A data só muda quando muda o que a página diz (título, descrição ou o <main>). Cabeçalho e rodapé
// ficam de fora, para uma mudança no menu não "atualizar" as 104 páginas. A mesma data vai para o
// sitemap (lastmod), para o schema (dateModified) e para a linha "Atualizado em" do topo da página.
// scripts/lastmod.json guarda a impressão digital e a data de cada URL; vai junto com os scripts.
const hoje = new Date().toISOString().slice(0, 10);
const ARQ_LASTMOD = join(root, "scripts", "lastmod.json");
const lastmodAntes = (() => { try { return JSON.parse(readFileSync(ARQ_LASTMOD, "utf8")); } catch { return {}; } })();
const lastmod = {};
const DATA_ISO = "__DATA_ISO__", DATA_BR = "__DATA_BR__";
const dataDaPagina = (path, html) => {
  const essencia = [/<title>[\s\S]*?<\/title>/, /<meta name="description"[^>]*>/, /<main[\s\S]*<\/main>/].map((re) => (html.match(re) ?? [""])[0]).join("\n");
  const hash = createHash("sha256").update(essencia).digest("hex").slice(0, 16);
  const antes = lastmodAntes[path];
  lastmod[path] = antes?.hash === hash ? antes : { hash, data: hoje };
  return lastmod[path].data;
};
const dataBr = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
// Autoria: a empresa assina o texto (não há autor pessoa física definido). No schema, o nó principal
// da página ganha author/publisher apontando para a empresa e o dateModified.
const comData = (html, data) => html
  .replace(/(<script type="application\/ld\+json">\n)([\s\S]*?)(\n\s*<\/script>)/, (_, a, json, b) => {
    const ld = JSON.parse(json);
    const nos = ld["@graph"] ?? [ld];
    // author e dateModified são da página (WebPage), não do Service; locais só têm o nó do serviço
    const principal = nos.find((n) => /#pagina$/.test(n["@id"] ?? "")) ?? nos.find((n) => /#servico$/.test(n["@id"] ?? ""));
    if (principal?.["@type"] === "Service") { principal.dateModified = data; return a + JSON.stringify(ld, null, 2) + b; }
    if (principal) Object.assign(principal, { author: { "@id": SITE + "/#empresa" }, dateModified: data });
    return a + JSON.stringify(ld, null, 2) + b;
  })
  .replaceAll(DATA_ISO, data).replaceAll(DATA_BR, dataBr(data));

const write = (path, html) => {
  const file = join(root, path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, comData(html, dataDaPagina(path, html)));
  console.log("gerado", path);
};

for (const s of SERVICOS) write(s.url, servicePage(s));
write("/servicos/", indexPage());

// ---------- Blocos da home gerados a partir dos mesmos dados ----------
// Serviços por ambiente e cidades atendidas: a home usa os GRUPOS e os LOCAIS, para não manter duas listas.
function homeServicos() {
  return `<section class="section section--tight-top" id="servicos" aria-labelledby="titulo-servicos">
      <div class="wrap">
        <div class="head-row">
          <h2 id="titulo-servicos">Serviços por ambiente</h2>
          <p>Escolha o ambiente da sua obra. Em cada um você vê as peças que fazemos, as pedras indicadas e o que entra no orçamento.</p>
        </div>
        <ul class="cards">
${GRUPOS.map((g) => `          <li class="card card--group">
            <img class="group-img" src="/assets/img/${g.img}-sm.webp" width="800" height="600" loading="lazy" alt="${esc(g.imgAlt)}">
            <h3>${esc(g.nome)}</h3>
            <p>${esc(g.texto)}</p>
            <ul class="group-links">
${g.slugs.map((slug) => `              <li><a href="${bySlug[slug].url}">${esc(bySlug[slug].nome)}</a></li>`).join("\n")}
            </ul>
          </li>`).join("\n")}
        </ul>
        <p class="more-row"><a class="btn" href="/servicos/">Ver todos os serviços${ARROW}</a></p>
      </div>
    </section>`;
}

function homeLocais() {
  const cidades = LOCAIS.filter((l) => /^\/(?!onde-atendemos\/)[^/]+\/$/.test(l.url));
  const bairros = LOCAIS.filter((l) => /^\/campinas\/[^/]+\/$/.test(l.url));
  return `<section class="section section--tight-top" id="onde-atendemos" aria-labelledby="titulo-locais">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow">Onde atendemos</p>
            <h2 id="titulo-locais">Campinas e cidades vizinhas</h2>
          </div>
          <p>A medição e a instalação são feitas pela nossa equipe, saindo da fábrica em Campinas. Em cada cidade e bairro contamos o que muda na obra, de regra de condomínio a acesso para a peça. <a href="/onde-atendemos/">Ver todas as regiões</a>.</p>
        </div>
${cardsCidades(cidades)}
        <p class="chips-label">Bairros de Campinas</p>
        <ul class="chips chips--sm">
${bairros.map((l) => `          <li><a href="${l.url}">${esc(l.nome)}</a></li>`).join("\n")}
        </ul>
      </div>
    </section>`;
}

const entre = (html, nome, bloco) => {
  const re = new RegExp(`(<!-- ${nome}:inicio[^>]*-->)[\\s\\S]*?(\n    <!-- ${nome}:fim -->)`);
  if (!re.test(html)) throw new Error(`Marcadores ${nome} não encontrados no index.html`);
  return html.replace(re, (_, ini, fim) => `${ini}\n    ${bloco}${fim}`);
};
// Depoimentos: blockquote com nome e obra. Sem marcação de Review no schema (ver depoimentos.mjs).
// Seção clara entre a galeria (areia) e o "Quem somos", no padrão dos cards do site: canto recortado,
// título serifado e o traço laranja do topo trocado pelas estrelas. O depoimento em destaque ocupa duas colunas.
const estrelas = (nota) => `<p class="stars"><span class="sr-only">Nota ${nota} de 5</span>${Array.from({ length: 5 }, (_, i) => `<svg class="${i < nota ? "on" : "off"}" aria-hidden="true"><use href="#i-star"/></svg>`).join("")}</p>`;
const depoimentoCard = (d) => `          <li class="card card--depoimento${d.destaque ? " card--depoimento-destaque" : ""}">${d.exemplo ? "<!-- EXEMPLO: trocar por depoimento real (scripts/depoimentos.mjs) -->" : ""}
            <figure>
              ${estrelas(d.nota)}
              <blockquote><p>${esc(d.texto)}</p></blockquote>
              <figcaption>
                <p class="eyebrow">${esc(d.obra)}</p>
                <strong>${esc(d.nome)}</strong> · ${esc(d.lugar)}
              </figcaption>
            </figure>
          </li>`;
const depoimentosHtml = (h2Id) => {
  if (DEPOIMENTOS.filter((d) => d.destaque).length !== 1) throw new Error("depoimentos.mjs: marque exatamente um depoimento com destaque: true");
  for (const d of DEPOIMENTOS) if (!(d.nota >= 1 && d.nota <= 5)) throw new Error(`depoimentos.mjs: nota inválida em ${d.nome}`);
  const ordem = [...DEPOIMENTOS.filter((d) => d.destaque), ...DEPOIMENTOS.filter((d) => !d.destaque)];
  return `<section class="section section--white section--tight-top" id="depoimentos" aria-labelledby="${h2Id}">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow">Depoimentos</p>
            <h2 id="${h2Id}">Quem já tem a pedra em casa conta como foi</h2>
          </div>
          <p>Da escolha da chapa ao dia da instalação, o que mais marcou para cada cliente.</p>
        </div>
        <ul class="cards cards--depoimentos">
${ordem.map(depoimentoCard).join("\n")}
        </ul>
      </div>
    </section>`;
};
const exemplos = DEPOIMENTOS.filter((d) => d.exemplo).length;
if (exemplos) console.warn(`AVISO: ${exemplos} depoimento(s) de exemplo em scripts/depoimentos.mjs. Troque por depoimentos reais antes de publicar.`);
let homeNova = entre(entre(entre(home, "servicos", homeServicos()), "locais", homeLocais()), "depoimentos", depoimentosHtml("titulo-depoimentos"));
// Schema da empresa na home: endereço, mapa, área atendida (cidades com QID + raio), assuntos que domina
// (cada pedra pelo @id da página dela) e catálogo apontando para o Service de cada página. Sai dos mesmos
// dados das páginas, para não ficar uma lista à mão no index.html que desatualiza.
const comEmpresa = (html) => html.replace(/(<script type="application\/ld\+json">\s*)([\s\S]*?)(\s*<\/script>)/, (_, a, json, b) => {
  const ld = JSON.parse(json);
  const e = ld["@graph"].find((n) => n["@id"] === SITE + "/#empresa");
  Object.assign(e, {
    disambiguatingDescription: "Marmoraria com fábrica própria no Centro de Campinas, SP, que corta, dá acabamento e instala peças de pedra sob medida.",
    address: ENDERECO,
    hasMap: MAPA,
    areaServed: [...CIDADES.map(cidade), AREA_ATENDIMENTO],
    knowsAbout: MATERIAIS.map((m) => ({ "@id": abs(materialUrl(m)) + "#pedra" })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de marmoraria",
      itemListElement: GRUPOS.map((g) => ({
        "@type": "OfferCatalog",
        name: g.nome,
        itemListElement: g.slugs.map((slug) => ({ "@type": "Offer", itemOffered: { "@id": abs(bySlug[slug].url) + "#servico" } })),
      })),
    },
  });
  return a + JSON.stringify(ld, null, 2).replace(/\n/g, "\n  ") + b;
});
homeNova = comEmpresa(homeNova);
if (homeNova !== home) { writeFileSync(join(root, "index.html"), homeNova); console.log("atualizado / (blocos da home)"); }

for (const m of MATERIAIS) write(materialUrl(m), materialPage(m));
write("/pedras/", materiaisIndex());
for (const p of [...PAGINAS, ...LOCAIS]) write(p.url, contentPage(p));

const urls = ["/", "/servicos/", ...SERVICOS.map((s) => s.url), "/pedras/", ...MATERIAIS.map(materialUrl), ...[...PAGINAS, ...LOCAIS].map((p) => p.url)];
for (const href of linksNoTexto) if (!urls.includes(href.split("#")[0])) throw new Error(`Link no texto para página inexistente: ${href}`);

// A home é escrita à mão (index.html), fora do write(): a data dela sai do mesmo cálculo
if (!lastmod["/"]) dataDaPagina("/", readFileSync(join(root, "index.html"), "utf8"));
for (const u of Object.keys(lastmod)) if (!urls.includes(u)) delete lastmod[u];
writeFileSync(ARQ_LASTMOD, JSON.stringify(lastmod, null, 2) + "\n");
writeFileSync(join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${abs(u)}</loc>
    <lastmod>${lastmod[u].data}</lastmod>
  </url>`).join("\n")}
</urlset>
`);
console.log("gerado /sitemap.xml");

// ---------- Páginas retiradas ----------
// O endereço antigo leva para a página que ficou com o assunto. Não entra no sitemap.
const RETIRADAS = { "/campinas/": "/" };
for (const [de, para] of Object.entries(RETIRADAS)) {
  if (urls.includes(de)) throw new Error(`${de} está em RETIRADAS e ainda é gerada`);
  writeFileSync(join(root, de, "index.html"), `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>Página movida | Marmoraria Campinas</title>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${abs(para)}">
  <meta http-equiv="refresh" content="0; url=${para}">
</head>
<body><p><a href="${para}">Esta página mudou de endereço.</a></p></body>
</html>
`);
  console.log("redirecionado", de, "->", para);
}

// ---------- Canibalização ----------
// Duas páginas não podem disputar a mesma busca. Quebra o build se:
// - dois títulos ou dois H1 começam igual (o trecho antes de "|" ou ":");
// - outra página que não a home usa "marmoraria em Campinas" no título (o termo é da home);
// - duas páginas dividem mais de 15% do texto próprio (trechos de 5 palavras, sem contar o que se
//   repete em 5 páginas ou mais, que é molde: rótulos da ficha, chamadas e rodapé das seções).
const LIMITE_TEXTO_IGUAL = 0.15;
const normal5 = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const lidas = urls.map((u) => {
  const html = readFileSync(join(root, u, "index.html"), "utf8");
  const tag = (t) => (html.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) ?? [, ""])[1].replace(/<[^>]+>/g, "").trim();
  const main = (html.match(/<main[\s\S]*<\/main>/) ?? [""])[0]
    .replace(/<section class="closing"[\s\S]*?<\/section>|<ul class="(?:cards|chips)[^"]*">[\s\S]*?<\/ul>\s*<\/div>|<nav[\s\S]*?<\/nav>|<script[\s\S]*?<\/script>|<form[\s\S]*?<\/form>/gi, " ");
  const palavras = normal5(main.replace(/<[^>]+>/g, " ")).split(/[^a-z0-9]+/).filter(Boolean);
  const trechos = new Set();
  for (let i = 0; i + 5 <= palavras.length; i++) trechos.add(palavras.slice(i, i + 5).join(" "));
  return { url: u, title: tag("title"), h1: tag("h1"), trechos };
});
const chave = (s) => normal5(s).split(/[|:]/)[0].replace(/[^a-z0-9]+/g, " ").trim();
for (const campo of ["title", "h1"]) {
  const vistos = new Map();
  for (const p of lidas) {
    const k = chave(p[campo]);
    if (vistos.has(k)) throw new Error(`Canibalização: ${campo} de ${p.url} e ${vistos.get(k)} começam igual ("${k}")`);
    vistos.set(k, p.url);
  }
}
for (const p of lidas) if (p.url !== "/" && /marmoraria em campinas/.test(normal5(p.title))) throw new Error(`Canibalização: ${p.url} usa "marmoraria em Campinas" no título, termo da home`);
const freq = new Map();
for (const p of lidas) for (const t of p.trechos) freq.set(t, (freq.get(t) ?? 0) + 1);
for (const p of lidas) p.proprios = new Set([...p.trechos].filter((t) => freq.get(t) < 5));
for (let i = 0; i < lidas.length; i++) for (let j = i + 1; j < lidas.length; j++) {
  const [a, b] = [lidas[i], lidas[j]].sort((x, y) => x.proprios.size - y.proprios.size);
  if (!a.proprios.size) continue;
  let iguais = 0;
  for (const t of a.proprios) if (b.proprios.has(t)) iguais++;
  if (iguais / a.proprios.size > LIMITE_TEXTO_IGUAL) throw new Error(`Canibalização: ${a.url} repete ${Math.round((100 * iguais) / a.proprios.size)}% do texto de ${b.url}`);
}
console.log("sem canibalização entre", lidas.length, "páginas");

// ---------- FAQPage só na home ----------
// O Google parou de mostrar o resultado de FAQ em 07/05/2026. A marcação da home fica (não atrapalha),
// mas não vale espalhar: as perguntas das outras páginas continuam como texto, sem FAQPage no schema.
for (const u of urls) if (u !== "/" && readFileSync(join(root, u, "index.html"), "utf8").includes('"FAQPage"')) throw new Error(`${u} tem FAQPage; mantenha só na home`);

// ---------- robots.txt ----------
// Busca e respostas com IA liberadas: quem pergunta por marmoraria ao ChatGPT, Perplexity ou Claude deve
// receber o site como fonte. Os robôs que só coletam texto para treino ficam num grupo à parte, também
// liberados: o conteúdo é público e ser conhecido pelos modelos ajuda a marca. Para bloquear o treino,
// troque TREINO_LIBERADO para false.
const TREINO_LIBERADO = true;
const BUSCA_IA = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"];
const TREINO_IA = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider", "cohere-ai", "Meta-ExternalAgent"];
const sinal = `search=yes, ai-input=yes, ai-train=${TREINO_LIBERADO ? "yes" : "no"}`;
const grupo = (titulo, bots, regra) => `# ${titulo}\n${bots.map((b) => `User-agent: ${b}`).join("\n")}\n${regra}\nContent-Signal: ${sinal}\n`;
writeFileSync(join(root, "robots.txt"), [
  grupo("Busca e respostas com IA: citam e linkam o site", BUSCA_IA, "Allow: /"),
  grupo("Coleta para treino de modelos: decisão de licença, separada da busca", TREINO_IA, TREINO_LIBERADO ? "Allow: /" : "Disallow: /"),
  grupo("Google, Bing, Apple e demais robôs", ["*"], "Allow: /"),
  `Sitemap: ${abs("/sitemap.xml")}\n`,
].join("\n"));
console.log("gerado /robots.txt");

// ---------- llms.txt ----------
// Mapa do site em Markdown para assistentes de IA (formato de llmstxt.org). O Google não usa; ChatGPT,
// Claude e Perplexity podem usar para achar a página certa. Sai dos mesmos dados das páginas, então
// acompanha cada build. Telefone e endereço ficam de fora até existirem os dados reais (CHECKLIST-SEO.md).
const linhaLlm = (nome, url, desc) => `- [${nome}](${abs(url)}): ${desc}`;
const servicoLlm = (s) => linhaLlm(s.nome, s.url, s.meta);
const noGrupo = new Set(GRUPOS.flatMap((g) => g.slugs));
const soltos = SERVICOS.filter((s) => !noGrupo.has(s.slug));
const lugares = LOCAIS.filter((l) => l.url !== "/onde-atendemos/");
const legais = ["/privacidade/", "/termos/", "/cookies/"];
writeFileSync(join(root, "llms.txt"), `# Marmoraria Campinas

> Marmoraria com fábrica própria em Campinas, SP. Faz bancadas, pias, escadas, pisos, revestimentos e peças sob medida em granito, quartzito, mármore, quartzo e superfícies industrializadas, com medição no local, chapa escolhida pelo cliente antes do corte e instalação pela equipe da fábrica. Atende Campinas e cidades vizinhas.

Como a empresa trabalha:

- O orçamento sai item por item: pedra, acabamentos, recortes, frete e instalação em linhas separadas.
- A medição é feita no local depois que armários e paredes estão prontos. Se a peça não encaixar por erro dessa medida, é refeita sem custo.
- Prazo e data de instalação vão escritos no contrato, definidos depois da medição.
- O sinal fica ligado a uma etapa que o cliente confere: medição feita ou chapa reservada no nome dele.
- Atende pessoas físicas, arquitetos, marceneiros, construtoras e empresas.

${GRUPOS.map((g) => `## ${g.nome}\n\n${g.texto}\n\n${g.slugs.map((slug) => servicoLlm(bySlug[slug])).join("\n")}`).join("\n\n")}
${soltos.length ? `\n## Outros serviços\n\n${soltos.map(servicoLlm).join("\n")}\n` : ""}
## Tipos de pedra

Guia de cada material: o que é, onde usar, onde evitar e como cuidar. Nomes parecidos não são a mesma coisa: quartzo é industrializado, com resina, e quartzito é rocha natural; Silestone é uma marca de quartzo e Dekton uma marca de superfície ultracompacta, as duas da Cosentino.

${MATERIAIS.map((m) => linhaLlm(m.nome, materialUrl(m), `${m.resumo} ${ENTIDADES[m.slug].distingue}`)).join("\n")}

## Onde atendemos

${lugares.map((l) => linhaLlm(l.bairro ? `${l.nome}, Campinas` : l.nome, l.url, l.meta)).join("\n")}

## Empresa e atendimento

${PAGINAS.filter((p) => !legais.includes(p.url)).map((p) => linhaLlm(p.nome, p.url, p.meta)).join("\n")}

## Optional

${PAGINAS.filter((p) => legais.includes(p.url)).map((p) => linhaLlm(p.nome, p.url, p.meta)).join("\n")}
`);
console.log("gerado /llms.txt");

// ---------- Cabeçalhos de segurança e redirecionamentos da hospedagem ----------
// A hospedagem ainda não foi definida, então o mesmo conteúdo sai nos formatos das mais comuns:
// _headers e _redirects (Netlify e Cloudflare Pages), .htaccess (Apache: Hostinger, Locaweb, HostGator)
// e vercel.json (Vercel). Cada hospedagem lê só o seu arquivo e ignora os outros.
// CSP: o site só carrega arquivos próprios (CSS, JS, fontes e imagens em /assets/). O WhatsApp abre em
// outra aba, o que a CSP não bloqueia. Ao colocar um mapa do Google, inclua "frame-src https://www.google.com".
const CSP = [
  "default-src 'self'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'",
  "connect-src 'self'", "form-action 'self'", "frame-ancestors 'none'", "base-uri 'self'", "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");
const CABECALHOS = {
  "Content-Security-Policy": CSP,
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};
// Os arquivos de /assets/ não têm hash no nome, então o cache é de uma semana, não de um ano:
// uma foto trocada com o mesmo nome aparece para todos em até 7 dias.
const CACHE_ASSETS = "public, max-age=604800";
const DOMINIO = new URL(SITE).host;
const PASTAS_DE_TRABALHO = ["scripts", "claude-seo-main", "claude-blog-main", "materiais"];
writeFileSync(join(root, "_headers"), `/*\n${Object.entries(CABECALHOS).map(([k, v]) => `  ${k}: ${v}`).join("\n")}\n\n/assets/*\n  Cache-Control: ${CACHE_ASSETS}\n`);
// No Netlify o redirecionamento só vale se não existir arquivo no endereço; lá, troque "301" por "301!".
writeFileSync(join(root, "_redirects"), Object.entries(RETIRADAS).map(([de, para]) => `${de} ${para} 301\n`).join(""));
writeFileSync(join(root, ".htaccess"), `# Gerado por scripts/gerar-paginas.mjs. Não edite à mão.
Options -Indexes
RewriteEngine On

# HTTPS e www: um endereço só para cada página
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^${DOMINIO.replace(/\./g, "\\.")}$ [NC]
RewriteRule ^(.*)$ ${SITE}/$1 [R=301,L]

# Endereço que não existe: status 404 com a página de erro do site
ErrorDocument 404 /404.html

# Páginas retiradas
${Object.entries(RETIRADAS).map(([de, para]) => `RewriteRule ^${de.slice(1)}?$ ${para} [R=301,L]`).join("\n")}

# Pastas de trabalho que não fazem parte do site
RedirectMatch 404 ^/(${PASTAS_DE_TRABALHO.join("|")})/
<FilesMatch "\\.(md|mjs|xlsx|pdf)$">
  Require all denied
</FilesMatch>

<IfModule mod_headers.c>
${Object.entries(CABECALHOS).map(([k, v]) => `  Header always set ${k} "${v}"`).join("\n")}
  <FilesMatch "\\.(css|js|woff2|webp|jpg|png|svg)$">
    Header set Cache-Control "${CACHE_ASSETS}"
  </FilesMatch>
</IfModule>
`);
writeFileSync(join(root, "vercel.json"), JSON.stringify({
  trailingSlash: true,
  redirects: Object.entries(RETIRADAS).map(([source, destination]) => ({ source, destination, permanent: true })),
  headers: [
    { source: "/(.*)", headers: Object.entries(CABECALHOS).map(([key, value]) => ({ key, value })) },
    { source: "/assets/(.*)", headers: [{ key: "Cache-Control", value: CACHE_ASSETS }] },
  ],
}, null, 2) + "\n");
console.log("gerados _headers, _redirects, .htaccess e vercel.json");

// ---------- Página 404 ----------
// Endereço que não existe recebe status 404 de verdade (não um 200 com a home), com saídas úteis:
// os ambientes, as pedras e as regiões, e o WhatsApp para quem veio de um link antigo.
// Netlify, Cloudflare Pages, Vercel e o http-server usam /404.html sozinhos; no Apache vale o ErrorDocument.
const pagina404 = head({ title: "Página não encontrada | Marmoraria Campinas", meta: "Esta página não existe ou mudou de endereço. Veja os serviços, os tipos de pedra e as regiões que a Marmoraria Campinas atende.", path: "/404.html", img: "fabrica-corte-de-pedra-campinas", ogAlt: "Fábrica de pedra da Marmoraria Campinas", jsonld: { "@context": "https://schema.org", "@type": "WebPage", name: "Página não encontrada", inLanguage: "pt-BR", isPartOf: { "@id": SITE + "/#site" } } })
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow">')
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<meta property="og:url"[^>]*>/, "")
  + chrome + `

  <main id="conteudo">
    <section class="section">
      <div class="wrap narrow prose">
        <p class="eyebrow">Erro 404</p>
        <h1>Esta página não existe ou mudou de endereço</h1>
        <p>O link pode estar errado ou ser de uma versão antiga do site. Escolha por onde continuar ou fale direto com a gente.</p>
        <p><a class="btn" href="/">Ir para o início${ARROW}</a> <a class="btn" href="${WHATS("Olá! Vim pelo site e não achei a página que procurava.")}" target="_blank" rel="noopener">Falar pelo WhatsApp${ICO_WHATS}</a></p>
      </div>
    </section>

    <section class="section section--white" aria-labelledby="titulo-ambientes">
      <div class="wrap">
        <h2 id="titulo-ambientes" class="section-title">Serviços por ambiente</h2>
        <ul class="cards">
${GRUPOS.map((g) => `          <li class="card">
            <a href="${bySlug[g.slugs[0]].url}">
              <h3>${esc(g.nome)}</h3>
              <p>${esc(g.texto)}</p>
            </a>
          </li>`).join("\n")}
        </ul>
        <p class="chips-label">Tipos de pedra</p>
        <ul class="chips chips--sm">
${MATERIAIS.map((m) => `          <li><a href="${materialUrl(m)}">${esc(m.nome)}</a></li>`).join("\n")}
        </ul>
        <p class="chips-label">Onde atendemos</p>
        <ul class="chips chips--sm">
${LOCAIS.filter((l) => l.url !== "/onde-atendemos/").map((l) => `          <li><a href="${l.url}">${esc(l.nome)}</a></li>`).join("\n")}
        </ul>
      </div>
    </section>

    ${closingRaw}
  </main>` + footerTail;
writeFileSync(join(root, "404.html"), pagina404);
console.log("gerado /404.html");
