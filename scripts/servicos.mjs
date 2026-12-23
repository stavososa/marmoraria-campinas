// Lista de serviços com página própria. O conteúdo de cada página fica em scripts/servicos/.
import a from "./servicos/cozinha-banheiro-escadas.mjs";
import b from "./servicos/ambientes-troca-pisos.mjs";
import c from "./servicos/acabamentos.mjs";
import d from "./servicos/novos.mjs";
import sub from "./servicos/subpaginas.mjs";
import g3a from "./servicos/g3-bancadas.mjs";
import g3b from "./servicos/g3-acabamentos.mjs";
import g3c from "./servicos/g3-empresas.mjs";
import g3d from "./servicos/g3-manutencao.mjs";
import g3e from "./servicos/g3-parceiros.mjs";
import bordas from "./servicos/g3-bordas.mjs";
import extras from "./servicos/extras.mjs";
import { SERVICOS_EXTRA } from "./conteudo-extra.mjs";

// As subpáginas trazem quando/preparar no próprio objeto (opcionais), sem passar pelo extras.mjs.
const SUB = [...sub, ...g3a, ...g3b, ...g3c, ...g3d, ...g3e, ...bordas];
export const SERVICOS = [...a, ...b, ...c, ...d, ...SUB].map((s) => {
  const e = extras[s.slug] ?? (SUB.includes(s) ? { quando: s.quando, preparar: s.preparar, faq: [] } : null);
  if (!e) throw new Error(`Faltam os extras de ${s.slug} em scripts/servicos/extras.mjs`);
  const base = { ...s, quando: e.quando, preparar: e.preparar, faq: [...s.faq, ...e.faq] };
  const { faq = [], ...mais } = SERVICOS_EXTRA[s.slug] ?? {};
  for (const k of Object.keys(mais)) if (base[k]) throw new Error(`${s.slug} já tem ${k}; ajuste em conteudo-extra.mjs`);
  return { ...base, ...mais, faq: [...base.faq, ...faq] };
});

export const SITE = "https://www.marmorariacampinas.com.br";

// Cidades atendidas (mesma lista da home). Vão no areaServed do schema de cada serviço.
export const CIDADES = ["Campinas", "Valinhos", "Vinhedo", "Paulínia", "Sumaré", "Hortolândia", "Indaiatuba"];
for (const slug of Object.keys(SERVICOS_EXTRA)) if (!SERVICOS.some((s) => s.slug === slug)) throw new Error(`conteudo-extra.mjs: serviço inexistente ${slug}`);
