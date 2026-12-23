# Relatório de trabalho · 23/12/2026

Tudo o que foi feito no site da Marmoraria Campinas nesta sessão, na ordem em que aconteceu.
O site é gerado por `node scripts/gerar-paginas.mjs`; todas as mudanças foram feitas nos dados e no gerador
(`scripts/*.mjs`), nunca à mão no HTML gerado. O estado atual das pendências está em `CHECKLIST-SEO.md`.

Backup de antes das mudanças: `../marmoraria-campinas-backup-2026-12-23/` (scripts, página `/campinas/`,
`index.html`, `sitemap.xml` e as imagens originais em `img-originais/`).

---

## 1. Análise de canibalização

- Levantados título e H1 das 105 páginas e medido o texto repetido entre pares (trechos de 5 palavras).
- Nenhuma página era cópia de outra (12% a 36% de texto em comum), mas havia páginas disputando a mesma busca:
  - `/` e `/campinas/` com o mesmo título e H1 ("Marmoraria em Campinas");
  - `/bancadas/porcelanato/` e `/pedras/porcelanato/` com título praticamente igual;
  - `/pedras/dekton/` e `/pedras/superficie-ultracompacta/` (Dekton é uma ultracompacta);
  - `/pedras/quartzo/`, `/pedras/silestone/` e `/bancadas/quartzo/`;
  - `/pedras/nanoglass/` e `/pedras/supernano/`;
  - `/restauracao/` e `/restauracao/polimento/`; `/paineis/` e `/paredes/`;
  - páginas de apoio (`/servicos/`, `/pedir-orcamento/`, `/onde-atendemos/`) com "Marmoraria em Campinas" no título.

## 2. Correção da canibalização e desambiguação

- **Página `/campinas/` excluída** (pedido do cliente):
  - removida de `LUGARES`, de `cidades-extra.mjs` e de `cidades-extensao.mjs`;
  - links trocados para `/`; trilha dos bairros virou Início › Onde atendemos › bairro;
  - no endereço antigo fica um aviso com `noindex`, canonical e `meta refresh` para `/` (lista `RETIRADAS`).
- **Títulos e foco separados**: quartzo (o que é o quartzo industrializado) × Silestone (a marca) × bancada de
  quartzo; ultracompacta (a categoria) × Dekton (a marca); porcelanato, supernano e nanoglass com foco próprio;
  `/restauracao/` e `/escadas/` com o termo amplo; painel (TV, sala, lavabo) × parede revestida;
  bancada de granito sem "para cozinha"; títulos de serviços, orçamento e onde atendemos sem "Marmoraria em Campinas".
- **Textos reescritos**: `/duvidas/` (repetia 23% do FAQ da home), Silestone e Dekton (ficha, cuidados e comparação).
- **Schema das pedras**: entidade própria por pedra (`ENTIDADES` em `materiais.mjs`) com `disambiguatingDescription`
  ("o que ela não é"), `alternateName` e `sameAs` para o Wikidata e a Wikipédia só quando o item é exatamente
  aquela pedra; Silestone e Dekton apontam para o site da Cosentino.
- **Schema dos serviços**: `mentions` apontando para a página de cada pedra citada.
- **Cidades e bairros**: `sameAs` para o Wikidata (evita confundir com o Campinas de Goiânia).
- **Trava no build** (quebra a geração se acontecer de novo):
  - dois títulos ou dois H1 que começam igual;
  - outra página além da home com "marmoraria em Campinas" no título;
  - duas páginas com mais de 15% do texto próprio em comum.
- Regra registrada no `CLAUDE.md`.

## 3. Servidor local

- `npx http-server . -p 8099 -c-1` em http://localhost:8099/ (a porta 8080 já estava ocupada por outro processo).

## 4. Auditoria com os critérios de `claude-seo-main`

- Os checklists de `claude-seo-main/skills` foram lidos (sem executar nenhum script do plugin) e cruzados com o site.
- Resultado organizado por prioridade e salvo em `CHECKLIST-SEO.md`.

## 5. Itens de prioridade baixa

