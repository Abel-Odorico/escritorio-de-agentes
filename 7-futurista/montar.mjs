// Junta dados.json + pasta personas/ em escritorio-futurista.html. Precisa só do Node 18 ou mais novo: node montar.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const AQUI = path.dirname(fileURLToPath(import.meta.url)), em = (...p) => path.join(AQUI, ...p), json = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")); } catch (e) { console.error(`Não consegui ler ${path.relative(AQUI, f)}: ${e.message}`); process.exit(1); } };
const TIPO = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" }, chave = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const cfg = json(em("personas", "personas.json")), dados = json(em("dados.json")), rostos = {}, recortar = [], nomes = { ...cfg.nomes }; let alocacao = { ...cfg.alocacao }, mostrarSemAgente = cfg.mostrarSemAgente !== false;
for (const pasta of ["prontas", "novas"]) for (const f of fs.existsSync(em("personas", pasta)) ? fs.readdirSync(em("personas", pasta)).sort() : []) {
  const e = path.extname(f).toLowerCase(), n = path.basename(f, path.extname(f)).normalize("NFC"), k = chave(n); if (f.startsWith(".") || e === ".txt") continue;
  if (!TIPO[e] || !k) { console.warn(`Pulei ${pasta}/${f}: use JPG, PNG ou WEBP.`); continue; } const b = fs.readFileSync(em("personas", pasta, f)); if (b.length > 8e6) { console.warn(`Pulei ${pasta}/${f}: passa de 8 MB.`); continue; }
  rostos[k] = `data:${TIPO[e]};base64,${b.toString("base64")}`; if (pasta === "novas") { recortar.push(k); nomes[k] ||= n.replace(/[-_]+/g, " "); }
}
const minhas = em("personas", "minhas-personas.json"); // arquivo baixado na seção Personas da página
if (fs.existsSync(minhas)) { const m = json(minhas); for (const x of m.minhas || []) if (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(x.img)) { const k = "u-" + chave(String(x.id)); rostos[k] = x.img; nomes[k] = String(x.nome || "Sem nome"); } alocacao = { ...alocacao, ...m.alocacao }; mostrarSemAgente = m.mostrarSemAgente !== false; }
const lista = Array.isArray(dados) ? dados : dados.agentes || [], quem = new Set([dados.dono?.nome || dados.dono, ...lista.map((a) => a?.nome || a)].map((n) => chave(String(n ?? "")))), usados = {};
for (const [n, p] of Object.entries(alocacao)) { if (!quem.has(chave(n))) console.warn(`Aviso: não há agente chamado "${n}" em dados.json.`); if (p && !rostos[p]) console.warn(`Aviso: ${n} pede a persona "${p}", que não existe na pasta.`); if (p && usados[p]) console.warn(`Aviso: ${n} e ${usados[p]} pedem a mesma persona "${p}". O segundo recebe outro rosto livre.`); usados[p] = n; }
const seguro = (x) => JSON.stringify(x, null, 1).replace(/</g, "\\u003c"), sub = { DADOS: seguro(dados), PESSOAS: seguro(rostos), PERSONAS: seguro({ alocacao, mostrarSemAgente, nomes, recortar }) };
fs.writeFileSync(em("escritorio-futurista.html"), fs.readFileSync(em("fonte", "base.html"), "utf8").replace(/\/\*(DADOS|PESSOAS|PERSONAS)\*\//g, (_, k) => sub[k]));
console.log(`Pronto: escritorio-futurista.html, com ${Object.keys(rostos).length} personas${recortar.length ? ` (${recortar.length} novas)` : ""} e ${lista.length} pessoas no escritório.`);
