// Lugares atendidos no schema: cada cidade e bairro com o item do Wikidata, para o Google não confundir
// com outro lugar de mesmo nome (há um Campinas em Goiânia, um Taquaral em outras cidades). QIDs conferidos
// na API do Wikidata em 23/12/2026. Lugar sem item próprio (Swiss Park, Alphaville, Taquaral, e Nova Campinas,
// cujo título na Wikipédia é página de desambiguação) fica só com o nome, dentro de Campinas.

const wd = (id) => `https://www.wikidata.org/wiki/${id}`;

export const SP = { "@type": "State", name: "São Paulo", sameAs: wd("Q175") };
export const CAMPINAS = { "@type": "City", name: "Campinas", sameAs: wd("Q171617"), disambiguatingDescription: "Município do estado de São Paulo, sede da Região Metropolitana de Campinas", containedInPlace: SP };

// slug do lugar (o mesmo de LUGARES em paginas.mjs) -> QID
const QID = {
  campinas: "Q171617", valinhos: "Q983511", vinhedo: "Q983534", paulinia: "Q40706", sumare: "Q942135",
  hortolandia: "Q952617", indaiatuba: "Q616650",
  cambui: "Q18468873", "barao-geraldo": "Q4866112", sousas: "Q7565242",
};
// Tipo do lugar, para desambiguar no próprio nó (Barão Geraldo e Sousas são distritos, não bairros)
const DISTRITOS = new Set(["barao-geraldo", "sousas"]);

const semAcento = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, "-");

export const cidade = (nome) => {
  if (nome === "Campinas") return CAMPINAS;
  const id = QID[semAcento(nome)];
  return { "@type": "City", name: nome, ...(id && { sameAs: wd(id) }), disambiguatingDescription: "Município da Região Metropolitana de Campinas, SP", containedInPlace: SP };
};

export const bairro = (slug, nome) => ({
  "@type": "Place",
  name: `${nome}, Campinas`,
  ...(QID[slug] && { sameAs: wd(QID[slug]) }),
  disambiguatingDescription: `${DISTRITOS.has(slug) ? "Distrito" : "Bairro"} do município de Campinas, SP`,
  containedInPlace: CAMPINAS,
});

// Raio de atendimento a partir do centro de Campinas (coordenadas do Wikidata, Q171617). A cidade atendida
// mais distante, Indaiatuba, tem o centro a cerca de 26 km; 35 km cobre o território das sete cidades com folga.
export const AREA_ATENDIMENTO = {
  "@type": "GeoCircle",
  geoMidpoint: { "@type": "GeoCoordinates", latitude: -22.9009, longitude: -47.0573 },
  geoRadius: 35000,
};

// Endereço da fábrica e link de mapa. Quando o Perfil da Empresa no Google existir, troque MAPA pelo link
// "Compartilhar" do perfil (com o cid), que aponta para a empresa e não só para o endereço.
export const ENDERECO = {
  "@type": "PostalAddress",
  streetAddress: "Av. Francisco Glicério, 1757 - Centro",
  addressLocality: "Campinas",
  addressRegion: "SP",
  postalCode: "13012-000",
  addressCountry: "BR",
};
export const MAPA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Marmoraria Campinas, Av. Francisco Glicério, 1757, Centro, Campinas, SP, 13012-000")}`;