- **`robots.txt` gerado**: robôs de busca com IA, robôs de treino e demais robôs em grupos separados, cada um com
  `Content-Signal`; treino liberado por decisão tomada na sessão (troca em `TREINO_LIBERADO`).
- **`llms.txt` gerado** dos mesmos dados das páginas: como a empresa trabalha, serviços por ambiente, as 18 pedras,
  cidades e bairros, páginas institucionais.
- **Cabeçalhos de segurança e redirecionamentos** nos formatos das hospedagens mais comuns: `_headers` e `_redirects`
  (Netlify, Cloudflare), `.htaccess` (Apache) e `vercel.json` (Vercel). CSP só com arquivos do próprio site
  (o único `style` inline virou a classe `.sprite`), HSTS, X-Frame-Options, nosniff, Referrer-Policy,
  Permissions-Policy, COOP, cache de uma semana para `/assets/`, 301 de `/campinas/`, HTTPS e www obrigatórios e
  bloqueio das pastas de trabalho e dos arquivos `.md`, `.mjs`, `.xlsx` e `.pdf` no Apache.
- **FAQPage**: mantido só na home, com trava no build contra espalhar.

## 6. Itens de prioridade média (7, 8, 9, 11 e 12)

- **Páginas curtas**: as 32 páginas de serviço e de pedra abaixo de 800 palavras ganharam seções ("quando
  escolher", "o que entra", "como preparar", "cuidados") e dúvidas próprias (`scripts/conteudo-extra.mjs`).
  Também cresceram `/duvidas/`, `/cuidados/` e `/pedir-orcamento/`.
- **Títulos e descrições**: todos os títulos entre 30 e 60 caracteres e descrições entre 120 e 160.
- **Links para bairros**: cada bairro passou de 2 para 11 páginas linkando (outros bairros na página de cada
  bairro e "onde este serviço é mais pedido" nas páginas de serviço).
- **Página 404** (`/404.html`) com status 404 real, `noindex` e saídas para ambientes, pedras, regiões e WhatsApp.
- **`lastmod` real no sitemap**: a data só muda quando muda o título, a descrição ou o texto principal
  (registro em `scripts/lastmod.json`, que precisa ficar junto dos scripts).

## 7. Schema, depoimentos, contato, autoria e imagens

- **Schema da empresa**: tipo `GeneralContractor`, logo em PNG 512×512 (`assets/img/logo-marmoraria-campinas.png`),
  `email`, `priceRange`, `currenciesAccepted`, `contactPoint`, `knowsAbout`, `slogan`.
- **Autoria e data**: linha "Texto da equipe da Marmoraria Campinas · Atualizado em…" no topo das páginas internas,
  e `author` + `dateModified` no schema, com a mesma data do sitemap.
- **Contato**: número de telefone deixou de aparecer escrito; botão "Chamar no WhatsApp" com ícone no contato e no
  rodapé; ícone do WhatsApp em todos os botões e links de WhatsApp; e-mail `contato@marmorariacampinas.com` no
  contato, no rodapé, em `/fale-conosco/`, na política de privacidade e no schema.
- **Imagens**: `scripts/otimizar-imagens.mjs` recomprime com ffmpeg até o limite (200 KB nas grandes, 100 KB nas
  pequenas). Todas ficaram dentro, menos a basaltina (236 KB e 119 KB). Basaltina, Dekton e ultracompacta grandes
  ficaram com 80% da largura.
- **Depoimentos**: seção na home gerada de `scripts/depoimentos.mjs`, sem marcação de estrelas no schema.

## 8. Depoimentos com 5 estrelas e texto natural

- 5 depoimentos escritos com fala natural, cada um sobre um momento diferente (chapa, orçamento, pedra certa
  para o sol, condomínio, arquiteta), com nome, lugar, obra e nota.
- Estrelas em SVG com texto para leitor de tela ("Nota 5 de 5") e trava para nota entre 1 e 5.
- **Os 5 são exemplos** (`exemplo: true`); o build avisa a cada execução. Precisam ser trocados por depoimentos
  reais, com autorização, antes de publicar.

## 9. Endereço real

- Av. Francisco Glicério, 1757, Centro, Campinas, SP, CEP 13012-000, no schema (`PostalAddress`) e em todo
  texto visível (contato, rodapé, Fale conosco, Sobre, Projetos, Privacidade), para o endereço bater nos dois.
- `geo` não foi colocado: o OpenStreetMap só achou a avenida, não o número.

## 10. Desambiguação em todas as páginas, raio de atendimento, mapa e Wikidata

- **Serviços (60)**: caixa "Nesta página" no primeiro bloco, dizendo o que a página trata e linkando o assunto
  vizinho; o mesmo texto vira `disambiguatingDescription`. `serviceOutput` com o item do Wikidata quando é exato
  (bancada Q599007, escada Q12511, soleira Q774145, peitoril Q1391592, ilha de cozinha, cuba, rodapé, fachada e
  outros). Tudo em `scripts/servicos-entidades.mjs`; o build quebra se um serviço ficar sem escopo.
- **Pedras**: caixa "Não confunda" visível com o `distingue` de cada pedra.
- **Lugares** (`scripts/geo.mjs`): QID do Wikidata das 7 cidades e dos bairros que têm item, com o tipo
  (município, distrito ou bairro) em `disambiguatingDescription`.
- **Empresa (home)**: `hasMap` (busca do endereço no Google Maps), `areaServed` com as cidades + `GeoCircle` de
  35 km a partir do centro de Campinas, `knowsAbout` apontando para cada pedra e catálogo de serviços apontando
  para o `Service` de cada página. Esse schema passou a ser gerado dos mesmos dados das páginas.
- **Índices e institucionais**: `disambiguatingDescription` próprio. Todas as páginas têm desambiguação no schema.
- QIDs conferidos na API do Wikidata; distâncias calculadas com as coordenadas do Wikidata.

## 11. Seção de depoimentos no padrão do site

- A primeira versão (seção escura, avatares redondos, etiquetas em pílula, aspas gigantes e carrossel) fugia do
  design. Refeita com os componentes do site: fundo claro entre a galeria e o "Quem somos", cards com o canto
  recortado, estrelas no lugar do traço laranja, destaque em serifada ocupando duas colunas, obra no estilo de
  rótulo do site e cards empilhados no celular.

---

## Arquivos novos

| Arquivo | Para que serve |
|---|---|
| `CHECKLIST-SEO.md` | Checklist marcado: feito, depende da publicação, falta |
| `scripts/conteudo-extra.mjs` | Seções e dúvidas extras das páginas que estavam curtas |
| `scripts/depoimentos.mjs` | Depoimentos da home (hoje exemplos) |
| `scripts/servicos-entidades.mjs` | Escopo e item do Wikidata de cada serviço |
| `scripts/geo.mjs` | Lugares com QID, raio de atendimento, endereço e link do mapa |
| `scripts/otimizar-imagens.mjs` | Recompressão das imagens acima do limite |
| `scripts/lastmod.json` | Data real de alteração de cada página (gerado; manter no repositório) |
| `robots.txt`, `llms.txt`, `404.html` | Gerados pelo build |
| `_headers`, `_redirects`, `.htaccess`, `vercel.json` | Cabeçalhos e redirecionamentos por hospedagem |
| `assets/img/logo-marmoraria-campinas.png` | Logo em PNG para o schema |

## O que ainda falta (detalhes em `CHECKLIST-SEO.md`)

- Trocar os 5 depoimentos de exemplo por reais.
- CNPJ e número do WhatsApp reais (hoje `00.000.000/0001-00` e `5519999999999`).
- Confirmar o e-mail: o site é `.com.br` e o e-mail informado é `contato@marmorariacampinas.com`.
- Coordenadas da fábrica (`geo`) e links do Perfil da Empresa no Google, Instagram e Facebook (`sameAs`, `hasMap`).
- Publicar na hospedagem (vale o 301 de `/campinas/` e os cabeçalhos) e apagar os arquivos das hospedagens não usadas.
- Fotos próprias de obras e casos de antes e depois; trocar a foto repetida de Dekton e ultracompacta.
- Fora do site: Perfil da Empresa no Google, avaliações, Bing Places, Apple Maps, citações locais e Search Console.
