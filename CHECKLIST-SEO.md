# Checklist de SEO · Marmoraria Campinas

Cruzamento do site com os critérios de `claude-seo-main/skills` (auditoria de 23/12/2026, 104 páginas).
`[x]` feito · `[ ]` falta · `[~]` feito em parte ou depende de terceiros.

## Já atendido

- [x] Páginas prontas no HTML, sem depender de JavaScript (título, canonical, schema e texto no código-fonte)
- [x] Um H1 por página, sem pular nível de título
- [x] Canonical próprio em todas as páginas
- [x] Títulos e H1 únicos, com trava no build contra canibalização (`gerar-paginas.mjs`)
- [x] Texto próprio por página: nenhum par divide mais de 15% do texto (trava no build)
- [x] Páginas de cidade com informação local própria, 13 páginas de lugar (abaixo do alerta de 30)
- [x] Schema JSON-LD válido em todas as páginas, com `@id` ligando empresa, site, páginas, serviços e pedras
- [x] Desambiguação no schema: cada pedra com `disambiguatingDescription` e `sameAs` no Wikidata quando é a mesma coisa; cidades e bairros com `sameAs` no Wikidata
- [x] Open Graph e Twitter Card em todas as páginas
- [x] Imagens em WebP, com `width` e `height`, `srcset`, `loading="lazy"` abaixo da dobra e `fetchpriority` na principal
- [x] Imagens decorativas com `alt=""`
- [x] Sitemap XML declarado no `robots.txt`, só com páginas que existem
- [x] Política de privacidade, termos e cookies

## Crítico

- [ ] **Trocar os 5 depoimentos de exemplo** em `scripts/depoimentos.mjs` por depoimentos reais (ver "Alto").
- [ ] **Trocar os dados de exemplo** nas 104 páginas e no schema (endereço já trocado para Av. Francisco Glicério, 1757, Centro, CEP 13012-000): CNPJ 00.000.000/0001-00, telefone (19) 99999-9999 e WhatsApp `5519999999999` (`index.html`, `assets/js/main.js` e `WHATS` em `gerar-paginas.mjs`). Os dados precisam ser iguais, letra por letra, aos do Perfil da Empresa no Google.
- [~] **301 de `/campinas/` para `/`**: as regras já saem prontas em `.htaccess`, `_redirects` e `vercel.json` (ver "Baixo e opcional"). Falta publicar na hospedagem escolhida. Até lá, vale o aviso com `noindex` e `meta refresh` gravado em `/campinas/`.

## Alto

- [~] **Schema da empresa** (`index.html`):
  - [x] tipo `HomeAndConstructionBusiness` + `GeneralContractor`
  - [x] logo em PNG 512×512 (`assets/img/logo-marmoraria-campinas.png`, feito a partir do favicon)
  - [x] `email`, `priceRange` ("$"), `currenciesAccepted`, `contactPoint`, `knowsAbout` e `slogan`
  - [x] endereço real no schema e no texto visível, iguais
  - [x] `hasMap` (busca do endereço no Google Maps), `areaServed` com as 7 cidades (QID do Wikidata) + `GeoCircle` de 35 km a partir do centro de Campinas, `knowsAbout` apontando para cada pedra e catálogo de serviços apontando para o `Service` de cada página (`scripts/geo.mjs`)
  - [ ] trocar o `hasMap` pelo link do Perfil da Empresa no Google quando ele existir
  - [ ] `geo` (latitude e longitude com 5 casas): copiar do pino da fábrica no Google Maps. O OpenStreetMap só acha a avenida, não o número 1757
  - [ ] `sameAs`: links do Perfil da Empresa no Google, Instagram e Facebook, quando existirem
  - [ ] confirmar o domínio do e-mail: o site é `.com.br` e o e-mail informado é `contato@marmorariacampinas.com`
- [~] **Depoimentos no site**: seção "Quem já tem a pedra em casa conta como foi" na home, com nota de 5 estrelas, um depoimento em destaque e carrossel no celular, gerado de `scripts/depoimentos.mjs`, sem marcação de estrelas no schema.
  - [ ] **Os 5 depoimentos são exemplos** (`exemplo: true`). O build avisa a cada execução. Publicar depoimento inventado engana o consumidor: troque por depoimentos reais, com autorização do cliente, antes de publicar.
- [ ] Avaliações no Google: pelo menos 10, nota 4,5 ou mais, recentes e respondidas.
- [x] **Contato só por WhatsApp e e-mail**, por decisão do cliente (sem telefone clicável e sem mapa):
  - o número deixou de aparecer escrito; no lugar, botão "Chamar no WhatsApp" com o ícone, na seção de contato e no rodapé de todas as páginas
  - todos os botões e links que abrem o WhatsApp levam o ícone do WhatsApp
  - e-mail `contato@marmorariacampinas.com` visível no contato, no rodapé, em `/fale-conosco/`, na política de privacidade e no schema
- [x] **Imagens recomprimidas** com `node scripts/otimizar-imagens.mjs` (originais no backup):
  - todas as `-lg` abaixo de 200 KB e as `-sm` abaixo de 100 KB, exceto a basaltina (236 KB e 119 KB): a textura tem grão demais para descer sem estragar a pedra, e fica dentro da faixa de alerta, não da crítica
  - basaltina, Dekton e ultracompacta `-lg` ficaram com 1177 px de largura (80%), sem mudar a proporção
  - [ ] Dekton e superfície ultracompacta usam **a mesma foto**: vale trocar a do Dekton por uma foto própria ou com licença livre

