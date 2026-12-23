// Recomprime as imagens que passam do limite do checklist de SEO, sem mudar o tamanho em pixels
// (o HTML já declara width e height). Usa o ffmpeg com libwebp e desce a qualidade até caber.
// Limites: -lg (imagem principal) 200 KB, -sm (card e conteúdo) 100 KB.
//   node scripts/otimizar-imagens.mjs
import { readdirSync, statSync, renameSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const pasta = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "img");
const LIMITE = { lg: 200 * 1024, sm: 100 * 1024 };
// Texturas com muito grão (basaltina, ultracompacta) não cabem só baixando a qualidade: nelas entra
// um filtro leve de ruído antes, que alisa o grão fino sem mudar o desenho da pedra. Se a -lg ainda não
// couber, perde 20% dos pixels na mesma proporção: o HTML declara width e height, então o layout não pula.
const QUALIDADES = [82, 78, 74, 70, 66, 62, 58, 54, 50];
const LIMPA = "hqdn3d=2:2:0:0";
const TENTATIVAS = (tipo) => [
  ...QUALIDADES.map((q) => [q, null]),
  ...[70, 62, 54, 46, 38].map((q) => [q, LIMPA]),
  // só a -lg pode encolher: a -sm é a versão de 800 px do srcset e precisa continuar com essa largura
  ...(tipo === "lg" ? [66, 58, 50].map((q) => [q, `${LIMPA},scale=iw*0.8:-2:flags=lanczos`]) : []),
];

for (const nome of readdirSync(pasta)) {
  const tipo = nome.match(/-(lg|sm)\.webp$/)?.[1];
  if (!tipo) continue;
  const arq = join(pasta, nome);
  const antes = statSync(arq).size;
  if (antes <= LIMITE[tipo]) continue;
  const tmp = arq + ".tmp.webp";
  let depois = antes;
  for (const [q, filtro] of TENTATIVAS(tipo)) {
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", arq, ...(filtro ? ["-vf", filtro] : []), "-c:v", "libwebp", "-quality", String(q), "-compression_level", "6", "-preset", "photo", tmp]);
    depois = statSync(tmp).size;
    if (depois <= LIMITE[tipo]) break;
  }
  if (depois < antes) { renameSync(tmp, arq); } else unlinkSync(tmp);
  const ok = depois <= LIMITE[tipo] ? "ok" : "ACIMA DO LIMITE";
  console.log(`${nome}: ${Math.round(antes / 1024)} KB -> ${Math.round(Math.min(depois, antes) / 1024)} KB ${ok}`);
}
