# Marmoraria Campinas

Site estático. As páginas são geradas por `node scripts/gerar-paginas.mjs`, que copia
cabeçalho, formulário e rodapé do `index.html`. Edite os dados em `scripts/*.mjs`, nunca o HTML gerado.

## Canibalização
- "Marmoraria em Campinas" no título é só da home. Não existe mais página `/campinas/`: ela está em `RETIRADAS`
  (`gerar-paginas.mjs`), que grava um aviso com redirecionamento para `/`. Página removida entra ali.
- O build quebra se dois títulos ou dois H1 começam igual, ou se duas páginas dividem mais de 15% do texto próprio.
  Pedra com nome parecido ou da mesma família precisa de texto e foco diferentes, não só de outro título.
- Cada serviço tem escopo em `ESCOPO` (`servicos-entidades.mjs`), com link para o assunto vizinho; o build quebra se faltar. Lugares e QIDs ficam em `geo.mjs`.
- Cada pedra tem entrada em `ENTIDADES` (`materiais.mjs`): `distingue` diz o que ela não é, e `sameAs` só entra
  quando o item do Wikidata é exatamente aquela pedra.

## Páginas de cidade (`scripts/paginas.mjs`, lista `LUGARES`)

- Use a página principal como referência de tom e de estrutura. Ordem das seções: intro, sobre a cidade,
  trabalhos feitos (`galeria`), obras, tipos de pedra (`materiais`, com textura e link para /pedras/),
  cores de pedra, bairros atendidos, atendimento, preço, passo a passo, conservação, serviços e dúvidas.
- As seções extras de cada cidade ficam em `scripts/cidades-extra.mjs` (chave = slug) e entram por `local()`.
- O termo-chave "marmoraria em [cidade]" deve aparecer em **todas** as páginas de cidade, com
  **densidade entre 0,5% e 0,7%** no texto visível, e o percentual deve **variar de uma cidade para outra**
  (não deixe todas iguais). A seção de orçamento tem título e texto próprios por página
  (`contato: { h2, p }` em `cidades-extra.mjs`); não repita "Pedir orçamento". Além do H1, o termo deve estar em 3 a 5 H2/H3 por página (títulos de seção,
  de etapa ou de card) e espalhado do lead até o fim da página, não só nos parágrafos. Ele precisa aparecer de forma natural, no contexto e útil para o leitor, nunca empilhado.
- Cada página precisa ter **informação exclusiva da cidade** (festas, parques, rodovias, distritos,
  história, perfil dos imóveis) ligada à escolha da pedra ou à logística da obra.
- Varie n-gramas, sintaxe e semântica entre as cidades: nada de texto que funcione só trocando o nome do lugar.
- Linguagem simples. Sem travessão e sem número sem fonte.
- Para conferir a densidade, conte as ocorrências de "marmoraria em " sobre as palavras do HTML gerado,
  ignorando `<head>`, `<script>` e `<style>`.

### Cards nas páginas de cidade
- A seção "Tipos de pedra" mostra **todas** as pedras de `materiais.mjs`: primeiro as da cidade, com texto próprio, depois as demais com o `resumo`.
- Card que tem página do mesmo assunto deve ter link. O gerador liga sozinho pelo nome do serviço ou da pedra
  (`linkDoCard` em `gerar-paginas.mjs`); títulos diferentes do nome da página entram em `CARD_SERVICO`.
- Seções do mesmo formato não ficam seguidas (texto + texto, cards + cards, lista + lista). A ordem fica em `local()`
  (`paginas.mjs`) e `semVizinhosIguais` quebra o build se alguma página repetir formato em sequência.