## Médio

- [x] **Desambiguação em todas as páginas**:
  - serviços: caixa "Nesta página" (o que a página trata e link para o assunto vizinho) e o mesmo texto no `disambiguatingDescription`; `serviceOutput` com o item do Wikidata quando é exato (bancada, escada, soleira, peitoril...) em `scripts/servicos-entidades.mjs`; o build quebra se um serviço ficar sem escopo
  - pedras: caixa "Não confunda" com o `distingue` de `ENTIDADES`
  - cidades e bairros: QID do Wikidata e tipo do lugar (município, distrito ou bairro)
  - home, índices e institucionais: `disambiguatingDescription` próprio

- [x] **Páginas de serviço e de pedra com pelo menos 800 palavras.** As 32 que estavam abaixo ganharam seções e dúvidas próprias em `scripts/conteudo-extra.mjs`, sem número sem fonte e sem repetir texto de outra página (a trava de 15% continua passando).
  - Também cresceram `/duvidas/` (FAQ), `/cuidados/` e `/pedir-orcamento/`.
  - [ ] `/projetos/` (316 palavras) só cresce com obras reais: fotos, bairro, pedra usada e o que o cliente pediu. Não dá para inventar.
  - As páginas legais, `/fale-conosco/`, `/pedras/` e `/onde-atendemos/` seguem os mínimos do tipo delas e ficaram como estão.
- [x] **Títulos entre 30 e 60 caracteres e descrições entre 120 e 160** nas 104 páginas, com o termo principal no começo.
- [x] **Bairros com links em 11 páginas cada** (antes eram 2):
  - cada bairro lista os outros bairros de Campinas;
  - cada página de serviço mostra os lugares onde ela está entre os pedidos mais comuns, a partir da mesma lista que a página do lugar já usa.
- [x] **Autoria e data de atualização** em todas as páginas internas: linha "Texto da equipe da Marmoraria Campinas · Atualizado em…" no topo, com link para `/a-marmoraria/`, e `author` + `dateModified` no schema. A data é a mesma do sitemap e só muda quando o texto muda.
- [ ] Fotos próprias de obras e casos de antes e depois: dependem de material real da marmoraria
- [x] **Página 404 de verdade** (`/404.html`, gerada pelo build). Tem `noindex`, os serviços por ambiente, as pedras, as regiões e o WhatsApp. No Apache entra pelo `ErrorDocument` do `.htaccess`; Netlify, Cloudflare e Vercel usam o arquivo sozinhos. Testado no servidor local: devolve status 404.
- [x] **`lastmod` com a data real** em que o título, a descrição ou o texto da página mudou. A impressão digital de cada página fica em `scripts/lastmod.json`, que precisa ir junto com os scripts. Testado: alterando uma frase do Silestone, só essa URL ganhou data nova.

## Baixo e opcional

- [x] **`robots.txt` com os robôs de IA separados**, gerado pelo build:
  - busca com IA (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User) num grupo
  - coleta para treino (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Bytespider, cohere-ai, Meta-ExternalAgent) em outro
  - linha `Content-Signal` em cada grupo
  - a decisão foi liberar o treino; para bloquear, mude `TREINO_LIBERADO` para `false` em `gerar-paginas.mjs`
- [x] **`/llms.txt`**, gerado pelo build com os mesmos dados das páginas:
  - como a empresa trabalha
  - serviços por ambiente
  - as 18 pedras, cada uma com a frase do que ela não é
  - cidades e bairros, páginas institucionais e, no fim, as legais
  - telefone e endereço ficam de fora até existirem os dados reais
  - o Google não usa esse arquivo; ele serve para ChatGPT, Claude e Perplexity
- [~] **Cabeçalhos de segurança**: gerados pelo build nos formatos das hospedagens mais comuns, mas só passam a valer quando o site for publicado:
  - `_headers` (Netlify e Cloudflare Pages)
  - `.htaccess` (Apache: Hostinger, Locaweb, HostGator)
  - `vercel.json` (Vercel)
  - cabeçalhos incluídos: CSP só com arquivos próprios, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy e Cross-Origin-Opener-Policy
  - cache de 1 semana para `/assets/`
  - [x] único estilo inline que existia (o sprite de ícones) trocado pela classe `.sprite`, para a CSP não precisar de `unsafe-inline`
  - [x] `.htaccess` força HTTPS e www, faz o 301 de `/campinas/` e bloqueia as pastas de trabalho e os arquivos `.md`, `.mjs`, `.xlsx` e `.pdf`
  - [ ] apagar os arquivos das hospedagens que não forem usadas
  - [ ] no Netlify, trocar `301` por `301!` no `_redirects`
  - [ ] testar em securityheaders.com depois de publicar
  - [ ] HSTS `preload`: só depois de confirmar que todo subdomínio funciona em HTTPS
- [x] **FAQPage**: mantido só na home, sem espalhar para outras páginas, porque o Google parou de mostrar o resultado especial de FAQ em 07/05/2026. Uma trava no build quebra se outra página ganhar FAQPage.

## Fora do site

- [ ] Perfil da Empresa no Google: categoria principal certa, cerca de 4 secundárias, fotos, vídeo e posts
- [ ] Bing Places, Apple Maps (Apple Business Connect), Facebook e guias locais, sempre com os mesmos dados
- [ ] Links locais: associação comercial, imprensa da região, fornecedores e parceiros
- [ ] Depois de publicar: enviar o sitemap no Google Search Console e no Bing Webmaster Tools
