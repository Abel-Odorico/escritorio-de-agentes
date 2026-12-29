/* ================================================================== */
/* ESCRITÓRIO ON-LINE. Tudo nasce do bloco "dados", o mesmo do modelo. */
/* ================================================================== */
{
const T = THREE, $ = (id) => document.getElementById(id);
/* Tudo o que sai dos dados é refeito por calcular(), para o modo ao vivo poder trocar os dados com a página aberta */
let D = DADOS, E, AG = [], BASE, ZERO, vezes = [], PONTOS = [], PTS = [], VISTOS = [], PASSOS = [], NOVOS = new Set(), TODOS = [], DONO, PROPRIAS = new Set(), maior = 1, feitas = 0, devidas = 0, LIGA = [], C, SOMA = 1, ORD = [], diasAte, resta, ritmo7, ritmoAntes, PROJ;
/* Estado do modo ao vivo: de onde vêm os dados, quando a fonte respondeu e se é simulação */
let simula = false, palco = false, batida = 0, vistaRede = "mapa", fonteV = "", checouV = 0; const fresco = () => simula || (["url", "rotina"].includes(fonteV) && Date.now() - BASE <= (DADOS.aoVivo?.validadeMinutos || 75) * MIN), rotulo = () => (simula ? "Simulação, nada disto aconteceu" : `Dados de ${dia(BASE)}, ${hora(BASE)}`);
const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches, igual = (a, b) => liso(a) === liso(b), achar = (n) => AG.find((a) => igual(a.nome, n));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"), din = (n) => (E.moeda === "USD" ? "US$ " : "R$ ") + n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ehDono = (n) => /^(comando|voce|owner|user)$/.test(liso(n)) || igual(n, E.dono), destino = (n) => (ehDono(n) ? "dono" : achar(n) ? achar(n).id : "memoria"), nomeDe = (id) => (id === "dono" ? "você" : id === "memoria" ? "a Memória" : AG.find((a) => a.id === id).nome);
const ICO = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = { toca: "M7 4l13 8-13 8z", pausa: "M8 5v14M16 5v14", ant: "M14 6l-6 6 6 6", prox: "M10 6l6 6-6 6", x: "M6 6l12 12M18 6L6 18", mais: "M12 5v14M5 12h14", menos: "M5 12h14", tudo: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", gente: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.500a3.500 3.500 0 010 6.300M18 14.500c2 .8 3.200 2.700 3.500 5.500", segue: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v4M12 18v4M2 12h4M18 12h4", sol: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2", lua: "M20 14A8 8 0 0110 4a8 8 0 1010 10z", dia: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3.500 2", rede: "M6 8a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM18 10a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM9 21a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM8.300 6l7.300 1.200M16.500 9.500L10.500 16.500M6.500 8l2 8", mesa: "M3 12h18M5 12v7M19 12v7M8 8a2 2 0 100-4 2 2 0 000 4zM16 8a2 2 0 100-4 2 2 0 000 4z" };

/** O dia em ordem, com o que foi registrado e o que faltou. */
const passosDoDia = () => {
  const r = E.eventos.filter((x) => x.quando !== null && x.quando >= ZERO && x.quando <= BASE).map((x) => ({ quando: x.quando, de: achar(x.agente)?.id, quem: x.agente, para: destino(x.para), texto: x.texto, viaja: true, falta: false }));
  for (const v of vezes) {
    if (v.estado === "feita" && !r.some((p) => igual(p.quem, v.rotina.agente) && Math.abs(p.quando - v.prova) < 6 * MIN)) r.push({ quando: v.prova, de: achar(v.rotina.agente)?.id, quem: v.rotina.agente, para: "", texto: v.rotina.nome, viaja: false, falta: false });
    if (v.estado === "sem registro") r.push({ quando: v.quando, de: achar(v.rotina.agente)?.id, quem: v.rotina.agente, para: "", texto: v.rotina.nome + " não deixou registro", viaja: false, falta: true });
  }
  return r.filter((p) => p.de).sort((a, b) => a.quando - b.quando);
};
/** O que cada um diria, só com o que está nos dados. */
function fala(a) {
  const ev = E.eventos.find((x) => igual(x.agente, a.nome)), pt = PTS.find((p) => igual(p.agente, a.nome)), px = proximas(E, Date.now(), 7 * DIA).find((v) => igual(v.rotina.agente, a.nome)), f = [];
  if (pt) f.push(pt.tipo === "custo" ? `Passei do limite de custo: ${din(a.custo)} de ${din(limiteDe(a.id))}.` : "Para conferir: " + pt.titulo + ".");
  else if (ev && ev.quando) f.push((ev.quando >= ZERO ? "Às " + hora(ev.quando) : "Em " + dia(ev.quando)) + ": " + ev.texto + ".");
  else if (a.ultima) f.push("Minha última atividade foi em " + dia(a.ultima) + ", às " + hora(a.ultima) + ".");
  if (px && !px.rotina.ate) f.push("Próxima: " + px.rotina.nome + ", " + nomeDoDia(px.quando, Date.now()).toLowerCase() + " às " + hora(px.quando) + ".");
  return f.join(" ") || "Trabalho quando me chamam. A data da minha última atividade não está registrada.";
}

Object.assign(I, { vivo: "M12 14a2 2 0 100-4 2 2 0 000 4zM8 8a5.700 5.700 0 000 8M16 8a5.700 5.700 0 010 8M5 5a9.900 9.900 0 000 14M19 5a9.900 9.900 0 010 14", inteira: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", som: "M4 10v4h4l5 4V6l-5 4zM17 9a4.500 4.500 0 010 6", mudo: "M4 10v4h4l5 4V6l-5 4zM17 10l4 4M21 10l-4 4", ajuste: "M4 7h9M17 7h3M4 17h3M11 17h9M15 9a2 2 0 100-4 2 2 0 000 4zM9 19a2 2 0 100-4 2 2 0 000 4z", abre: "M12 4v11M7 9l5-5 5 5M4 20h16", lupa: "M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5", gasto: "M4 20V10M10 20V4M16 20v-7M22 20H2", raio: "M13 2L4 14h7l-1 8 9-12h-7z", copia: "M9 9h11v11H9zM5 15H4V4h11v1", envia: "M4 12l16-8-6 16-3-7z", passeio: "M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 12.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z", olho: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z", baixo: "M6 9l6 6 6-6", chama: "M4 21c.5-4 3.500-6 8-6s7.500 2 8 6M12 11a4 4 0 100-8 4 4 0 000 8z", tv: "M3 5h18v12H3zM8 21h8M12 17v4", persona: "M10 11a4 4 0 100-8 4 4 0 000 8zM3 20c.500-4 3-6 7-6 1 0 1.900.100 2.700.400M15 17h6l-2-2M21 20h-6l2 2", tabela: "M4 5h16v14H4zM4 10h16M10 10v9" });
const CANAIS = (DADOS.canais || []).filter((c) => c && c.nome), LOGOS = JSON.parse($("logos").textContent), MOD = JSON.parse($("modulos").textContent), IMG = JSON.parse($("texturas").textContent);

/* ---------- Personas: cada agente guarda o próprio nome e a função; a persona é o rosto que ele usa ---------- */
const PADRAO = JSON.parse($("personas").textContent), NOMES_P = PADRAO.nomes || {}, PRECISA = PADRAO.recortar || [], ALOCA = Object.fromEntries(Object.entries(PADRAO.alocacao || {}).map(([n, p]) => [liso(n), p]));
/** O que foi trocado na página: mapa de agente para persona, e se os personagens sem agente aparecem. */
let escolha = { mapa: {}, sozinhos: PADRAO.mostrarSemAgente !== false }, minhas = [];
const minha = (p) => minhas.find((m) => "u-" + m.id === p), nomeP = (p) => (p ? minha(p)?.nome || NOMES_P[p] || p.replace(/^u-/, "").replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase()) : "Iniciais"), pessoa = (id) => (id === "dono" ? DONO : TODOS.find((a) => a.id === id)), usaP = (p) => Object.keys(E.rostos).find((id) => E.rostos[id] === p);
/** Decide o rosto de todos, sem repetir: vale a troca feita na página, depois a alocação do arquivo, depois os dados. */
function distribuirRostos() {
  const r = {}, usados = new Set(), gente = [DONO, ...TODOS], poe = (id, p) => { if (r[id] !== undefined) return true; if (p === "") { r[id] = ""; return true; } if (!p || !Object.hasOwn(RETRATOS, p) || usados.has(p)) return false; r[id] = p; usados.add(p); return true; };
  gente.forEach((a) => Object.hasOwn(escolha.mapa, a.id) && poe(a.id, escolha.mapa[a.id])); const reais = gente.filter((a) => !a.novo); reais.forEach((a) => poe(a.id, ALOCA[liso(a.nome)] ?? (a.persona || undefined)));
  const livres = Object.keys(RETRATOS).filter((p) => !usados.has(p) && !PROPRIAS.has(p) && !minha(p)).sort((a, b) => a.startsWith("gerente") - b.startsWith("gerente")); reais.forEach((a) => { if (r[a.id] === undefined) poe(a.id, livres.shift() ?? ""); });
  /* personagem cujo rosto foi para um agente deixa o posto avulso */
  const fora = new Set(TODOS.filter((a) => a.novo && !poe(a.id, a.persona) && Object.hasOwn(RETRATOS, a.persona)).map((a) => a.id)); TODOS.forEach((a) => { if (r[a.id] === undefined && !fora.has(a.id)) r[a.id] = ""; if (a.novo && !escolha.sozinhos) delete r[a.id]; });
  E.personaDono = r.dono; E.rostos = r; AG.splice(0, AG.length, ...TODOS.filter((a) => r[a.id] !== undefined));
}
const ligacoes = () => { const m = {}; E.eventos.forEach((x) => { const a = achar(x.agente); if (!a) return; const p = destino(x.para), k = a.id + ">" + p; if (a.id !== p) (m[k] ||= { de: a.id, para: p, n: 0, tipo: "troca", foco: "" }).n++; }); E.revisoes.forEach((r) => { const a = achar(r.revisor); if (a) r.revisa.forEach((n) => { const b = achar(n); if (b) m[a.id + "r" + b.id] = { de: a.id, para: b.id, n: 1, tipo: "revisao", foco: r.foco }; }); }); return Object.values(m); };
/** Limites de custo e alertas que o dono já viu. Os valores iniciais são sugestão da página: ninguém definiu um orçamento. */
const AJ0 = { ciclo: 150, agente: 25, de: {}, vistos: {} }; let aj = { ...AJ0, ...(DADOS.limites || {}) };
const limiteDe = (id) => aj.de[id] ?? aj.agente, PESO = { falha: 0, rotina: 1, custo: 2, decisao: 3, espera: 4, conferir: 5 }, chaveP = (p) => [p.tipo, p.agente, p.tipo === "custo" ? p.lim : p.quando, p.tipo === "custo" ? "" : p.titulo].join("|");
/** Junta falhas, pendências e custos acima do limite. O que já foi visto sai da conta, mas continua na lista. */
function contarAlertas() {
  const c = []; ORD.forEach((a) => { const l = limiteDe(a.id); if (l > 0 && a.custo > l) c.push({ titulo: `${a.nome} passou do limite de custo`, detalhe: `${din(a.custo)} neste ciclo, com limite de ${din(l)}.`, agente: a.nome, lim: l, quando: null, certo: true, grave: false, link: a.link, tipo: "custo" }); });
  if (aj.ciclo > 0 && C.total > aj.ciclo) c.push({ titulo: "O escritório passou do limite do ciclo", detalhe: `${din(C.total)}, com limite de ${din(aj.ciclo)}.`, agente: "", lim: aj.ciclo, quando: null, certo: true, grave: false, link: "", tipo: "custo" });
  else if (aj.ciclo > 0 && PROJ > aj.ciclo) c.push({ titulo: "O ciclo deve passar do limite", detalhe: `Projeção de ${din(PROJ)}, com limite de ${din(aj.ciclo)}.`, agente: "", lim: "p" + aj.ciclo, quando: null, certo: false, grave: false, link: "", tipo: "custo" });
  const t = [...PONTOS, ...c].sort((a, b) => PESO[a.tipo] - PESO[b.tipo]); PTS = t.filter((p) => !aj.vistos[chaveP(p)]); VISTOS = t.filter((p) => aj.vistos[chaveP(p)]);
}
function calcular(d) {
  D = d; E = ler(d); AG = E.agentes; BASE = E.atualizado ?? Date.now(); ZERO = inicioDoDia(BASE); NOVOS = new Set((d.agentes || []).filter((a) => a && a.semRegistro).map((a) => a.id));
  AG.forEach((a) => { a.novo = NOVOS.has(a.id); a.extras = a.extras.filter((x) => !/^sem registro$/i.test(x[0])); });
  vezes = vezesDoDia(E, BASE).filter((v) => !achar(v.rotina.agente)?.apoio); PONTOS = pontos(E, vezes, BASE); PASSOS = passosDoDia(); feitas = vezes.filter((v) => v.estado === "feita").length; devidas = feitas + vezes.filter((v) => v.estado === "sem registro").length;
  TODOS = [...AG]; DONO = { id: "dono", nome: E.dono, cargo: E.papel, persona: E.personaDono }; PROPRIAS = new Set(TODOS.filter((a) => a.novo).map((a) => a.persona)); LIGA = ligacoes(); distribuirRostos();
  C = E.consumo; maior = Math.max(0.01, ...AG.map((a) => a.custo)); SOMA = AG.reduce((s, a) => s + a.custo, 0) || 1; ORD = AG.filter((a) => a.temCusto).sort((a, b) => b.custo - a.custo);
  diasAte = C.inicio ? (BASE - C.inicio) / DIA : null; resta = C.fim ? Math.max(0, (C.fim - BASE) / DIA) : null; ritmo7 = C.sete ? C.sete / 7 : null; ritmoAntes = C.sete && diasAte > 7.5 ? (C.total - C.sete) / (diasAte - 7) : null; PROJ = projecao(E, BASE); contarAlertas();
}
calcular(DADOS);

const equipeDe = (a) => (a.apoio ? "Bastidores" : a.equipe);

/* ---------- Palco ---------- */
let R;
try { R = new T.WebGLRenderer({ canvas: $("cena"), antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { $("carga").innerHTML = "<p>Este navegador não abriu a cena em 3D. Tente em outro navegador ou aparelho.</p>"; throw new Error("sem WebGL"); }
const cena = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.5, 260), mundo = new T.Group(); cena.add(mundo);
let sujo = 3; const mexe = () => (sujo = 3), cargas = [];
const K = 0.016, PASSO_Z = 4.7, ALT = 1.35, VAO = 2, LARG = 2.35, META = 11.4, curva = (x) => K * Math.min(x * x, META * META), vira = (x) => -Math.atan(2 * K * x);
/* Reflexos: um estúdio simples, com faixas de luz, vira o ambiente que o piso e os móveis refletem. */
const reflexo = (noite) => { const s = new T.Scene(), g = new T.BoxGeometry(1, 1, 1), p = (c, l, a, f, x, y, z) => { const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(f), side: T.DoubleSide })); m.scale.set(l, a, 0.2); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }; s.background = new T.Color(noite ? "#0a1626" : "#8fa3ae"); for (let i = -3; i <= 3; i++) p(noite ? "#ffd59a" : "#ffffff", 0.7, 9, noite ? 3 : 4, i * 3.4, 10, -6); p(noite ? "#3f6fa8" : "#e8f4fb", 26, 7, noite ? 0.8 : 2.4, 0, 3, -13); const pm = new T.PMREMGenerator(R), t = pm.fromScene(s, 0.03).texture; pm.dispose(); return t; };
const AMB = { claro: reflexo(false), escuro: reflexo(true) };
const carregador = new T.TextureLoader(), abre = (src) => { let t; cargas.push(new Promise((ok) => { t = carregador.load(src, () => { mexe(); ok(); }, undefined, ok); })); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const bin = (s, C) => new C(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer);
/** Cada parte do escritório: malha pronta + a luz já calculada, de dia e de noite. */
const PARTES = {}, feito = [];
for (const k in MOD) {
  const d = MOD[k], g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(Float32Array.from(bin(d.p, Int16Array), (v) => (v / 32767) * d.e), 3)); g.setAttribute("normal", new T.BufferAttribute(bin(d.n, Int8Array), 3, true)); g.setAttribute("uv", new T.BufferAttribute(bin(d.u, Uint16Array), 2, true)); g.setIndex(new T.BufferAttribute(bin(d.i, Uint16Array), 1));
  g.computeBoundingSphere();
  const sombra = k.startsWith("sombr"), tx = { claro: abre(IMG[k + "-dia"]), escuro: abre(IMG[k + "-noite"]) }, m = sombra ? new T.MeshBasicMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }) : new T.MeshStandardMaterial({ color: "#000", emissive: "#fff", roughness: { frente: 0.26, degrau: 0.36, topo: 0.4 }[k] ?? 0.42, side: T.DoubleSide });
  if (k === "frente") { m.transparent = true; m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 vL;\nvoid main() { vL = position;"); s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec3 vL;\nvoid main() {").replace("#include <dithering_fragment>", "#include <dithering_fragment>\n gl_FragColor.a *= (1.0 - smoothstep(10.6, 14.2, abs(vL.x))) * (1.0 - smoothstep(6.5, 11.0, vL.z));"); }; }
  PARTES[k] = { g, m, tx }; feito.push((t) => { if (sombra) m.map = tx[t]; else { m.emissiveMap = tx[t]; m.envMap = AMB[t]; m.envMapIntensity = t === "escuro" ? 0.9 : 0.75; } m.needsUpdate = true; });
}
const parte = (k, x = 0, y = 0, z = 0, r = 0) => { const o = new T.Mesh(PARTES[k].g, PARTES[k].m); o.position.set(x, y, z); o.rotation.y = r; return o; };
function telinha(l, a, pinta) { const c = document.createElement("canvas"); c.width = l; c.height = a; pinta(c.getContext("2d"), l, a); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
const malha = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); return o; }, brilhoso = (cor, op = 1) => new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false });

/* ---------- Planta: um degrau para cada par de equipes; quem comanda fica ao lado do gerente. Refeita a cada troca de persona ---------- */
const mexeu = (t) => PASSOS.filter((p) => t.some((a) => a.id === p.de)).length;
const EQUIPES = [], letreiros = [], LUGAR = {}, clicaveis = [], etiquetas = {}, predio = new T.Group(), MZ = 9.6; let TOPO = 0; mundo.add(predio);
const zDo = (t) => -t * PASSO_Z, yDo = (t) => (t + 1) * ALT;
/* Vista da cidade, bem atrás do vidro */
const vista = { claro: abre(IMG["cidade-dia"]), escuro: abre(IMG["cidade-noite"]) }, janela = malha(new T.PlaneGeometry(84, 30.6), new T.MeshBasicMaterial({ transparent: true, alphaMap: telinha(256, 128, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 128); g.globalCompositeOperation = "multiply"; let d = g.createLinearGradient(0, 0, 256, 0); [[0, "#000"], [0.2, "#fff"], [0.8, "#fff"], [1, "#000"]].forEach((k) => d.addColorStop(...k)); g.fillStyle = d; g.fillRect(0, 0, 256, 128); d = g.createLinearGradient(0, 0, 0, 128); [[0, "#000"], [0.2, "#fff"], [0.72, "#fff"], [0.98, "#000"]].forEach((k) => d.addColorStop(...k)); g.fillStyle = d; g.fillRect(0, 0, 256, 128); }) }), 0, 0, 0); janela.renderOrder = -5; mundo.add(janela);
/* Halo das faixas de luz */
const haloT = telinha(4, 64, (g) => { const d = g.createLinearGradient(0, 0, 0, 64); d.addColorStop(0, "rgba(255,190,100,.95)"); d.addColorStop(0.3, "rgba(255,180,90,.35)"); d.addColorStop(1, "rgba(255,170,80,0)"); g.fillStyle = d; g.fillRect(0, 0, 4, 64); }), haloM = new T.MeshBasicMaterial({ map: haloT, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
let haloG; { const v = [], u = [], ix = []; for (const [a, b] of [[-META, -1], [1, META]]) for (let i = 0; i <= 14; i++) { const x = a + ((b - a) * i) / 14, n = v.length / 3; v.push(x, -0.2, 2.02 + curva(x), x, -1.0, 2.02 + curva(x)); u.push(0, 1, 0, 0); if (i < 14) ix.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); } haloG = new T.BufferGeometry(); const g = haloG; g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); }

/* Pessoas: retrato recortado, sempre de frente para a câmera */
const TEX = {}, viradas = [], textura = (p) => TEX[p] || (TEX[p] = abre(RETRATOS[p]));
const iniciais = (n) => n.replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join(""); const LETRAS = {};
function busto(p, nome, tam) {
  const m = new T.MeshBasicMaterial({ map: p ? textura(p) : (LETRAS[nome] ||= telinha(256, 256, (g) => { g.fillStyle = "#0E6A7E"; g.beginPath(); g.arc(128, 138, 104, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "700 84px Manrope,Texto,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(iniciais(nome), 128, 144); })), transparent: true, alphaTest: 0.3 });
  const o = new T.Mesh(new T.PlaneGeometry(tam, tam), m); viradas.push(o); return o;
}
const TEM_CADEIRA = /^(?!u-|gerente|olivia|raul|yumi|iris|nora|celia|caio|lia|bento|clara|helena|dante|teo|vera|nina|lua|bia|estela|mel|malu)/, medG = new T.BoxGeometry(1, 0.05, 0.035); medG.translate(0.5, 0, 0); const colG = new T.CylinderGeometry(0.15, 0.15, 1, 20, 1, true); colG.translate(0, 0.5, 0); const colT = telinha(4, 128, (g) => { const d = g.createLinearGradient(0, 0, 0, 128); d.addColorStop(0, "#fff"); d.addColorStop(0.06, "#ffd27d"); d.addColorStop(1, "rgba(201,130,60,.28)"); g.fillStyle = d; g.fillRect(0, 0, 4, 128); });
const aroG = new T.PlaneGeometry(1, 1); aroG.rotateX(-Math.PI / 2); const aroT = telinha(256, 256, (g) => { g.filter = "blur(7px)"; g.strokeStyle = "#fff"; g.lineWidth = 15; g.beginPath(); g.roundRect(26, 26, 204, 204, 44); g.stroke(); g.filter = "none"; g.lineWidth = 6; g.stroke(); }), seloG = new T.PlaneGeometry(0.5, 0.5);
const seloT = Object.fromEntries([["falha", "#E5533D", "#fff", "!"], ["custo", "#F2B93B", "#0B1F3B", "$"], ["outro", "#F4F1EA", "#0B1F3B", "?"]].map(([k, c, f, t]) => [k, telinha(128, 128, (g) => { g.fillStyle = c; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = "#0B1F3B"; g.stroke(); g.fillStyle = f; g.font = "800 82px Manrope,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, 64, 69); })]));
/** Luz no chão e selo sobre a cabeça: coral para falha, dourado para custo, azul para quem está trabalhando agora. */
function pintarAlertas() {
  for (const a of AG) { const l = LUGAR[a.id]; if (!l?.aro) continue; const ps = PTS.filter((p) => igual(p.agente, a.nome)), t = ps.some((p) => p.tipo === "falha" || p.tipo === "rotina") ? "falha" : ps.some((p) => p.tipo === "custo") ? "custo" : "", anda = !t && a.estado === "trabalhando" && fresco(); l.sinal = t || (anda ? "anda" : ""); l.aro.visible = !!l.sinal; l.aro.material.color.set({ falha: "#FF6A4D", custo: "#FFC23D", anda: "#5BE3F2" }[l.sinal] || "#fff"); l.aro.material.opacity = 0.9; l.selo.visible = !!t; if (t) { l.selo.material.map = seloT[t]; l.selo.material.needsUpdate = true; } }
  mexe();
}
function posto(id, nome, persona, x, t, grande, fora, custo = 0) {
  const y = yDo(t), z0 = zDo(t), z = z0 + curva(x), g = new T.Group(), l = grande ? 4.3 : 2.1, tam = grande ? 2.95 : 2.1, corpo = 0.97; g.position.set(x, y, z); g.rotation.y = vira(x); g.userData.id = id;
  g.add(parte(grande ? "sombrona" : "sombra", 0, 0.012, 0), parte(grande ? "mesona" : "mesa")); if (!persona || TEM_CADEIRA.test(persona)) g.add(parte("cadeira", -0.04));
  const b = busto(persona, nome, tam); b.position.set(grande ? 0 : -0.06, corpo + tam / 2 - 0.03, -0.3); b.visible = !fora; b.userData.id = id; g.add(b);
  const med = malha(medG, new T.MeshBasicMaterial({ color: "#FFC868" }), -l / 2 + 0.1, 0.85, 0.645), col = malha(colG, new T.MeshBasicMaterial({ map: colT, transparent: true, depthWrite: false, side: T.DoubleSide }), 0.9, corpo + 0.03, 0.32); med.scale.x = Math.max(0.001, (l - 0.2) * (custo / maior)); med.visible = custo > 0; col.visible = false; col.scale.y = 0.001; g.add(med, col);
  const luz = new T.MeshBasicMaterial({ color: "#2b3b48" }), ponto = malha(new T.SphereGeometry(0.045, 12, 12), luz, l / 2 - 0.12, corpo + 0.08, 0.62); g.add(ponto);
  const aro = malha(aroG, new T.MeshBasicMaterial({ map: aroT, color: "#5BE3F2", transparent: true, depthWrite: false, blending: T.NormalBlending }), 0, 0.045, 0.1); aro.scale.set(l * 1.36, 1, grande ? 3.3 : 2.9); aro.visible = false; aro.renderOrder = 2; const selo = new T.Mesh(seloG, new T.MeshBasicMaterial({ transparent: true, depthTest: false })); selo.position.set(tam * 0.3, corpo + tam * 0.9, 0.05); selo.visible = false; selo.renderOrder = 12; viradas.push(selo); g.add(aro, selo);
  const papeis = new T.Group(); papeis.position.set(grande ? 1.2 : 0.42, corpo + 0.06, 0.44); g.add(papeis);
  predio.add(g); clicaveis.push(g); g.updateMatrixWorld(); const no = (a, c, d) => g.localToWorld(new T.Vector3(a, c, d));
  LUGAR[id] = { id, nome, x, y, z: z0, t, g, b, luz, aro, selo, papeis, med, col, custo, corpo, tam, cabeca: no(0, corpo + tam, 0), frente: new T.Vector3(x, y, z0 + 1.25), placa: grande ? no(0, corpo + tam + 0.12, 0) : no(0, corpo * 0.42, 0.78), alvoCol: 0 };
}

/* Memória: os servidores acendem a cada registro */
const LEDS = [], mem = new T.Group(); mem.userData.id = "memoria";
for (let k = 0; k < 3; k++) for (let j = 0; j < 8; j++) { const m = new T.MeshBasicMaterial({ color: "#16313d" }); mem.add(malha(new T.PlaneGeometry(0.86, 0.045), m, (k - 1) * 1.24, 0.4 + (7 - j) * 0.32, -2.69)); LEDS[j * 3 + k] = m; }
mem.add(malha(new T.PlaneGeometry(3.7, 2.7), new T.MeshBasicMaterial({ transparent: true, opacity: 0 }), 0, 1.5, -2.6));
/* Mural de medições */
const mural = new T.Group(); mural.userData.id = "mural";
const muralT = () => telinha(1008, 588, (g, l, a) => { const f = g.createLinearGradient(0, 0, l, a); f.addColorStop(0, "#071A2B"); f.addColorStop(1, "#0C3E4C"); g.fillStyle = f; g.fillRect(0, 0, l, a); g.fillStyle = "#FFD27D"; g.font = "700 250px Manrope,Texto,sans-serif"; g.fillText(devidas ? feitas + " de " + devidas : String(AG.length), 150, 300, 800); g.fillStyle = "#DCE8EC"; g.font = "600 80px Texto,sans-serif"; g.fillText(devidas ? "rotinas com registro" : "agentes", 154, 450, 800); }), muralM = malha(new T.PlaneGeometry(3.36, 1.96), new T.MeshBasicMaterial({ map: muralT() }), 0, 2.1, -3.685); mural.add(muralM);
/* Canais: painéis na entrada */
const PAINEIS = CANAIS.slice(0, 4).map((c, i) => { const x = [-6.3, -4.6, 4.6, 6.3][i], z = 5.2 - 0.67 + curva(x) * 0.6, g = new T.Group(), id = "canal:" + i; g.userData.id = id; g.position.set(x, 0, z); g.add(malha(new T.PlaneGeometry(1.2, 1.2), new T.MeshBasicMaterial({ map: LOGOS[c.logo] ? abre(LOGOS[c.logo]) : telinha(256, 256, (k) => { k.fillStyle = "#0E6A7E"; k.fillRect(0, 0, 256, 256); k.fillStyle = "#fff"; k.font = "700 90px Manrope"; k.textAlign = "center"; k.fillText(iniciais(c.nome), 128, 160); }) }), 0, 1.72, 0.01), malha(new T.PlaneGeometry(1.2, 0.72), new T.MeshBasicMaterial({ map: telinha(480, 288, (k) => { k.fillStyle = "#0A1C2C"; k.fillRect(0, 0, 480, 288); k.fillStyle = "#fff"; k.font = "700 74px Manrope,Texto,sans-serif"; const p = c.nome.split(" "), l = [""]; p.forEach((w) => { if (l[l.length - 1] && k.measureText(l[l.length - 1] + " " + w).width > 440) l.push(w); else l[l.length - 1] = (l[l.length - 1] + " " + w).trim(); }); l.slice(0, 3).forEach((t, j) => k.fillText(t, 22, 88 + j * 82, 440)); }) }), 0, 0.72, 0.01)); return { id, nome: c.nome, x, y: 0, z, g, canal: c, cabeca: new T.Vector3(x, 2.6, z) }; });
/* Tela sobre a mesa: o resumo do escritório. Tocar abre a versão grande */
const holo = new T.Group(); holo.userData.id = "tv"; holo.position.set(0, 2.14, MZ); const TELA_L = 3.5, TELA_A = 1.96, moldura = new T.MeshBasicMaterial({ color: "#C9A961" }), feixe = malha(new T.CylinderGeometry(0.5, 0.4, 0.24, 40, 1, true), new T.MeshBasicMaterial({ color: "#58D6E8", transparent: true, opacity: 0.4, depthWrite: false, side: T.DoubleSide }), 0, -1.06, 0), telao = new T.Group(), placar = malha(new T.PlaneGeometry(TELA_L, TELA_A), new T.MeshBasicMaterial(), 0, 0, 0.03);
telao.add(malha(new T.BoxGeometry(TELA_L + 0.09, TELA_A + 0.09, 0.04), moldura), placar);
let placarT = "", dizTela = ["", ""], curta = false; function escrever(a, b) {
  dizTela = [a, b]; if (placarT === a + b + curta) return; placarT = a + b + curta; placar.material.map?.dispose(); placar.material.map = telinha(1400, 784, (g, l, h) => {
    const f = g.createLinearGradient(0, 0, l, h); f.addColorStop(0, "#071829"); f.addColorStop(1, "#0B3341"); g.fillStyle = f; g.fillRect(0, 0, l, h); const t = (x, tx, y, cor, fonte, max) => { g.fillStyle = cor; g.font = fonte; g.fillText(tx, x, y, max); };
    if (curta) { t(64, b, 170, "#CFE3E9", "600 112px Texto,sans-serif", 1270); t(64, a, 450, "#fff", "700 262px Manrope,Texto,sans-serif", 1270); t(64, PTS.length ? PTS.length + " para conferir" : feitas + " de " + devidas + " rotinas", 670, PTS.length ? "#FFB49F" : "#8FE3C0", "600 124px Texto,sans-serif", 1270); return; }
    t(64, b, 118, "#CFE3E9", "600 66px Texto,sans-serif", 900); t(64, a, 318, "#fff", "700 206px Manrope,Texto,sans-serif", 1270); g.strokeStyle = "#E3C684"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); for (const [x, y, dx, dy] of [[1330, 64, -44, 44], [1238, 156, 44, -44]]) { g.moveTo(x + dx * 0.2, y); g.lineTo(x, y); g.lineTo(x, y + dy * 0.8); g.moveTo(x, y); g.lineTo(x + dx, y + dy); } g.moveTo(1290, 64); g.lineTo(1330, 64); g.moveTo(1238, 156); g.lineTo(1278, 156); g.stroke();
    g.fillStyle = "rgba(255,255,255,.2)"; g.fillRect(64, 400, l - 128, 3);
    [[PTS.length ? String(PTS.length) : "0", PTS.length === 1 ? "para conferir" : "para conferir", PTS.length ? "#FFB49F" : "#8FE3C0"], [`${feitas}/${devidas}`, "rotinas em dia", "#fff"], [PROJ ? din(PROJ).replace(/,\d\d$/, "") : String(AG.filter((x) => !x.novo).length), PROJ ? "projeção" : "agentes", "#FFD88C"]].forEach(([n, d, cor], k) => { const x = [64, 470, 910][k]; t(x, n, 570, cor, "700 128px Manrope,Texto,sans-serif", [360, 400, 430][k]); t(x, d, 668, "#CFE3E9", "500 56px Texto,sans-serif", [360, 400, 430][k]); });
  }); placar.material.needsUpdate = true; mexe(); }
holo.add(feixe, telao, malha(new T.CylinderGeometry(3.3, 3.3, 0.5, 24), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), 0, -1.3, 0)); mundo.add(holo); viradas.push(telao);
function montar() {
  const mexeu = (t) => PASSOS.filter((p) => t.some((a) => a.id === p.de)).length, time = AG.filter((a) => !a.apoio), apoio = AG.filter((a) => a.apoio), BLOCOS = [];
  predio.clear(); viradas.splice(0, viradas.length, telao); clicaveis.length = letreiros.length = EQUIPES.length = 0; $("nomes").innerHTML = ""; for (const o of [LUGAR, etiquetas]) for (const k in o) delete o[k];
  EQUIPES.push(...[...new Set(time.map((a) => a.equipe))].map((nome) => ({ nome, time: time.filter((a) => a.equipe === nome) }))); if (apoio.length) EQUIPES.push({ nome: "Bastidores", time: apoio });
  EQUIPES.sort((a, b) => a.time.every((x) => x.novo) - b.time.every((x) => x.novo) || (a.nome === "Bastidores") - (b.nome === "Bastidores") || mexeu(b.time) - mexeu(a.time) || b.time.length - a.time.length);
  const solos = EQUIPES.filter((q) => q.time.length === 1).slice(0, 2), com = [], sem = [];
  /* quem tem registro na frente, os personagens sem agente depois */
  EQUIPES.filter((q) => !solos.includes(q)).forEach((q) => { for (let i = 0; i < q.time.length; i += 4) (q.time.every((x) => x.novo) ? sem : com).push({ nome: q.nome, time: q.time.slice(i, i + 4) }); }); { const fila = [...com, ...sem], sobra = []; while (fila.length) { const a = fila.shift(), j = fila.findIndex((b) => b.time.length === a.time.length); if (j < 0) sobra.push(a); else BLOCOS.push(a, ...fila.splice(j, 1)); } for (let i = BLOCOS.length - 2, p = []; i >= 0; i -= 2) { p = BLOCOS.splice(i, 2); let k = 0; while (k < BLOCOS.length && BLOCOS[k].time.length > p[0].time.length) k += 2; BLOCOS.splice(k, 0, ...p); } BLOCOS.push(...sobra.sort((a, b) => b.time.length - a.time.length)); }
  TOPO = Math.ceil(BLOCOS.length / 2); const y = yDo(TOPO), z = zDo(TOPO);
  { const f = parte("frente", 0, 0, 5.2); f.renderOrder = -4; predio.add(f); } for (let t = 0; t < TOPO; t++) predio.add(parte("degrau", 0, yDo(t), zDo(t))); predio.add(parte("topo", 0, y, z)); for (let t = 0; t <= TOPO; t++) predio.add(malha(haloG, haloM, 0, yDo(t), zDo(t)));
  janela.position.set(0, y + 4.6, z - 22); mem.position.set(6.9, y, z); mural.position.set(-7, y, z); predio.add(mem, mural, ...PAINEIS.map((p) => p.g)); clicaveis.push(holo, mem, mural, ...PAINEIS.map((p) => p.g));
  const senta = (time, lado, t) => time.forEach((a, k) => posto(a.id, a.nome, E.rostos[a.id], lado * (VAO / 2 + 0.15 + (2 + k - (time.length - 1) / 2) * LARG), t, false, a.estado === "fora", a.custo));
  BLOCOS.forEach((q, i) => {
    const t = Math.floor(i / 2), lado = i % 2 ? 1 : -1, n = q.time.length; if (i === BLOCOS.length - 1 && lado < 0 && n > 1) { const m = Math.ceil(n / 2); senta(q.time.slice(0, m), -1, t); senta(q.time.slice(m), 1, t); } else senta(q.time, lado, t);
    const e = document.createElement("span"); e.textContent = q.nome; $("nomes").append(e); letreiros.push({ e, lado, v: new T.Vector3(lado * (META + 0.35), yDo(t) + 0.9, zDo(t) + 0.6 + curva(META)) });
  });
  posto("dono", E.dono, E.personaDono, 0, TOPO, true, false);
  solos.forEach((q, i) => { const a = q.time[0]; posto(a.id, a.nome, E.rostos[a.id], i ? 3.85 : -3.85, TOPO, false, a.estado === "fora", a.custo); });
  LUGAR.memoria = { id: "memoria", nome: "Memória", x: 6.9, y, z, t: TOPO, g: mem, cabeca: new T.Vector3(6.9, y + 3, z - 2.6), frente: new T.Vector3(6.9, y, z + 0.2), placa: new T.Vector3(6.9, y + 3.2, z - 2.7) };
  LUGAR.mural = { x: -7, y, z, g: mural, cabeca: new T.Vector3(-7, y + 3.2, z - 3) }; PAINEIS.forEach((p) => (LUGAR[p.id] = p));
  for (const id in LUGAR) { if (id === "mural" || LUGAR[id].canal) continue; const b = document.createElement("button"); b.className = id === "dono" ? "chefe" : ""; b.onclick = () => abrir(id); $("nomes").append(b); etiquetas[id] = b; }
  pintarAlertas();
}
montar();

/* ---------- Tema ---------- */
let tema = "claro";
function vestir(t, guarda) {
  tema = t; const n = t === "escuro"; document.documentElement.classList.toggle("noite", n); feito.forEach((f) => f(t)); janela.material.map = vista[t]; janela.material.needsUpdate = true; haloM.opacity = n ? 0.85 : 0.35; mexe();
  document.querySelectorAll("#temas button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === t)); if (guarda) try { localStorage.setItem("escritorio-tema", t); } catch {}
}
$("temas").innerHTML = [["claro", "Dia", I.sol], ["escuro", "Noite", I.lua]].map(([k, n, d]) => `<button data-t="${k}" aria-label="Escritório de ${n.toLowerCase()}">${ICO(d)}<span>${n}</span></button>`).join(""); $("temas").onclick = (e) => { const b = e.target.closest("button"); if (b) { vestir(b.dataset.t, true); if (modo === "rede") conexoes(aberto); } };

/* ---------- Câmera: arrastar passeia, pinça ou roda aproxima, botão direito ou dois dedos giram ---------- */
const olho = { x: 0, y: 4, z: 0, d: 40, a: 0, p: 0.36 }, meta = { ...olho }; let L = 1, A = 1, segue = !calmo, dockH = 200;
let ME = 0, MD = 0; /* o que as colunas e a ficha ocupam dos lados */
function margens() {
  const col = L >= 1280 && A >= 620 ? (L >= 1760 ? 2 : 1) : 0, w = Math.round(T.MathUtils.clamp(L * 0.19, 284, 460)), ficha = !$("ficha").hidden; $("lado1").hidden = !col; $("lado2").hidden = col < 2 || ficha; document.body.classList.toggle("duas", col > 1); document.body.classList.toggle("amplo", !!col);
  ME = col ? w + 14 : 0; MD = L < 820 ? 0 : ficha ? 384 : col > 1 ? w + 14 : 0; const st = document.documentElement.style; st.setProperty("--col", w + "px"); st.setProperty("--me", ME + "px"); st.setProperty("--md", MD + "px");
}
const estreito = () => L < 820, cimaH = () => 80;
/** Põe a câmera para que todos os pontos caibam na parte livre da tela. */
function enquadrar(pts, { p = 0.36, a = 0, folga = 1, min = 9, max = 90 } = {}) {
  margens(); const f = Math.tan((cam.fov * Math.PI) / 360), livre = Math.max(0.35, (A - Math.min(dockH, A * 0.55) - cimaH()) / A), fy = f * livre * folga, fx = f * cam.aspect * folga * ((L - ME - MD) / L), dir = new T.Vector3(Math.sin(a) * Math.cos(p), Math.sin(p), Math.cos(a) * Math.cos(p)), rx = new T.Vector3(Math.cos(a), 0, -Math.sin(a)), ry = new T.Vector3().crossVectors(dir, rx), c = new T.Vector3(); pts.forEach((q) => c.addScaledVector(q, 1 / pts.length)); let d = 20;
  for (let k = 0; k < 24; k++) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9; const w = new T.Vector3(); pts.forEach((q) => { w.copy(q).sub(c); const pr = Math.max(1, d - w.dot(dir)), x = w.dot(rx) / pr / fx, y = w.dot(ry) / pr / fy; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); c.addScaledVector(rx, ((x0 + x1) / 2) * d * fx * 0.8).addScaledVector(ry, ((y0 + y1) / 2) * d * fy * 0.8); d = T.MathUtils.clamp(d * (0.4 + 0.6 * Math.max((x1 - x0) / 2, (y1 - y0) / 2)), min, max); }
  Object.assign(meta, { x: c.x, y: c.y, z: c.z, d, a, p }); mexe();
}
const V = (x, y, z) => new T.Vector3(x, y, z);
function inteiro() { margens(); const w = L < 600 ? 9.6 : META + (ME ? 2.4 : 0.3); enquadrar([V(-w, 0, MZ + 2.4), V(w, 0, MZ + 2.4), V(-w, 0, 4), V(w, 0, 4), V(-w, yDo(TOPO) + (L < 600 ? 7 : 5), zDo(TOPO) - 3), V(w, yDo(TOPO) + (L < 600 ? 7 : 5), zDo(TOPO) - 3)].slice(L < 600 ? 0 : 2).concat(L < 600 ? [] : [V(0, 0.9, MZ)]), { p: L < 600 ? 0.4 : 0.25 }); }
function verPostos(ids, op = {}) { const pts = ids.map((i) => LUGAR[i]).filter(Boolean).flatMap((l) => [V(l.x - 1.5, l.y - 0.3, l.cabeca.z + 1), V(l.x + 1.5, l.y - 0.3, l.cabeca.z + 1), l.cabeca.clone().setY(l.cabeca.y + (op.alto ?? 0.7))]); if (pts.length) enquadrar(pts, { p: 0.24, a: T.MathUtils.clamp((LUGAR[ids[0]].x || 0) * -0.018, -0.2, 0.2), min: L < 600 ? 14 : 13, folga: 0.92, ...op }); }
function limites() { meta.d = T.MathUtils.clamp(meta.d, 7, 95); meta.x = T.MathUtils.clamp(meta.x, -META, META); meta.z = T.MathUtils.clamp(meta.z, zDo(TOPO) - 3, 12); meta.y = T.MathUtils.clamp(meta.y, 0.5, yDo(TOPO) + 4); meta.a = T.MathUtils.clamp(meta.a, -0.7, 0.7); meta.p = T.MathUtils.clamp(meta.p, 0.08, 1.05); mexe(); }
const tela = $("cena"), dedos = new Map(); let andou = 0, pin = 0;
tela.addEventListener("contextmenu", (e) => e.preventDefault());
tela.addEventListener("pointerdown", (e) => { tela.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); andou = dedos.size > 1 ? 99 : 0; pin = 0; tela.classList.add("pega"); });
tela.addEventListener("pointermove", (e) => {
  const d = dedos.get(e.pointerId); if (!d) { if (e.pointerType === "mouse") tela.classList.toggle("mao", !!alvo(e)); return; }
  const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; andou += Math.abs(dx) + Math.abs(dy); if (andou < 6) return; soltar();
  if (dedos.size === 2) { const [p, q] = [...dedos.values()], n = Math.hypot(p.x - q.x, p.y - q.y); if (pin) meta.d *= pin / n; pin = n; meta.a -= dx * 0.002; }
  else if (e.buttons === 2) { meta.a -= dx * 0.004; meta.p += dy * 0.004; }
  else { const k = (meta.d * Math.tan((cam.fov * Math.PI) / 360) * 2) / A; meta.x -= dx * k; meta.z -= dy * k * 1.15; meta.y += dy * k * 1.15 * (ALT / PASSO_Z); }
  limites();
});

const larga = (e) => { if (!dedos.delete(e.pointerId)) return; if (!dedos.size) tela.classList.remove("pega"); if (e.type === "pointerup" && andou < 6) { const id = alvo(e); if (id === "tv") abrirTV(); else if (id) abrir(id); else fechar(); } };
tela.addEventListener("pointerup", larga); tela.addEventListener("pointercancel", larga);
tela.addEventListener("wheel", (e) => { e.preventDefault(); soltar(); meta.d *= Math.exp(e.deltaY * 0.0012); limites(); }, { passive: false });
const raio = new T.Raycaster(), pt = new T.Vector2();
function alvo(e) { pt.set((e.clientX / L) * 2 - 1, 1 - (e.clientY / A) * 2); raio.setFromCamera(pt, cam); for (const h of raio.intersectObjects(clicaveis, true)) { if (!h.object.visible) continue; let o = h.object; while (o && !o.userData.id) o = o.parent; if (o) return o.userData.id; } return ""; }
function soltar() { if (segue) { segue = false; const b = $("segue"); if (b) b.setAttribute("aria-pressed", "false"); } }

/* ---------- Nomes e balões, presos aos lugares ---------- */
let balao = null; const v3 = new T.Vector3(), naTela = (v) => { v3.copy(v).project(cam); return [((v3.x + 1) / 2) * L, ((1 - v3.y) / 2) * A, v3.z]; };
function dizer(onde, titulo, h, texto) { const b = $("balao"); balao = onde; b.hidden = !onde; if (onde) b.innerHTML = `<b>${h ? `<span>${esc(h)}</span>` : ""}${esc(titulo)}</b><p>${esc(texto)}</p>`; }

/* ---------- Trajetos: do posto ao corredor, pelos degraus, até o destino ---------- */
function caminho(a, b) {
  const borda = (t) => zDo(t) + 2, h = (z) => { let t = -1; for (let k = 0; k <= TOPO; k++) if (z <= borda(k)) t = k; if (t >= TOPO) return yDo(TOPO); const y0 = t < 0 ? 0 : yDo(t), e = borda(t + 1); return z < e + 1 ? y0 + ALT * (1 - (z - e)) : y0; }, dobra = (x, y, z) => new T.Vector3(x, y + 0.1, z + (z < borda(0) + 0.1 ? curva(x) : 0)), p = [];
  const lado = (x0, x1, y, z) => { const n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / 0.6)); for (let i = 0; i <= n; i++) p.push(dobra(x0 + ((x1 - x0) * i) / n, y, z)); };
  if (Math.abs(a.z - b.z) < 0.1) lado(a.x, b.x, a.y, a.z); else { lado(a.x, 0, a.y, a.z); const n = Math.ceil(Math.abs(b.z - a.z) / 0.3); for (let i = 1; i < n; i++) { const z = a.z + ((b.z - a.z) * i) / n; p.push(dobra(0, h(z), z)); } lado(0, b.x, b.y, b.z); }
  const c = new T.CurvePath(); for (let i = 1; i < p.length; i++) if (p[i].distanceTo(p[i - 1]) > 0.001) c.add(new T.LineCurve3(p[i - 1], p[i])); return c;
}
const noChao = (v) => new T.Vector3(v.x, v.y, v.z + (v.z < zDo(0) + 2.1 ? curva(v.x) : 0));
const viagens = new Set();
function medalha(id, doc) {
  const l = LUGAR[id], a = AG.find((x) => x.id === id), p = id === "dono" ? E.personaDono : a && E.rostos[id];
  const t = telinha(256, 256, (g) => { const pinta = () => { g.clearRect(0, 0, 256, 256); g.save(); g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fillStyle = "#0E5468"; g.fill(); g.clip(); if (p && img.complete) g.drawImage(img, -50, 6, 356, 356); else { g.fillStyle = "#fff"; g.font = "700 90px Manrope,sans-serif"; g.textAlign = "center"; g.fillText(iniciais(l.nome), 128, 160); } g.restore(); g.lineWidth = 11; g.strokeStyle = "#E3C684"; g.beginPath(); g.arc(128, 128, 114, 0, 7); g.stroke(); if (doc) { g.fillStyle = "#FFFDF8"; g.strokeStyle = "#B85C4E"; g.lineWidth = 7; g.fillRect(150, 172, 96, 68); g.strokeRect(150, 172, 96, 68); g.beginPath(); g.moveTo(152, 176); g.lineTo(198, 212); g.lineTo(244, 176); g.stroke(); } }; const img = new Image(); if (p) { img.onload = () => { pinta(); t.needsUpdate = true; }; img.src = RETRATOS[p]; } setTimeout(pinta); });
  const o = new T.Mesh(new T.PlaneGeometry(1.35, 1.35), new T.MeshBasicMaterial({ map: t, transparent: true, depthTest: false })); o.renderOrder = 20; return o;
}
/** Leva a medalha de um ponto a outro. Devolve uma promessa que termina na chegada. */
function viajar(id, para, { ms = 2100, doc = false, volta = false, fica = false } = {}) {
  return new Promise((ok) => {
    const de = volta || LUGAR[id].frente, c = caminho(de, para), n = 140, tubo = new T.TubeGeometry(c, n, 0.055, 6), linha = new T.Mesh(tubo, new T.MeshBasicMaterial({ color: tema === "claro" ? "#D2694F" : "#FFD27D", transparent: true, depthTest: false })), m = medalha(id, doc); linha.renderOrder = 10; tubo.setDrawRange(0, 0); cena.add(linha, m);
    viagens.add({ m, linha, c, tubo, n, ms: calmo ? 1 : ms, t: 0, fica, ok, fim: false });
  });
}
function limpar() { for (const v of viagens) { cena.remove(v.m, v.linha); v.tubo.dispose(); v.m.material.map.dispose(); } viagens.clear(); ondas.forEach((o) => cena.remove(o)); ondas.length = 0; dizer(null); }
const ondas = []; function onda(v) { const o = new T.Mesh(new T.RingGeometry(0.9, 1, 48), new T.MeshBasicMaterial({ color: "#E3C684", transparent: true, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.copy(noChao(v)).setY(v.y + 0.06); o.userData.t = 0; cena.add(o); ondas.push(o); }


/* ---------- Estado da cena num momento do dia ---------- */
const VIVO = new T.Color("#5BE3F2"), APAGADO = new T.Color("#33424e");
function pintarAte(i, vez) {
  const fim = i >= PASSOS.length, ja = PASSOS.slice(0, i + 1), regs = ja.filter((p) => p.viaja && p.para === "memoria").length; mexe();
  LEDS.forEach((m, k) => m.color.set(k < regs ? "#6FE8F5" : "#1b3a47"));
  for (const id in etiquetas) {
    const l = LUGAR[id], b = etiquetas[id], a = AG.find((x) => x.id === id), meus = ja.filter((p) => p.de === id), u = meus[meus.length - 1]; let nota = "", falta = false;
    if (id === "dono") { const n = ja.filter((p) => p.viaja && p.para === "dono").length; nota = n ? plural(n, "entrega recebida", "entregas recebidas") : E.papel; empilha(l, n); }
    else if (id === "memoria") nota = plural(regs, "registro", "registros");
    else {
      falta = !!u?.falta; const vivo = meus.some((p) => !p.falta) || (fim && a.ultima !== null && a.ultima >= ZERO); l.vivo = vivo; l.luz.color.copy(vivo ? VIVO : APAGADO); empilha(l, meus.filter((p) => !p.falta).length);
      nota = modo === "consumo" ? (a.temCusto ? din(a.custo) : "Sem consumo registrado") : falta ? "Sem registro às " + hora(u.quando) : u ? "Registro às " + hora(u.quando) : a.novo ? a.cargo : fim ? (a.ultima ? (a.ultima >= ZERO ? "Ativo às " + hora(a.ultima) : "Ativo em " + dia(a.ultima)) : "Última: sem data") : "";
    }
    if (a && fim && l.sinal && modo !== "consumo") nota = l.sinal === "anda" ? a.tarefa || "Trabalhando agora" : a.estado === "problema" ? "Com problema" : l.sinal === "custo" ? "Acima do limite: " + din(a.custo) : nota;
    b.innerHTML = `<em>${esc(l.nome)}</em>` + (nota ? `<small>${esc(nota)}</small>` : ""); b.className = (id === "dono" ? "chefe " : "") + (falta && modo !== "consumo" ? "falta " : "") + (id === vez ? "vez" : "") + (modo !== "consumo" && fim && l.sinal ? " s-" + l.sinal : "");
  }
}
const folhaG = new T.BoxGeometry(0.42, 0.03, 0.3), folhaM = [new T.MeshBasicMaterial({ color: "#F4F1EA" }), new T.MeshBasicMaterial({ color: "#CFC9BD" })];
function empilha(l, n) { while (l.papeis.children.length > Math.min(8, n)) l.papeis.remove(l.papeis.children[0]); while (l.papeis.children.length < Math.min(8, n)) { const k = l.papeis.children.length, f = malha(folhaG, folhaM[k % 2], 0, 0.02 + k * 0.035, 0); f.rotation.y = ((k * 7) % 5) * 0.09 - 0.18; l.papeis.add(f); } }

/* ---------- O dia, em ordem ---------- */
let modo = "", vez = 0, idx = PASSOS.length, toca = false, foco = null, extra = ""; const espera = (ms) => new Promise((r) => setTimeout(r, ms));
/* Filtro da busca: um agente ou uma equipe. Vale para as colunas, o painel de baixo, as conexões e o Resumo */
let so = null; const doFiltro = () => new Set(!so ? [] : so.t === "ag" ? [so.id] : AG.filter((a) => equipeDe(a) === so.nome).map((a) => a.id)), dele = (n) => !so || (achar(n) ? doFiltro().has(achar(n).id) : false), noFiltro = (p) => !so || doFiltro().has(p.de) || doFiltro().has(p.para), evDele = (x) => dele(x.agente) || dele(x.para);
const seguinte = (i, d = 1) => { let k = i + d; while (k >= 0 && k < PASSOS.length && !noFiltro(PASSOS[k])) k += d; return k < 0 ? (d < 0 ? seguinte(-1) : 0) : Math.min(PASSOS.length, k); };
const etiquetaFiltro = () => (so ? `<div class="filtro"><span>Mostrando só <b>${esc(so.nome)}</b></span><button data-limpa="1">${ICO(I.x)}Limpar</button></div>` : "");
function destacar(ids) { foco = ids ? new Set(ids) : so ? doFiltro() : null; mexe(); }
async function mostrar(i) {
  const eu = ++vez; idx = i; limpar(); const p = PASSOS[i]; pintarAte(i, p?.de); painel(); destacar(p ? [p.de, p.viaja ? p.para : ""] : null);
  if (!p) { if (segue) inteiro(); return; }
  const l = LUGAR[p.de]; if (segue) verPostos(p.viaja ? [p.de, p.para] : [p.de], { p: 0.26, a: 0, alto: 2.4 });
  dizer(l.cabeca, p.viaja ? l.nome + " para " + nomeDe(p.para) : l.nome, hora(p.quando), p.texto);
  if (p.viaja) { await espera(900); if (eu !== vez) return; await viajar(p.de, LUGAR[p.para].frente, { doc: true }); if (eu !== vez) return; onda(LUGAR[p.para].frente); await espera(1300); } else { onda(l.frente); await espera(2400); }
  if (eu === vez && toca) { if (seguinte(i) < PASSOS.length) mostrar(seguinte(i)); else { toca = false; mostrar(PASSOS.length); } }
}

/* ---------- Conexões ---------- */
const arcos = new T.Group(); cena.add(arcos); let filtro = "tudo";
const corLiga = () => ({ troca: tema === "claro" ? "#0A6C82" : "#5BE3F2", revisao: tema === "claro" ? "#C25A47" : "#FFD27D" });
function conexoes(um) {
  arcos.clear(); const ver = LIGA.filter((l) => LUGAR[l.de] && LUGAR[l.para] && (um ? l.de === um || l.para === um : noFiltro(l) && (filtro === "tudo" || l.tipo === filtro))), cor = corLiga(); mexe();
  ver.forEach((l, i) => { const a = LUGAR[l.de].cabeca, b = LUGAR[l.para].cabeca, m = a.clone().lerp(b, 0.5); m.y = Math.max(a.y, b.y) + 0.9 + a.distanceTo(b) * 0.13; const c = new T.QuadraticBezierCurve3(a, m, b), g = (r, op) => { const o = new T.Mesh(new T.TubeGeometry(c, 48, r, 8), new T.MeshBasicMaterial({ color: cor[l.tipo], transparent: true, opacity: op, depthTest: false, blending: op < 0.5 && tema === "escuro" ? T.AdditiveBlending : T.NormalBlending })); o.renderOrder = 8; arcos.add(o); }, r = 0.03 + Math.min(6, l.n) * 0.014; g(r * 3.2, 0.16); g(r, 0.9); const s = new T.Mesh(new T.SphereGeometry(0.15, 14, 14), new T.MeshBasicMaterial({ color: tema === "claro" ? "#0B1F3B" : "#fff", depthTest: false })); s.renderOrder = 9; s.userData = { c, f: (i * 0.37) % 1 }; arcos.add(s); });
  destacar(ver.length ? ver.flatMap((l) => [l.de, l.para]) : null);
}

/* ---------- Reunião ---------- */
let sentados = [], pauta = null, escolhidos = new Set(), pular = null;
function encerrar() { vez++; pular?.(); limpar(); sentados.forEach((s) => { mundo.remove(s.o); viradas.splice(viradas.indexOf(s.o), 1); LUGAR[s.a.id].b.visible = s.a.estado !== "fora"; }); sentados = []; pauta = null; destacar(null); pintarAte(PASSOS.length); }
const falar = (a) => (a.novo ? `Minha função: ${a.cargo}. Ainda não tenho registros neste retrato.` : fala(a));
async function reunir(nome, t) {
  encerrar(); fecharFicha(); t = t.slice(0, 7); const eu = vez, n = t.length; pauta = { nome, t, ditas: [], fim: false }; painel();
  enquadrar([V(-5, 0, MZ + 2), V(5, 0, MZ + 2), V(-5, 4, MZ - 2), V(5, 4, MZ - 2)], { p: 0.3, folga: L < 600 ? 1.35 : 0.95 });
  const lugar = (k) => { const x = n > 1 ? (k / (n - 1) - 0.5) * Math.min(6.2, (n - 1) * 1.75) : 0; return V(x, 0, MZ - 1.55 * Math.sqrt(1 - (x / 3.75) ** 2) - 0.1); };
  await Promise.all(t.map(async (a, k) => { await espera(calmo ? 0 : 160 * k); if (eu !== vez) return; const p = lugar(k); LUGAR[a.id].b.visible = false; await viajar(a.id, p, { ms: 1800 }); if (eu !== vez) return; const o = busto(E.rostos[a.id], a.nome, 2.05); o.position.set(p.x, 1.98, p.z); mundo.add(o); sentados.push({ a, o, p }); onda(p); }));
  if (eu !== vez) return; for (const v of [...viagens]) { cena.remove(v.m, v.linha); viagens.delete(v); }
  for (const a of t) {
    const s = sentados.find((x) => x.a === a); if (!s) continue; sentados.forEach((x) => (x.fala = x === s)); if (L < 600) enquadrar([V(s.p.x - 2, 0.6, MZ + 1), V(s.p.x + 2, 0.6, MZ + 1), V(s.p.x, 4.6, s.p.z)], { p: 0.2, min: 9 }); else enquadrar([V(-4.2, 0.2, MZ + 1), V(4.2, 0.2, MZ + 1), V(0, 4.8, MZ - 1.6)], { p: 0.2 });
    dizer(V(s.p.x, 3.1, s.p.z), a.nome, "", falar(a)); pauta.ditas.push(a); painel(); await Promise.race([espera(Math.max(3600, falar(a).length * 52)), new Promise((r) => (pular = r))]); if (eu !== vez) return;
  }
  sentados.forEach((x) => (x.fala = false)); dizer(null); pauta.fim = true; painel(); if (L < 600) enquadrar([V(-3.9, 0.2, MZ + 1), V(3.9, 0.2, MZ + 1), V(0, 4.2, MZ - 1.6)], { p: 0.24 });
}
const ata = () => `Reunião: ${pauta.nome}\nRegistros de ${dia(BASE)}, ${hora(BASE)}\n\n` + pauta.t.map((a) => `${a.nome}: ${falar(a)}`).join("\n") + "\n\nFica com " + E.dono + ": " + (pontosDe(pauta.t).map((p) => p.titulo).join("; ") || "nada desta equipe") + ".";
const pontosDe = (t) => PTS.filter((p) => t.some((a) => igual(a.nome, p.agente)));

/* ---------- Consumo ---------- */
let periodo = "ciclo", pausa = new Set(), eqConsumo = ""; const pct = (n) => (n > 0 && n < 0.01 ? "menos de 1%" : Math.round(n * 100) + "%");
function colunas(on) { for (const a of AG) { const l = LUGAR[a.id]; l.alvoCol = on && a.custo > 0 ? 0.12 + (a.custo / maior) * 3.6 : 0; } mexe(); }
const barraAg = (a, v, tot, acao) => `<button class="gasto" ${acao}><span class="n">${esc(a.nome)}</span><b>${din(v)}</b><span class="nivel"><i style="width:${Math.max(0.6, (v / maior) * 100)}%"></i></span><small>${esc(equipeDe(a))}, ${pct(v / tot)}</small></button>`;
function painelConsumo() {
  const seg = `<div class="seg peq" role="group" aria-label="Período">${[["ciclo", "Ciclo"], ["sete", "7 dias"], ["fim", "Projeção"]].map(([k, n]) => `<button data-per="${k}" aria-pressed="${periodo === k}">${n}</button>`).join("")}</div>`;
  if (periodo === "sete") {
    if (!C.sete) return seg + `<p class="sub">Este retrato não traz o consumo dos últimos 7 dias.</p>`; const m = Math.max(ritmo7, ritmoAntes || 0), r = ritmoAntes ? ritmo7 / ritmoAntes : 0;
    return `<div class="cabeca"><div class="grande"><b>${din(C.sete)}</b><span>nos últimos 7 dias, ${pct(C.sete / C.total)} do ciclo</span></div>${seg}</div><div class="compara">${ritmoAntes ? `<div><span>Antes, por dia</span><span class="nivel"><i style="width:${(ritmoAntes / m) * 100}%"></i></span><b>${din(ritmoAntes)}</b></div>` : ""}<div class="forte"><span>Últimos 7 dias, por dia</span><span class="nivel"><i style="width:${(ritmo7 / m) * 100}%"></i></span><b>${din(ritmo7)}</b></div></div><p class="sub">${r > 1.15 ? `Nos últimos 7 dias, o gasto por dia foi ${r.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} vezes o do começo do ciclo. ` : r && r < 0.87 ? "O gasto por dia caiu em relação ao começo do ciclo. " : ""}Os registros não separam os 7 dias por agente.</p>`;
  }
  if (periodo === "fim") {
    if (!PROJ) return `<div class="cabeca"><p class="sub">Falta a data de fim do ciclo para projetar.</p>${seg}</div>`; const extraP = PROJ - C.total, corta = ORD.filter((a) => pausa.has(a.id)).reduce((s, a) => s + a.custo, 0) / SOMA, eco = extraP * corta;
    return `<div class="cabeca"><div class="grande"><b>${din(PROJ - eco)}</b><span>até ${dia(C.fim)}, no ritmo dos últimos 7 dias${pausa.size ? `. Economia estimada de ${din(eco)}` : ""}</span></div>${seg}</div><p class="sub">Simule uma pausa: toque em quem ficaria parado até o fim do ciclo. Nada muda no Grok Bot.</p><div class="fila">${ORD.filter((a) => a.custo / SOMA > 0.004).map((a) => `<button data-pausa="${esc(a.id)}" aria-pressed="${pausa.has(a.id)}">${esc(a.nome)}</button>`).join("")}</div><p class="sub">A estimativa supõe que cada agente mantém a sua parte do ciclo.</p>`;
  }
  const eqs = EQUIPES.map((q) => ({ nome: q.nome, v: q.time.reduce((s, a) => s + a.custo, 0) })).filter((q) => q.v > 0).sort((a, b) => b.v - a.v), l = ORD.filter((a) => !eqConsumo || equipeDe(a) === eqConsumo);
  if (so) { const g = ORD.filter((a) => doFiltro().has(a.id)), v = g.reduce((x, a) => x + a.custo, 0); return `${etiquetaFiltro()}<div class="cabeca"><div class="grande"><b>${g.length ? din(v) : "Sem consumo"}</b><span>${g.length ? `${pct(v / SOMA)} do ciclo, que soma ${din(C.total)}` : "Nada registrado neste ciclo"}</span></div>${seg}</div><div class="gastos">${g.map((a) => barraAg(a, a.custo, SOMA, `data-ver="${esc(a.id)}"`)).join("")}</div>`; }
  return `<div class="cabeca"><div class="grande"><b>${din(C.total)}</b><span>${C.inicio ? "de " + dia(C.inicio) + " a " + dia(BASE) : "no ciclo"}${diasAte ? `, média de ${din(C.total / diasAte)} por dia` : ""}</span></div>${seg}</div><div class="faixa" role="group" aria-label="Consumo por equipe">${eqs.map((q) => `<button data-eqc="${esc(q.nome)}" aria-pressed="${eqConsumo === q.nome}" style="flex-grow:${Math.max(0.05, q.v / SOMA).toFixed(3)}" title="${esc(q.nome)}: ${din(q.v)}" aria-label="${esc(q.nome)}, ${din(q.v)}"></button>`).join("")}</div><div class="fila">${eqs.map((q) => `<button data-eqc="${esc(q.nome)}" aria-pressed="${eqConsumo === q.nome}">${esc(q.nome)} <b>${din(q.v)}</b></button>`).join("")}</div><div class="gastos">${l.map((a) => barraAg(a, a.custo, SOMA, `data-ver="${esc(a.id)}"`)).join("")}</div>${NOVOS.size ? `<p class="sub">${plural(AG.filter((a) => a.novo).length, "personagem está sem agente e não tem", "personagens estão sem agente e não têm")} consumo registrado.</p>` : ""}`;
}

const naTelaDaMesa = () => escrever(...(modo === "consumo" && periodo === "sete" && C.sete ? [din(C.sete), "Consumo em 7 dias"] : modo === "consumo" && periodo === "fim" && PROJ ? [din(PROJ), "Projeção do ciclo"] : [din(C.total), "Consumo do ciclo"]));

/* ---------- Ações ---------- */
async function copiar(t, b) { let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { const x = document.createElement("textarea"); x.value = t; x.style.cssText = "position:fixed;opacity:0"; document.body.append(x); x.select(); try { ok = document.execCommand("copy"); } catch {} x.remove(); } if (ok) avisar("Copiado. É só colar onde quiser."); else { extra = "texto"; textoLivre = t; trocarAba("acoes", true); } }
let textoLivre = "", avisoT = 0; function avisar(t) { const e = $("aviso"); e.textContent = t; e.hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => (e.hidden = true), 3200); }
const resumo = () => `${simula ? "SIMULAÇÃO, nada disto aconteceu. " : ""}${E.nome}, ${dia(BASE)}, ${hora(BASE)}\n\n` + PASSOS.map((p) => `${hora(p.quando)} ${p.quem}: ${p.texto}`).join("\n") + `\n\nPara conferir: ${PTS.map((p) => p.titulo).join("; ") || "nada"}.\nConsumo do ciclo: ${din(C.total)}${PROJ ? `, com projeção de ${din(PROJ)} até ${dia(C.fim)}` : ""}.`;
const tabela = () => "Agente\tEquipe\tConsumo no ciclo (" + E.moeda + ")\tParte\n" + ORD.map((a) => [a.nome, equipeDe(a), a.custo.toFixed(2).replace(".", ","), pct(a.custo / SOMA)].join("\t")).join("\n");
const PEDIDOS = (a) => { const pt = PTS.find((p) => igual(p.agente, a.nome)); return [pt && ["Conferir um ponto", `Confira isto e me diga se ficou resolvido: ${pt.titulo}. ${pt.detalhe}`], ["Resumir a semana", `Resuma em até 5 linhas o que você fez nos últimos 7 dias, o que ficou aberto e o que depende de mim.`], a.custo > 0 && ["Reduzir o consumo", `Você usou ${din(a.custo)} neste ciclo, ${pct(a.custo / SOMA)} do total. Liste o que mais gastou e proponha como reduzir sem perder qualidade. Não mude nada antes da minha aprovação.`], a.novo && ["Começar a registrar", `Passe a registrar no Escritório cada entrega sua, com hora, destinatário e uma linha de resumo.`]].filter(Boolean); };
let pedidoA = "", pedidoK = 0;
function painelAcoes() {
  const volta = `<button class="volta" data-extra="">${ICO(I.ant)}Ações</button>`, lst = (f, at) => `<div class="rostos">${AG.filter(f).map((a) => `<button ${at}="${esc(a.id)}" aria-pressed="${at === "data-esc" ? escolhidos.has(a.id) : pedidoA === a.id}">${rosto(E.rostos[a.id], a.nome)}<span>${esc(a.nome)}</span></button>`).join("")}</div>`;
  if (extra === "como") return volta + telaComo();
  if (extra === "limites") return volta + telaLimites();
  if (extra === "pontos") return telaAlertas(volta);
  if (extra === "proximas") { const px = proximas(E, Math.max(BASE, Date.now()), 2 * DIA).filter((v) => !v.rotina.ate).slice(0, 8); return `${volta}<h3>O que vem a seguir</h3>${px.map((v) => { const a = achar(v.rotina.agente); return `<button class="linha" ${a ? `data-ver="${esc(a.id)}"` : ""}>${a ? rosto(E.rostos[a.id], a.nome) : ""}<span><span class="n">${esc(v.rotina.nome)}</span><span class="sub">${esc(v.rotina.agente)}</span></span><span class="h">${nomeDoDia(v.quando, Date.now())}, ${hora(v.quando)}</span></button>`; }).join("") || '<p class="sub">Nenhuma rotina nos próximos dois dias.</p>'}${E.pausadas ? `<p class="sub">${plural(E.pausadas, "rotina está pausada", "rotinas estão pausadas")}.</p>` : ""}`; }
  if (extra === "chamar") return `${volta}<h3>Quem você quer chamar?</h3>${lst((a) => a.estado !== "fora", "data-chama")}`;
  if (extra === "pessoas") return `${volta}<h3>Monte a mesa <small>até 7 pessoas</small></h3>${lst((a) => a.estado !== "fora", "data-esc")}<div class="acoes gruda"><button class="cheio" data-reune="1"${escolhidos.size ? "" : " disabled"}>Reunir ${escolhidos.size || ""}</button></div>`;
  if (extra === "texto") return `${volta}<h3>Copie o texto</h3><textarea id="txt" rows="6">${esc(textoLivre)}</textarea>`;
  if (extra === "pedido") { const a = AG.find((x) => x.id === pedidoA); if (!a) return `${volta}<h3>Pedido para quem?</h3>${lst(() => true, "data-ped")}`; const ps = PEDIDOS(a); return `${volta}<h3>Pedido para ${esc(a.nome)}</h3><div class="fila">${ps.map(([n], i) => `<button data-pk="${i}" aria-pressed="${i === pedidoK}">${esc(n)}</button>`).join("")}</div><textarea id="txt" rows="4" aria-label="Texto do pedido">${esc(ps[Math.min(pedidoK, ps.length - 1)][1])}</textarea><div class="acoes"><button class="cheio" data-copia="txt">${ICO(I.copia)}Copiar</button>${a.link ? `<a href="${esc(a.link)}">${ICO(I.envia)}Abrir conversa</a>` : ""}<button data-ped="">Trocar agente</button></div><p class="sub">A página não envia nada. Copie e cole na conversa.</p>`; }
  const b = (at, ic, t, s) => `<button class="tijolo" ${at}>${ICO(ic)}<b>${t}</b><span>${s}</span></button>`;
  return `<div class="tijolos">${b('data-extra="pontos"', I.olho, "Alertas e limites", PTS.length ? plural(PTS.length, "pede sua atenção", "pedem sua atenção") : "Nada pendente")}${b('data-extra="pedido"', I.envia, "Preparar pedido", "Texto pronto para o agente")}${b('data-extra="chamar"', I.chama, "Chamar à mesa", "O agente vem até você")}${b('data-extra="pessoas"', I.mesa, "Montar reunião", "Escolha quem participa")}${b('data-extra="proximas"', I.dia, "Próximas rotinas", "Hoje e amanhã")}${b('data-faz="passeio"', I.passeio, "Passear", "Uma volta pelas equipes")}${b('data-faz="resumo"', I.copia, "Copiar resumo", "O dia em texto")}${b('data-faz="tabela"', I.tabela, "Copiar consumo", "Tabela para planilha")}</div><button class="discreto" data-faz="personas">${ICO(I.persona)}Trocar personas</button>`;
}

/* ---------- Painel de baixo ---------- */
function painelDia() {
  const n = PASSOS.length, nf = PASSOS.filter(noFiltro).length, fim = idx >= n, p = PASSOS[idx], a0 = PASSOS[0]?.quando ?? 0, a1 = Math.max(a0 + 1, BASE), larg = Math.max(260, $("dock").clientWidth - 62), vao = Math.min(2200 / larg, 100 / Math.max(1, n - 1)), ps = PASSOS.map((x) => ((x.quando - a0) / (a1 - a0)) * 100); for (let i = 1; i < n; i++) ps[i] = Math.max(ps[i], ps[i - 1] + vao); if (n && ps[n - 1] > 100) { ps[n - 1] = 100; for (let i = n - 2; i >= 0; i--) ps[i] = Math.min(ps[i], ps[i + 1] - vao); }
  if (!n) return `<div class="narra"><b>Nada registrado em ${dia(BASE)}.</b><span>Quando houver eventos, o dia passa por aqui.</span></div>`;
  return `${etiquetaFiltro()}<div class="toca"><button class="redondo" data-faz="play"${so && !nf ? " disabled" : ""} aria-label="${toca ? "Pausar" : fim ? "Ver o dia acontecer" : "Continuar"}">${ICO(toca ? I.pausa : I.toca)}</button><div class="relogio"><b>${hora(fim ? BASE : p.quando)}</b><span>${simula ? "Simulação" : (fim ? "Dados de " : "Revendo ") + dia(BASE)}</span></div><div class="narra${fim ? " fim" : ""}" aria-live="polite">${fim ? `<b>${so && !nf ? "Nenhum momento" : plural(nf, "momento registrado", "momentos registrados")} no dia</b><span>${so ? `De ${esc(so.nome)}, entre ${n} do escritório.` : `${feitas} de ${devidas} rotinas deixaram registro.`}</span>` : `<b>${esc(p.quem)}${p.viaja ? " para " + esc(nomeDe(p.para)) : ""}</b><span>${esc(p.texto)}</span>`}</div><div class="cmd"><button data-faz="segue" aria-pressed="${segue}" aria-label="Câmera segue a ação" title="Câmera segue a ação">${ICO(I.segue)}</button><button data-faz="ant" aria-label="Momento anterior">${ICO(I.ant)}</button><button data-faz="prox" aria-label="Próximo momento"${fim ? " disabled" : ""}>${ICO(I.prox)}</button></div></div><div class="regua"><i style="width:${fim ? 100 : ps[idx]}%"></i>${PASSOS.map((x, k) => `<button data-k="${k}" style="left:${ps[k]}%" class="${noFiltro(x) ? "" : "alheio "}${k <= idx ? "ja" : ""}${k === idx ? " aqui" : ""}${x.falta ? " falta" : ""}" aria-label="${esc(hora(x.quando) + ", " + x.texto)}" title="${esc(hora(x.quando) + " " + x.texto)}"></button>`).join("")}</div><div class="fila rapida"><button data-ir="pontos" class="${PTS.length ? "alerta" : ""}">${ICO(I.olho)}${PTS.length ? "Ver " + plural(PTS.length, "alerta", "alertas") : "Nenhum alerta"}</button><button data-ir="proximas">${ICO(I.dia)}<span class="largo">O que vem a seguir</span><span class="curto">A seguir</span></button><button data-ir="pedido">${ICO(I.envia)}Preparar pedido</button><button data-faz="resumo">${ICO(I.copia)}Copiar resumo</button></div>`;
}
function painelRede() { if (vistaRede === "passagens") return painelPassagens(); const ini = Math.min(...E.eventos.map((x) => x.quando || Infinity)), LG = LIGA.filter(noFiltro), t = LG.filter((l) => l.tipo === "troca").sort((a, b) => b.n - a.n), r = LG.length - t.length, cor = corLiga(); return `${etiquetaFiltro()}<div class="cabeca"><div class="narra"><b>Quem conversa com quem</b><span>A bolinha mostra o sentido. Toque em alguém para ver só as ligações dele.</span></div>${segRede()}</div><div class="fila">${[["tudo", "Tudo"], ["troca", plural(t.reduce((s, l) => s + l.n, 0), "troca", "trocas") + (isFinite(ini) ? " desde " + dia(ini) : "")], ["revisao", plural(r, "revisão combinada", "revisões combinadas")]].map(([k, n]) => `<button data-f="${k}" aria-pressed="${filtro === k}">${k === "tudo" ? "" : `<i class="traco" style="background:${cor[k]}"></i>`}${n}</button>`).join("")}</div>${filtro === "revisao" ? "" : `<div class="gastos">${t.map((l) => `<button class="gasto" data-par="${esc(l.de)}|${esc(l.para)}"><span class="n">${esc(LUGAR[l.de].nome)} para ${esc(nomeDe(l.para))}</span><b>${l.n}</b><span class="nivel"><i style="width:${(l.n / t[0].n) * 100}%"></i></span></button>`).join("")}</div>`}`; }
function painelReuniao() {
  if (!pauta) return `<div class="narra"><b>Chame uma equipe para a mesa</b><span>Cada um conta o que tem registrado e o que vem a seguir.</span></div><div class="fila quebra"><button data-ir="pessoas" class="alerta">${ICO(I.mais)}Escolher pessoas</button>${EQUIPES.map((q, k) => `<button data-eq="${k}">${esc(q.nome)}</button>`).join("")}</div>`;
  const pts = pontosDe(pauta.t); return `<div class="cabeca"><div class="narra"><b>${esc(pauta.nome)}</b><span>${pauta.fim ? (pts.length ? "Fica com você: " + esc(pts.map((p) => p.titulo).join("; ")) + "." : "Nada desta mesa depende de você.") : "Falas montadas com os registros de " + dia(BASE) + ", " + hora(BASE) + "."}</span></div></div><div class="mesa">${pauta.t.map((a) => `<span class="${pauta.ditas.includes(a) ? "disse" : ""}${!pauta.fim && pauta.ditas[pauta.ditas.length - 1] === a ? " agora" : ""}">${rosto(E.rostos[a.id], a.nome)}</span>`).join("")}</div><div class="acoes">${pauta.fim ? `<button class="cheio" data-faz="ata">${ICO(I.copia)}Copiar ata</button><button data-faz="repete">Ouvir de novo</button>` : `<button class="cheio" data-faz="pula">Próxima fala</button>`}<button data-faz="encerra">Encerrar</button></div>`;
}
let mini = false;
function painel() { const s = $("conteudo").scrollTop, h = { vivo: painelVivo, dia: painelDia, rede: painelRede, consumo: painelConsumo, reuniao: painelReuniao, acoes: painelAcoes }[modo]?.() ?? ""; const f = $("conteudo").querySelector(".fila"), sx = f?.scrollLeft || 0; $("conteudo").innerHTML = h; $("conteudo").hidden = mini; $("conteudo").scrollTop = $("conteudo").dataset.m === modo + extra + periodo ? s : 0; if ($("conteudo").dataset.m === modo + extra + periodo && f) { const g = $("conteudo").querySelector(".fila"); if (g) g.scrollLeft = sx; } $("conteudo").dataset.m = modo + extra + periodo; $("recolhe").setAttribute("aria-expanded", !mini); $("recolhe").setAttribute("aria-label", mini ? "Abrir painel" : "Recolher painel"); medirDock(); }
let fixas = [];
function medirDock() { dockH = $("dock").offsetHeight + (estreito() ? 0 : 14); $("lupa").style.bottom = dockH + 12 + "px"; fixas = [$("lupa"), $("recolhe")].map((e) => { const c = e.getBoundingClientRect(); return [c.left - 4, c.top - 4, c.right + 4, c.bottom + 4]; }); mexe(); }
const TITULO = { vivo: "Ao vivo", dia: "O dia", rede: "Conexões", consumo: "Consumo", reuniao: "Reunião", acoes: "Ações" };
function trocarAba(m, mantem) {
  toca = false; if (sentados.length || modo) encerrar(); modo = m; mini = false; ligarPalco(m === "vivo"); if (!mantem) extra = ""; idx = PASSOS.length; $("ficha").hidden = true; document.body.classList.remove("comficha"); aberto = ""; arcos.clear(); destacar(null); for (const a of AG) LUGAR[a.id].b.visible = a.estado !== "fora"; colunas(m === "consumo"); holo.visible = m !== "reuniao"; naTelaDaMesa(); pintarAte(PASSOS.length); painel(); if (so && m !== "reuniao" && m !== "rede" && doFiltro().size) verPostos([...doFiltro()], { alto: 1.6 }); else inteiro(); if (m === "rede") { filtro = "tudo"; if (vistaRede === "mapa") conexoes(); }
  document.querySelectorAll("#abas button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m));
}
$("abas").innerHTML = [["vivo", I.vivo], ["dia", I.dia], ["rede", I.rede], ["consumo", I.gasto], ["reuniao", I.mesa], ["acoes", I.raio]].map(([k, d]) => `<button data-m="${k}">${ICO(d)}<span>${TITULO[k]}</span></button>`).join("");
$("abas").onclick = (e) => { const b = e.target.closest("button"); if (b) trocarAba(b.dataset.m); }; $("recolhe").innerHTML = ICO(I.baixo); $("recolhe").onclick = () => { mini = !mini; painel(); if (!aberto && !pauta) inteiro(); };
const focarEquipe = () => { const q = EQUIPES.find((x) => x.nome === eqConsumo); destacar(q ? q.time.map((a) => a.id) : null); if (q) verPostos(q.time.map((a) => a.id), { alto: 1.6 }); else inteiro(); };
$("conteudo").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset, n = PASSOS.length, para = (k) => { toca = false; mostrar(Math.max(0, Math.min(n, k))); };
  if (cliqueVivo(b)) return; if (d.limpa) filtrar(null); else if (d.k) para(+d.k); else if (d.f) { filtro = d.f; painel(); conexoes(); } else if (d.par) { const [x, y] = d.par.split("|"); conexoes(x); destacar([x, y]); verPostos([x, y], { alto: 3 }); }
  else if (d.eq) { const q = EQUIPES[+d.eq]; reunir(q.nome, q.time); } else if (d.ir) { extra = d.ir; pedidoA = ""; escolhidos.clear(); trocarAba("acoes", true); } else if (d.extra !== undefined) { extra = d.extra; pedidoA = ""; escolhidos.clear(); painel(); inteiro(); destacar(null); }
  else if (d.per) { periodo = d.per; eqConsumo = ""; destacar(null); painel(); inteiro(); naTelaDaMesa(); }
  else if (d.eqc) { eqConsumo = eqConsumo === d.eqc ? "" : d.eqc; painel(); focarEquipe(); } else if (d.pausa) { pausa.has(d.pausa) ? pausa.delete(d.pausa) : pausa.add(d.pausa); painel(); destacar(pausa.size ? AG.filter((a) => !pausa.has(a.id)).map((a) => a.id) : null); }
  else if (d.ver) abrir(d.ver); else if (d.chama) chamar(d.chama); else if (d.ped !== undefined) { extra = "pedido"; pedidoA = d.ped; pedidoK = 0; painel(); if (d.ped) { destacar([d.ped]); verPostos([d.ped]); } else { destacar(null); inteiro(); } } else if (d.pk) { pedidoK = +d.pk; painel(); }
  else if (d.esc) { escolhidos.has(d.esc) ? escolhidos.delete(d.esc) : escolhidos.size < 7 ? escolhidos.add(d.esc) : avisar("A mesa comporta 7 pessoas."); painel(); } else if (d.reune) { const t = AG.filter((a) => escolhidos.has(a.id)); trocarAba("reuniao"); reunir("Mesa com " + plural(t.length, "pessoa", "pessoas"), t); }
  else if (d.copia) copiar($(d.copia).value); else if (d.faz) ({
    play: () => { if (toca) { toca = false; vez++; painel(); } else { toca = true; fecharFicha(); mostrar(idx >= n ? seguinte(-1) : idx); } }, ant: () => para(seguinte(idx, -1)), prox: () => para(seguinte(idx)), segue: () => { segue = !segue; painel(); if (segue && idx < n) mostrar(idx); }, resumo: () => copiar(resumo()), tabela: () => copiar(tabela()), ata: () => copiar(ata()), pula: () => pular?.(), repete: () => reunir(pauta.nome, pauta.t), personas: () => irPersonas("lista"), encerra: () => { encerrar(); painel(); inteiro(); }, passeio,
  })[d.faz]?.();
});
async function passeio() { const eu = ++vez; mini = true; painel(); for (const q of [...EQUIPES].reverse()) { destacar(q.time.map((a) => a.id)); verPostos(q.time.map((a) => a.id), { alto: 1.8 }); dizer(LUGAR[q.time[Math.floor(q.time.length / 2)].id].cabeca, q.nome, "", q.time.map((a) => a.nome).join(", ")); await espera(3400); if (eu !== vez) return; } dizer(null); destacar(null); mini = false; painel(); inteiro(); }

/* ---------- Ficha ---------- */

const rosto = (p, n) => (p ? `<span class="rosto"><img src="${esc(RETRATOS[p])}" alt=""></span>` : `<span class="rosto" style="display:grid;place-items:center;color:#fff;font-weight:700">${esc(iniciais(n))}</span>`);
const linhaEv = (x) => `<div class="linha"><span class="h">${x.quando ? (x.quando >= ZERO ? hora(x.quando) : dia(x.quando)) : ""}</span><span><span class="n">${esc(x.texto)}</span><span class="sub">${esc(x.agente)} para ${esc(nomeDe(destino(x.para)))}</span></span></div>`;
const linhaAg = (a, s) => `<button class="linha" data-ag="${esc(a.id)}">${rosto(E.rostos[a.id], a.nome)}<span><span class="n">${esc(a.nome)}</span><span class="sub">${esc(s)}</span></span></button>`;
let aberto = "";
function mostrarFicha(h) { $("miolo").innerHTML = h; $("ficha").hidden = false; document.body.classList.add("comficha"); $("ficha").scrollTop = 0; margens(); medirDock(); }
function fecharFicha() { $("ficha").hidden = true; document.body.classList.remove("comficha"); margens(); medirDock(); if (aberto) { aberto = ""; if (modo === "rede") conexoes(); else { arcos.clear(); if (!toca) destacar(null); } } }
const fechar = fecharFicha;
function abrir(id) {
  if (sentados.length || pauta) { encerrar(); painel(); } if (toca) { toca = false; vez++; limpar(); painel(); } else { vez++; limpar(); } if (mini && $("conteudo").hidden && modo !== "dia") { mini = false; painel(); }
  aberto = id; if (id !== "mural") $("ficha").hidden = false; const l = LUGAR[id]; if (l.canal || id === "memoria" || id === "mural") enquadrar([V(l.x - 2.6, l.cabeca.y - 3, l.cabeca.z), V(l.x + 2.6, l.cabeca.y + 0.6, l.cabeca.z)], { p: 0.18, min: 11 }); else verPostos([id], { alto: 1.2 }); if (estreito()) meta.y -= meta.d * 0.09;
  if (l.canal) { const c = l.canal; destacar([id]); mostrarFicha(`<div class="quem"><img class="logo" src="${LOGOS[c.logo] || ""}" alt=""><div><h2>${esc(c.nome)}</h2><p class="sub">${esc(c.papel || "Canal")}</p></div></div><div class="acoes">${linkSeguro(c.link) ? `<a class="cheio" href="${esc(c.link)}">Abrir conversa</a>` : ""}</div><p class="sub" style="margin-top:14px">Este canal ainda não tem atividade nem consumo no retrato de ${dia(BASE)}.</p>`); return; }
  if (id === "memoria") { destacar(["memoria"]); mostrarFicha(`<h2>Memória</h2><p class="sub">Tudo o que os agentes registraram, do mais novo ao mais antigo.</p>${E.eventos.map(linhaEv).join("") || "<p>Nada registrado ainda.</p>"}`); return; }
  if (id === "mural") { aberto = ""; abrirTV(); inteiro(); return; }
  if (id === "dono") { destacar(["dono"]); mostrarFicha(`<div class="quem">${rosto(E.personaDono, E.dono)}<div><h2>${esc(E.dono)}</h2><p class="sub">${esc(E.papel)}</p></div></div><button class="discreto" data-troca="dono">${ICO(I.persona)}Trocar persona</button><h3>${PTS.length ? "Precisa de você" : "Nada depende de você agora"}</h3>${PTS.map((p) => { const a = achar(p.agente), k = p.link || a?.link; return `<div class="linha"><span></span><span><span class="n">${esc(p.titulo)}</span><span class="sub">${esc(p.detalhe)}</span>${k ? `<span class="acoes" style="margin-top:8px"><a href="${esc(k)}">Abrir conversa com ${esc(p.agente)}</a></span>` : ""}</span></div>`; }).join("")}<h3>Entregas para você</h3>${E.eventos.filter((x) => ehDono(x.para)).map(linhaEv).join("") || '<p class="sub">Nenhuma nos registros.</p>'}`); return; }
  const a = AG.find((x) => x.id === id), ev = E.eventos.filter((x) => igual(x.agente, a.nome) || igual(x.para, a.nome)), ro = E.rotinas.filter((r) => igual(r.agente, a.nome)), li = LIGA.filter((k) => k.de === id || k.para === id), soma = AG.reduce((s, x) => s + x.custo, 0), quando = (r) => (r.frequencia || (r.dias.join() === "1,2,3,4,5" ? "seg a sex" : r.dias.length ? r.dias.map((d) => DIAS[d]).join(", ") : "todo dia")) + ", " + (r.ate ? "de " + r.horas[0] + " a " + r.ate : r.horas.join(" e "));
  if (modo === "rede") conexoes(id); destacar([id, ...li.flatMap((k) => [k.de, k.para])]);
  mostrarFicha(`<div class="quem">${rosto(E.rostos[id], a.nome)}<div><h2>${esc(a.nome)}</h2><p class="sub">${esc(a.cargo)}</p><p class="sub">${esc(a.apoio ? "Bastidores" : a.equipe)}</p>${a.novo ? "" : `<p class="sub">Persona: ${esc(nomeP(E.rostos[id]))}</p>`}</div></div><div class="acoes"><button class="cheio" data-chama="${esc(id)}">Chamar à minha mesa</button><button data-ped="${esc(id)}">Preparar pedido</button>${a.link ? `<a href="${esc(a.link)}">Abrir conversa</a>` : ""}</div><button class="discreto" data-troca="${esc(id)}">${ICO(I.persona)}Trocar persona</button><div class="num"><div><b>${a.ultima ? (a.ultima >= ZERO ? hora(a.ultima) : dia(a.ultima)) : "Sem data"}</b><span>última atividade</span></div>${a.temCusto ? `<div><b>${din(a.custo)}</b><span>no ciclo, ${pct(a.custo / SOMA)} do total</span></div>` : ""}</div>${a.temCusto ? `<div class="medida"><span class="nivel"><i style="width:${(a.custo / maior) * 100}%"></i></span><p class="sub">${ORD.indexOf(a) + 1}º maior consumo entre ${ORD.length} agentes${ro.length || ev.length ? "" : ". Sem rotina e sem registro que expliquem o gasto"}</p></div>` : ""}${a.novo ? '<p class="sub" style="margin-top:12px">Personagem sem agente em produção. Por isso não tem atividade nem consumo.</p>' : ""}${li.length ? `<h3>Com quem se conecta</h3>${li.map((k) => { const o = k.de === id ? k.para : k.de, x = AG.find((y) => y.id === o), s = k.tipo === "troca" ? plural(k.n, "troca registrada", "trocas registradas") : k.de === id ? "Revisa. " + k.foco : "É quem revisa. " + k.foco; return x ? linhaAg(x, s) : `<button class="linha" data-ag="${o}"><span></span><span><span class="n">${o === "dono" ? esc(E.dono) : "Memória"}</span><span class="sub">${esc(s)}</span></span></button>`; }).join("")}` : ""}${a.novo && !ro.length ? "" : "<h3>Rotinas</h3>"}${ro.map((r) => `<div class="linha"><span></span><span><span class="n">${esc(r.nome)}</span><span class="sub">${esc(quando(r))}</span></span></div>`).join("") || (a.novo ? "" : '<p class="sub">Trabalha só quando chamado.</p>')}${ev.length ? `<h3>Histórico</h3>${ev.map(linhaEv).join("")}` : ""}`);
}
function lista() { if (pauta) { encerrar(); painel(); inteiro(); } if (toca) { toca = false; vez++; limpar(); painel(); } aberto = "lista"; mostrarFicha(`<h2>${plural(AG.length, "agente", "agentes")}</h2><input id="busca" type="search" placeholder="Buscar por nome, função ou equipe" aria-label="Buscar agente"><div id="achados"></div>`); const f = () => { const q = liso($("busca").value), h = EQUIPES.map((e) => { const t = e.time.filter((a) => liso(a.nome + " " + a.cargo + " " + e.nome).includes(q)); return t.length ? `<h3>${esc(e.nome)}</h3>` + t.map((a) => linhaAg(a, a.cargo)).join("") : ""; }).join(""); $("achados").innerHTML = h || '<p class="sub">Ninguém com esse nome.</p>'; }; $("busca").oninput = f; f(); }
$("miolo").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.ag) abrir(b.dataset.ag); else if (b.dataset.troca) irPersonas("agente", b.dataset.troca); else if (b.dataset.chama) chamar(b.dataset.chama); else if (b.dataset.ped) { const id = b.dataset.ped; extra = "pedido"; pedidoA = id; pedidoK = 0; trocarAba("acoes", true); destacar([id]); verPostos([id]); } });
/** Traz o agente até a mesa do gerente, para contar o que tem registrado. */
async function chamar(id) {
  trocarAba("dia"); const eu = ++vez, a = AG.find((x) => x.id === id), d = LUGAR.dono.frente.clone(); d.x += LUGAR[id].x < 0 ? -1.5 : 1.5; mini = estreito(); painel(); destacar([id, "dono"]); verPostos([id, "dono"], { a: 0, alto: 2.4 }); LUGAR[id].b.visible = false;
  const volta = () => { if (LUGAR[id]) LUGAR[id].b.visible = a.estado !== "fora"; mexe(); }; await viajar(id, d, { ms: 2300, fica: true }); if (eu !== vez) return volta();
  onda(d); enquadrar([V(-2.9, d.y - 0.2, d.z), V(2.9, d.y - 0.2, d.z), V(0, d.y + 4.6, d.z - 1)], { p: 0.2 }); dizer(d.clone().setY(d.y + 1.9), a.nome, "", falar(a)); await espera(Math.max(5200, falar(a).length * 60)); if (eu !== vez) return volta();
  limpar(); await viajar(id, LUGAR[id].frente, { ms: 1700, volta: d }); volta(); if (eu !== vez) return; limpar(); destacar(null); mini = false; painel(); inteiro();
}


/* ================================================================== */
/* PERSONAS: escolher, trocar e enviar rostos                          */
/* ================================================================== */
let pv = { tela: "lista", id: "", p: "" }, envio = null, aberta = false; const pilha = [], CHAVE = "escritorio-personas", copia = (x) => JSON.parse(JSON.stringify(x));

/* ---------- Onde fica guardado: no link, quando a página está no claude.ai; senão, neste navegador ---------- */
let banco = null, cofre = null, onde = "aqui", lida = false, suja = false, gravando = false, mudou = {}, mudouSoz = false, chegar; const chegou = new Promise((ok) => (chegar = ok));
const LOCAL_OK = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/, limpo = (m) => Object.fromEntries(Object.entries(m && typeof m === "object" ? m : {}).filter(([k, v]) => typeof v === "string" && pessoa(k)));
function lerLocal() { try { const d = JSON.parse(localStorage.getItem(CHAVE) || "{}"); escolha = { mapa: { ...limpo(d.mapa), ...mudou }, sozinhos: mudouSoz ? escolha.sozinhos : d.sozinhos ?? escolha.sozinhos }; (d.minhas || []).filter((m) => m && m.id && LOCAL_OK.test(m.img)).forEach((m) => { if (!minha("u-" + m.id)) { minhas.push({ id: m.id, nome: m.nome }); RETRATOS["u-" + m.id] = m.img; } }); } catch {} lida = true; }
function gravarLocal() { try { localStorage.setItem(CHAVE, JSON.stringify({ ...escolha, minhas: minhas.map((m) => ({ ...m, img: RETRATOS["u-" + m.id] })) })); return true; } catch { onde = "nada"; return false; } }
const seFalhou = (e) => { console.warn("personas", e?.code || e); avisar(e?.code === "invalid_argument" ? "Só o dono desta página pode guardar trocas. A mudança vale até você sair." : "Não consegui guardar agora. A mudança vale até você sair."); };
async function guardar() {
  if (onde === "link" || onde === "buscando") { suja = true; if (gravando || !lida || !banco) return; gravando = true; try { while (suja) { suja = false; await banco.doc("personas/estado").set({ mapa: escolha.mapa, sozinhos: escolha.sozinhos }); } mudou = {}; mudouSoz = false; } catch (e) { suja = false; seFalhou(e); } gravando = false; }
  else if (!gravarLocal()) avisar("O navegador não deixou guardar. A mudança vale até você sair.");
}
/** Aplica o que veio de fora (outro aparelho, por exemplo), só se for diferente do que está na tela. */
function receber(f) { const antes = JSON.stringify([escolha, minhas]); f(); if (JSON.stringify([escolha, minhas]) !== antes) aplicar(); }
async function ligar() {
  setTimeout(iniciarVivo);
  if (!window.claude?.use) { lerLocal(); distribuirRostos(); montar(); return chegar(); }
  onde = "buscando"; const usa = (n) => window.claude.use(n).catch(() => null); [banco, cofre] = await Promise.all([usa("db"), usa("assets")]);
  if (!banco) { onde = "aqui"; receber(lerLocal); chegar(); if (Object.keys(mudou).length) gravarLocal(); return refazPainel(); }
  let e1, e2; const tarde = setTimeout(() => { if (!lida) { onde = "demora"; refazPainel(); onde = "buscando"; } chegar(); }, 10000);
  const pronto = () => { if (e1 && e2 && !lida) { lida = true; clearTimeout(tarde); onde = "link"; chegar(); if (suja) guardar(); refazPainel(); } };
  const caiu = (e) => { clearTimeout(tarde); console.warn("personas", e?.code); if (!lida) { onde = "nada"; chegar(); refazPainel(); } };
  ouvirLink(); banco.doc("personas/estado").onSnapshot((s) => { if (!gravando && !suja && !s.metadata.hasPendingWrites) receber(() => { const d = s.exists ? s.data() : {}; escolha = { mapa: { ...limpo(d.mapa), ...(lida ? {} : mudou) }, sozinhos: !lida && mudouSoz ? escolha.sozinhos : d.sozinhos ?? PADRAO.mostrarSemAgente !== false }; }); else if (!lida && !s.metadata.fromCache && s.exists) { const d = s.data(); escolha.mapa = { ...limpo(d.mapa), ...mudou }; aplicar(); } if (!s.metadata.fromCache) { e1 = true; pronto(); } }, caiu);
  banco.collection("rostos").onSnapshot((q) => { receber(() => { const vem = q.docs.map((s) => ({ id: s.id, ...s.data() })).filter((d) => /^[\w-]+$/.test(d.asset || "")).sort((a, b) => (a.criado || 0) - (b.criado || 0)); vem.forEach((d) => { RETRATOS["u-" + d.id] ||= "/_blob/" + d.asset; }); const ids = new Set(vem.map((d) => d.id)); minhas = [...vem.map((d) => ({ id: d.id, nome: String(d.nome || "Sem nome"), asset: d.asset })), ...minhas.filter((m) => m.subindo && !ids.has(m.id))]; }); if (!q.metadata.fromCache) { e2 = true; pronto(); } }, caiu);
}

/* ---------- Trocar ---------- */
function aplicar(id) {
  if (!aberta) { distribuirRostos(); montar(); return; }
  if (sentados.length || pauta) encerrar(); toca = false; vez++; limpar(); distribuirRostos(); montar(); idx = PASSOS.length; if (id && !LUGAR[id]) id = ""; if (modo === "consumo") colunas(true); pintarAte(PASSOS.length); painel(); if (modo === "rede") conexoes(); destacar(id ? [id] : null); if (id) olhar(id); else if (!aberto) inteiro(); refazPainel(); mexe();
}
const olhar = (id) => { verPostos([id], { alto: 1.2 }); if (estreito()) meta.y -= meta.d * 0.12; };
const lembra = () => { pilha.push(copia(escolha)); if (pilha.length > 30) pilha.shift(); }, anota = (id, p) => { escolha.mapa[id] = p; mudou[id] = p; };
/** Dá a persona ao agente. Se outro agente a usava, os dois trocam de rosto. */
function dar(id, p) {
  const antes = E.rostos[id] ?? "", de = p ? usaP(p) : undefined; if (de === id || antes === p) return; lembra(); const o = de && pessoa(de); anota(id, p); let fim = "";
  if (o && (!o.novo || Object.hasOwn(escolha.mapa, de))) { anota(de, antes); fim = ` ${o.nome} ficou com ${antes ? nomeP(antes) : "as iniciais"}.`; }
  aplicar(id); $("ficha").scrollTop = 0; guardar(); avisar(`${pessoa(id).nome} agora usa ${p ? "a persona " + nomeP(p) : "as iniciais"}.${fim}`);
}
function trocarTudo(mapa, msg) { lembra(); for (const k in escolha.mapa) if (!(k in mapa)) delete escolha.mapa[k]; Object.assign(escolha.mapa, mapa); Object.assign(mudou, mapa); aplicar(); guardar(); avisar(msg); }
const ANTERIOR = () => Object.fromEntries([DONO, ...TODOS.filter((a) => !a.novo)].filter((a) => Object.hasOwn(RETRATOS, a.persona)).map((a) => [a.id, a.persona])), noAnterior = () => Object.entries(ANTERIOR()).every(([k, p]) => E.rostos[k] === p);

/* ---------- Telas ---------- */
function irPersonas(tela, id = "", p = "") { if (sentados.length || pauta) { encerrar(); painel(); } if (toca) { toca = false; vez++; limpar(); painel(); } aberto = "personas"; $("ficha").hidden = false; pv = { tela, id, p }; if (tela !== "envio") envio = null; arcos.clear(); destacar(id && LUGAR[id] ? [id] : null); if (id && LUGAR[id]) olhar(id); else inteiro(); mostrarFicha(telaP()); if (tela === "envio") desenhar(); }
function refazPainel() { if (aberto === "personas" && pv.tela !== "envio" && !$("ficha").hidden) { const s = $("ficha").scrollTop; mostrarFicha(telaP()); $("ficha").scrollTop = s; } }
const cara = (at, p, nome, linha, on) => `<button ${at}${on ? ' aria-pressed="true"' : ""}>${rosto(p, nome)}<span>${esc(nome).replace(/_/g, "_<wbr>")}</span>${linha ? `<small>${esc(linha)}</small>` : ""}</button>`;
const ondeFica = () => ({ link: "As trocas e os rostos enviados ficam guardados neste link, na sua conta. Em outro aparelho com a mesma conta, eles aparecem também.", buscando: "Buscando as trocas que você já guardou…", demora: "Ainda não consegui buscar o que você já guardou. Continuo tentando.", aqui: "As trocas e os rostos enviados ficam guardados só neste navegador. Para levar a outro aparelho, baixe suas personas e carregue lá.", nada: "Aqui não dá para guardar. As trocas valem até você fechar a página. Baixe suas personas para não perder." })[onde];
function telaP() {
  const volta = `<button class="volta" data-p="lista">${ICO(I.ant)}Personas</button>`, reais = TODOS.filter((a) => !a.novo), livres = Object.keys(RETRATOS).filter((p) => !usaP(p)), ordem = (a, b) => !!minha(b) - !!minha(a) || PROPRIAS.has(b) - PROPRIAS.has(a);
  if (pv.tela === "agente") {
    const a = pessoa(pv.id), at = E.rostos[a.id], uso = Object.entries(E.rostos).filter(([id, p]) => p && id !== a.id);
    return `${volta}<div class="quem">${rosto(at, a.nome)}<div><h2>${esc(a.nome)}</h2><p class="sub">${esc(a.cargo)}</p><p class="sub">Persona: ${esc(nomeP(at))}</p></div></div><div class="acoes"><button class="cheio" data-p="arquivo">${ICO(I.mais)}Enviar um rosto</button>${pilha.length ? '<button data-p="desfaz">Desfazer</button>' : ""}</div><h3>Livres</h3><div class="rostos">${livres.sort(ordem).map((p) => cara(`data-dar="${esc(p)}"`, p, nomeP(p))).join("")}${at ? cara('data-dar=""', "", a.nome, "Só as iniciais") : ""}</div><h3>Em uso <small>os dois trocam de rosto</small></h3><div class="rostos">${uso.map(([id, p]) => cara(`data-dar="${esc(p)}"`, p, nomeP(p), pessoa(id).novo ? "sem agente" : pessoa(id).nome)).join("")}</div>`;
  }
  if (pv.tela === "rosto") {
    const m = minha(pv.p), u = usaP(pv.p), o = u && pessoa(u); return `${volta}<div class="quem">${rosto(pv.p, nomeP(pv.p))}<div><h2>${esc(nomeP(pv.p))}</h2><p class="sub">${o ? (o.novo ? "Está no escritório, sem agente" : "É o rosto de " + esc(o.nome)) : "Livre"}</p></div></div>${m ? `<div class="acoes"><button data-p="apaga">${pv.certeza ? "Toque de novo para apagar" : "Apagar este rosto"}</button></div>` : ""}<h3>Dar este rosto a quem?</h3>${[DONO, ...reais].filter((a) => a.id !== u).map((a) => `<button class="linha" data-para="${esc(a.id)}">${rosto(E.rostos[a.id], a.nome)}<span><span class="n">${esc(a.nome)}</span><span class="sub">${esc(a.cargo)}</span></span></button>`).join("")}`;
  }
  if (pv.tela === "envio") {
    if (!envio) return `${volta}<h2>Preparando a foto…</h2>`; return `${volta}<h2>Ajuste o rosto</h2><p class="sub">Arraste para posicionar e use a barra para aproximar.</p><canvas id="corte" width="640" height="640" aria-label="Prévia do rosto"></canvas><label class="campo">Aproximar<input id="zoom" type="range" min="0" max="1000" step="1"></label><label class="marca-se"><input id="fundo" type="checkbox"${envio.sem ? " checked" : ""}${envio.estado === "pronto" ? "" : " disabled"}><span>Tirar o fundo<small id="estado"></small></span></label><label class="campo">Nome da persona<input id="nomep" type="text" maxlength="40" autocomplete="off" value="${esc(envio.nome)}"></label><label class="campo">Usar este rosto em<select id="parap"><option value="">Ninguém por enquanto</option>${[DONO, ...reais].map((a) => `<option value="${esc(a.id)}"${a.id === envio.para ? " selected" : ""}>${esc(a.nome)}</option>`).join("")}</select></label><div class="acoes"><button class="cheio" data-p="salva">Salvar rosto</button><button data-p="${pv.id ? "voltaag" : "lista"}">Cancelar</button></div>`;
  }
  const grade = (l) => `<div class="rostos">${l.map((a) => cara(`data-troca="${esc(a.id)}"`, E.rostos[a.id], a.nome, a.novo ? "" : nomeP(E.rostos[a.id]))).join("")}</div>`, soz = TODOS.filter((a) => a.novo && E.rostos[a.id] !== undefined);
  return `<h2>Personas</h2><p class="sub">Toque em um agente para trocar o rosto. O nome e a função continuam os dele.</p><div class="acoes"><button class="cheio" data-p="arquivo">${ICO(I.mais)}Enviar um rosto</button>${pilha.length ? '<button data-p="desfaz">Desfazer</button>' : ""}</div><h3>Agentes em produção</h3>${grade([DONO, ...reais])}${livres.length ? `<h3>Rostos livres</h3><div class="rostos">${livres.sort(ordem).map((p) => cara(`data-rosto="${esc(p)}"`, p, nomeP(p))).join("")}</div>` : ""}${PROPRIAS.size ? `<h3>Personagens sem agente</h3><label class="marca-se"><input type="checkbox" id="sozinhos"${escolha.sozinhos ? " checked" : ""}><span>Mostrar no escritório</span></label>${soz.length ? `<div class="rostos">${soz.map((a) => cara(`data-rosto="${esc(E.rostos[a.id])}"`, E.rostos[a.id], a.nome, a.cargo)).join("")}</div>` : ""}` : ""}<h3>Todos de uma vez</h3><div class="acoes">${Object.keys(ALOCA).length ? '<button data-p="sugere">Meus personagens nos agentes</button>' : ""}${noAnterior() ? "" : '<button data-p="anterior">Rostos da versão anterior</button>'}</div><h3>Guardar e levar</h3><p class="sub">${esc(ondeFica())}</p><div class="acoes"><button data-p="baixa">Baixar minhas personas</button><button data-p="carrega">Carregar arquivo</button></div>`;
}

/* ---------- Enviar foto: recorta o fundo no próprio aparelho, sem mandar a imagem para nenhum serviço ---------- */
const seletor = document.createElement("input"); seletor.type = "file"; seletor.accept = "image/jpeg,image/png,image/webp"; seletor.hidden = true; const seletorJ = document.createElement("input"); seletorJ.type = "file"; seletorJ.accept = "application/json,.json"; seletorJ.hidden = true; document.body.append(seletor, seletorJ);
const tinta = (l, a) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(l)); c.height = Math.max(1, Math.round(a)); return c; }, abreImg = (src) => new Promise((ok, ruim) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ruim; i.src = src; });
const script = (src) => new Promise((ok, ruim) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => ruim(new Error("sem " + src)); document.head.append(s); }); let motor = null;
const ligarMotor = () => (motor ||= (async () => { for (const d of ["recorte/", "../recorte/"]) try { return await Promise.all([script(d + "motor.js"), script(d + "modelo.js")]); } catch {} throw new Error("sem recorte"); })().then(() => window.RECORTE.abrir()).catch((e) => { motor = null; throw e; }));
/** Já tem transparência de verdade? Então a imagem já veio recortada. */
function vazada(c) { const m = tinta(64, 64), g = m.getContext("2d"); g.drawImage(c, 0, 0, 64, 64); const d = g.getImageData(0, 0, 64, 64).data; let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] < 40; return n > 200; }
async function semFundo(c) {
  const mascara = await ligarMotor(), p = tinta(320, 320), g = p.getContext("2d", { willReadFrequently: true }); g.drawImage(c, 0, 0, 320, 320); const q = g.getImageData(0, 0, 320, 320), m = await mascara(q.data); let n = 0; for (let i = 0; i < m.length; i++) { const v = Math.max(0, Math.min(255, m[i] * 1.5 - 40)); q.data[i * 4 + 3] = v; n += v > 127; } if (n < 2500) throw new Error("pessoa não encontrada");
  g.putImageData(q, 0, 0); const o = tinta(c.width, c.height), k = o.getContext("2d"); k.imageSmoothingQuality = "high"; k.drawImage(p, 0, 0, o.width, o.height); k.globalCompositeOperation = "source-in"; k.drawImage(c, 0, 0); return o;
}
/** Enquadra como os outros retratos: topo da cabeça perto da borda de cima, pessoa no centro. */
function enquadre(c, corte) {
  if (!corte) { const l = Math.min(c.width, c.height); return { l, x: (c.width - l) / 2, y: Math.max(0, (c.height - l) * 0.2) }; }
  const n = 160, p = tinta(n, n), g = p.getContext("2d"); g.drawImage(c, 0, 0, n, n); const d = g.getImageData(0, 0, n, n).data, larg = []; let topo = -1, base = 0; for (let y = 0; y < n; y++) { let a = 0, s = 0; for (let x = 0; x < n; x++) if (d[(y * n + x) * 4 + 3] > 110) { a++; s += x; } larg.push([a, a ? s / a : 0]); if (a > 2) { if (topo < 0) topo = y; base = y; } } if (topo < 0) return enquadre(c, false);
  const h = ((base + 1 - topo) / n) * c.height, faixa = larg.slice(topo, topo + Math.max(3, Math.round((base - topo) * 0.22))), cx = (faixa.reduce((s, [a, m]) => s + a * m, 0) / Math.max(1, faixa.reduce((s, [a]) => s + a, 0)) / n) * c.width, cab = (Math.max(...larg.slice(topo, topo + Math.max(3, Math.round((base - topo) * 0.12))).map((v) => v[0])) / n) * c.width, l = Math.min(h * 1.02, Math.max(cab * 3.4, h * 0.3)); return { l, x: cx - l / 2, y: (topo / n) * c.height - l * 0.02 };
}
async function receberFoto(f, para) {
  if (!f) return; irPersonas("envio", para); const url = URL.createObjectURL(f); let i; try { i = await abreImg(url); } catch { URL.revokeObjectURL(url); avisar("Não consegui abrir essa imagem. Tente uma foto em JPG ou PNG."); return irPersonas(para ? "agente" : "lista", para); }
  const e = Math.min(1, 1200 / Math.max(i.naturalWidth, i.naturalHeight)), c = tinta(i.naturalWidth * e, i.naturalHeight * e); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(url); const v = vazada(c);
  const eu = (envio = { foto: c, corte: v ? c : null, sem: v, estado: v ? "pronto" : "indo", nome: f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/^(img|image|foto|photo|dsc|pxl|whatsapp).*/i, "").trim().slice(0, 40), para, q: enquadre(c, v) }); mostrarFicha(telaP()); desenhar(); if (v) return estado("A imagem já veio sem fundo"); estado("Recortando no seu aparelho. Na primeira vez leva alguns segundos…"); await espera(60);
  try { eu.corte = await semFundo(c); if (envio !== eu) return; eu.sem = true; eu.estado = "pronto"; eu.q = enquadre(eu.corte, true); $("fundo").disabled = false; $("fundo").checked = true; estado("Feito no seu aparelho"); } catch (x) { console.warn("recorte", x?.message || x); if (envio !== eu) return; eu.estado = "sem"; estado(/não encontrada/.test(x?.message) ? "Não achei uma pessoa na foto. O rosto fica em um círculo" : "O recorte não abriu aqui. O rosto fica em um círculo"); } desenhar();
}
const estado = (t) => { const e = $("estado"); if (e) e.textContent = t; }, faixaZ = () => { const m = Math.max(envio.foto.width, envio.foto.height); return [m * 1.4, m * 0.12]; };
function pintarCorte(g, n) { const e = envio, c = e.sem && e.corte ? e.corte : e.foto, k = n / e.q.l; g.clearRect(0, 0, n, n); g.save(); g.imageSmoothingQuality = "high"; if (!(e.sem && e.corte)) { g.beginPath(); g.arc(n / 2, n / 2, n * 0.47, 0, 7); g.clip(); g.fillStyle = "#0E5468"; g.fillRect(0, 0, n, n); } g.drawImage(c, -e.q.x * k, -e.q.y * k, c.width * k, c.height * k); g.restore(); }
function desenhar() { const c = $("corte"); if (!c || !envio) return; pintarCorte(c.getContext("2d"), c.width); const [a, b] = faixaZ(); $("zoom").value = Math.round((1000 * Math.log(a / envio.q.l)) / Math.log(a / b)); }
function aproxima(l) { const [a, b] = faixaZ(), q = envio.q, n = T.MathUtils.clamp(l, b, a), cx = q.x + q.l / 2, cy = q.y + q.l / 2; envio.q = { l: n, x: cx - n / 2, y: cy - n / 2 }; }
const toques = new Map(); let abre2 = 0;
$("miolo").addEventListener("pointerdown", (e) => { if (e.target.id !== "corte") return; e.target.setPointerCapture(e.pointerId); toques.set(e.pointerId, [e.clientX, e.clientY]); abre2 = 0; });
$("miolo").addEventListener("pointermove", (e) => { const t = toques.get(e.pointerId); if (!t || !envio) return; const k = envio.q.l / e.target.clientWidth, n = toques.size; envio.q.x -= ((e.clientX - t[0]) * k) / n; envio.q.y -= ((e.clientY - t[1]) * k) / n; toques.set(e.pointerId, [e.clientX, e.clientY]); if (n === 2) { const [a, b] = [...toques.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (abre2 && d) aproxima((envio.q.l * abre2) / d); abre2 = d; } desenhar(); });
for (const n of ["pointerup", "pointercancel"]) $("miolo").addEventListener(n, (e) => toques.delete(e.pointerId));
$("miolo").addEventListener("input", (e) => { const t = e.target; if (!envio) return; if (t.id === "zoom") { const [a, b] = faixaZ(); aproxima(a * Math.pow(b / a, t.value / 1000)); pintarCorte($("corte").getContext("2d"), 640); } else if (t.id === "nomep") envio.nome = t.value; else if (t.id === "parap") envio.para = t.value; });
$("miolo").addEventListener("change", (e) => { if (e.target.id === "fundo" && envio) { envio.sem = e.target.checked; envio.q = enquadre(envio.sem ? envio.corte : envio.foto, envio.sem); desenhar(); } if (e.target.id === "sozinhos") { lembra(); escolha.sozinhos = e.target.checked; mudouSoz = true; aplicar(); guardar(); } });
/** Guarda um rosto novo na galeria. No claude.ai a imagem sobe para o próprio link; fora dele, fica no navegador. */
async function novoRosto(nome, dado, id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7)) {
  const m = { id, nome }; RETRATOS["u-" + id] = dado; minhas.push(m); if (onde === "aqui") { if (!gravarLocal()) avisar("O navegador ficou sem espaço para guardar este rosto. Baixe suas personas para não perder."); return "u-" + id; }
  if (onde === "nada" || onde === "demora") return "u-" + id; m.subindo = true;
  m.fim = (async () => { try { if (!cofre) throw { code: "sem cofre" }; const [, tipo, b] = dado.match(/^data:([^;]+);base64,(.+)$/), r = await cofre.upload(new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], { type: tipo })); m.asset = r.id; await banco.doc("rostos/" + id).set({ nome, asset: r.id, criado: Date.now() }); } catch (e) { m.falhou = true; seFalhou(e); } delete m.fim; if (!m.falhou) delete m.subindo; })(); return "u-" + id;
}
async function salvarRosto() { const e = envio, c = tinta(420, 420); pintarCorte(c.getContext("2d"), 420); let dado = c.toDataURL("image/webp", 0.86); if (!dado.startsWith("data:image/webp")) dado = c.toDataURL("image/png"); const nome = (e.nome || "").trim() || "Rosto " + (minhas.length + 1), p = await novoRosto(nome, dado); envio = null; if (e.para) { pv = { tela: "agente", id: e.para, p: "" }; dar(e.para, p); } else { irPersonas("rosto", "", p); avisar(`${nome} entrou na galeria. Escolha quem vai usar.`); } }
async function apagarRosto(p) { const m = minha(p); if (!m) return; minhas = minhas.filter((x) => x !== m); pilha.length = 0; for (const k in escolha.mapa) if (escolha.mapa[k] === p) { delete escolha.mapa[k]; delete mudou[k]; } delete RETRATOS[p]; delete TEX[p]; pv = { tela: "lista", id: "", p: "" }; aplicar(); guardar(); avisar(m.nome + " saiu da galeria."); if (onde === "link") try { await m.fim; await banco.doc("rostos/" + m.id).delete(); if (m.asset) await cofre?.delete(m.asset); } catch (e) { seFalhou(e); } }

/* ---------- Levar para outro aparelho ou para a pasta personas do zip ---------- */
async function comoDado(src) { if (src.startsWith("data:")) return src; const i = await abreImg(src), c = tinta(i.naturalWidth, i.naturalHeight); c.getContext("2d").drawImage(i, 0, 0); const d = c.toDataURL("image/webp", 0.9); return d.startsWith("data:image/webp") ? d : c.toDataURL("image/png"); }
async function baixar() {
  const d = { tipo: "personas-do-escritorio", alocacao: Object.fromEntries([DONO, ...TODOS].filter((a) => E.rostos[a.id] !== undefined && (!a.novo || Object.hasOwn(escolha.mapa, a.id))).map((a) => [a.nome, E.rostos[a.id]])), mostrarSemAgente: escolha.sozinhos, minhas: [] };
  for (const m of minhas) try { d.minhas.push({ id: m.id, nome: m.nome, img: await comoDado(RETRATOS["u-" + m.id]) }); } catch {} const t = JSON.stringify(d, null, 1), nome = "minhas-personas.json";
  if (window.claude?.use) { const s = await window.claude.use("downloads").catch(() => null); if (!s) return avisar("Este navegador não deixou baixar daqui."); try { await s.save({ filename: nome, data: new Blob([t], { type: "application/json" }) }); } catch { avisar("O arquivo não foi baixado."); } return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "application/json" })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function carregar(f) {
  let d; try { d = JSON.parse(await f.text()); if (d.tipo !== "personas-do-escritorio") throw 0; } catch { return avisar("Este arquivo não é de personas do escritório."); } let n = 0;
  for (const m of Array.isArray(d.minhas) ? d.minhas : []) if (m && LOCAL_OK.test(m.img)) { const id = String(m.id).replace(/[^\w-]/g, "").slice(0, 40); if (!id) continue; if (!minha("u-" + id)) { await novoRosto(String(m.nome || "Sem nome").slice(0, 40), m.img, id); n++; } }
  const mapa = {}; for (const [nome, p] of Object.entries(d.alocacao || {})) { const a = [DONO, ...TODOS].find((x) => igual(x.nome, nome)); if (a && typeof p === "string" && (p === "" || Object.hasOwn(RETRATOS, p))) mapa[a.id] = p; } escolha.sozinhos = d.mostrarSemAgente !== false; mudouSoz = true; trocarTudo(mapa, `Personas carregadas${n ? ", com " + plural(n, "rosto novo", "rostos novos") : ""}.`);
}
seletor.onchange = () => { const f = seletor.files[0]; seletor.value = ""; receberFoto(f, pv.tela === "agente" ? pv.id : ""); }; seletorJ.onchange = () => { const f = seletorJ.files[0]; seletorJ.value = ""; if (f) carregar(f); };
$("miolo").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || aberto !== "personas") return; const d = b.dataset; if (d.dar !== undefined) dar(pv.id, d.dar); else if (d.rosto) irPersonas("rosto", "", d.rosto); else if (d.para) { const p = pv.p; pv = { tela: "agente", id: d.para, p: "" }; dar(d.para, p); }
  else if (d.p) ({ lista: () => irPersonas("lista"), voltaag: () => irPersonas("agente", pv.id), arquivo: () => seletor.click(), desfaz: () => { const x = pilha.pop(); if (!x) return; for (const k of new Set([...Object.keys(x.mapa), ...Object.keys(escolha.mapa)])) mudou[k] = x.mapa[k]; for (const k in mudou) if (mudou[k] === undefined) delete mudou[k]; escolha = x; aplicar(pv.tela === "agente" ? pv.id : ""); guardar(); avisar("Troca desfeita."); }, salva: salvarRosto, apaga: () => { if (pv.certeza) apagarRosto(pv.p); else { pv.certeza = true; refazPainel(); } }, sugere: () => trocarTudo({}, "Seus personagens agora são os rostos dos agentes."), anterior: () => trocarTudo(ANTERIOR(), "Voltaram os rostos da versão anterior."), baixa: baixar, carrega: () => seletorJ.click() })[d.p]?.();
});
$("abrePersonas").innerHTML = ICO(I.persona); $("abrePersonas").onclick = () => irPersonas("lista");
/* Fotos novas postas na pasta personas/novas: o recorte acontece aqui, na abertura */
async function recortarNovas() { for (const p of PRECISA) if (RETRATOS[p]) try { const i = await abreImg(RETRATOS[p]), e = Math.min(1, 1200 / Math.max(i.naturalWidth, i.naturalHeight)), c = tinta(i.naturalWidth * e, i.naturalHeight * e); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); let f = vazada(c) ? c : null; if (!f) try { f = await semFundo(c); } catch {} const antes = envio; envio = { foto: c, corte: f, sem: !!f, q: enquadre(f || c, !!f) }; const o = tinta(420, 420); pintarCorte(o.getContext("2d"), 420); envio = antes; RETRATOS[p] = o.toDataURL("image/png"); delete TEX[p]; aplicar(); } catch {} }
ligar(); if (PRECISA.length) chegou.then(() => espera(1500)).then(recortarNovas);

/* ---------- TV: o resumo do escritório, em tela cheia ---------- */
const TV_C = new T.Vector3(0, 2.14, MZ); let tvAntes = null;
function telaTVfiltro() {
  const ids = doFiltro(), g = AG.filter((a) => ids.has(a.id)), c = ORD.filter((a) => ids.has(a.id)), v = c.reduce((x, a) => x + a.custo, 0), pts = PTS.filter((p) => dele(p.agente)), vs = vezes.filter((x) => dele(x.rotina.agente) && x.estado !== "depois"), ev = E.eventos.filter(evDele).slice(0, 8), px = proximas(E, Math.max(BASE, Date.now()), 7 * DIA).filter((x) => !x.rotina.ate && dele(x.rotina.agente)).slice(0, 4), a = so.t === "ag" ? g[0] : null, quando = (t) => (t ? (t >= ZERO ? hora(t) : dia(t)) : "");
  return `<div class="tvm"><header><div class="quem">${a ? rosto(E.rostos[a.id], a.nome) : ""}<div><h2>${esc(so.nome)}</h2><p>${a ? esc(a.cargo) + ", " + esc(equipeDe(a)) : plural(g.length, "agente", "agentes")}. ${rotulo()}</p></div></div><button id="fechaTV" aria-label="Fechar">${ICO(I.x)}</button></header><div class="tvfiltra"><button class="tvc oco" data-tv="busca">${ICO(I.lupa)}Trocar agente</button><button class="tvc oco" data-tv="limpa">${ICO(I.x)}Ver o escritório todo</button></div><div class="tvg">
<section class="tvh"><h3>Consumo do ciclo</h3><strong>${c.length ? din(v) : "Sem consumo"}</strong><p>${c.length ? `${pct(v / SOMA)} do total do escritório${a ? `, ${ORD.indexOf(a) + 1}º entre ${ORD.length} agentes` : ""}` : "Nada registrado neste ciclo"}</p>${a ? "" : c.slice(0, 6).map((x) => `<button class="tvb" data-tvag="${esc(x.id)}"><span>${esc(x.nome)}</span><b>${din(x.custo)}</b><i><i style="width:${Math.max(1.5, (x.custo / (c[0].custo || 1)) * 100).toFixed(1)}%"></i></i></button>`).join("")}</section>
<section class="tvlarga"><h3>Últimos registros</h3>${ev.map((x) => `<div class="tvl"><em>${quando(x.quando)}</em><b>${esc(x.texto)}</b><span>${esc(x.agente)} para ${esc(nomeDe(destino(x.para)))}</span></div>`).join("") || "<p>Nenhum registro.</p>"}</section>
<section class="${pts.length ? "tva" : ""}"><h3>${pts.length ? plural(pts.length, "ponto pede você", "pontos pedem você") : "Nada depende de você"}</h3>${pts.slice(0, 4).map((p) => `<div class="tvl"><b>${esc(p.titulo)}</b><span>${esc(p.agente)}</span></div>`).join("")}</section>
<section><h3>Rotinas de ${dia(BASE)}</h3>${vs.map((x) => `<div class="tvl"><em>${hora(x.quando)}</em><b>${esc(x.rotina.nome)}</b><span>${x.estado === "feita" ? "Deixou registro" : "Sem registro"}</span></div>`).join("") || "<p>Nenhuma rotina no dia.</p>"}</section>
<section><h3>O que vem a seguir</h3>${px.map((x) => `<div class="tvl"><em>${hora(x.quando)}</em><b>${esc(x.rotina.nome)}</b><span>${nomeDoDia(x.quando, Date.now())}, ${esc(x.rotina.agente)}</span></div>`).join("") || "<p>Nenhuma rotina nos próximos 7 dias.</p>"}</section>
</div>${a ? `<footer><button class="tvc" data-tvag="${esc(a.id)}">Abrir a ficha</button></footer>` : ""}</div>`;
}
function telaTV() {
  if (so) return telaTVfiltro();
  const bar = (n, v, m, tx, at = "") => `<${at ? "button" : "div"} class="tvb" ${at}><span>${esc(n)}</span><b>${tx}</b><i><i style="width:${Math.max(1.5, (v / m) * 100).toFixed(1)}%"></i></i></${at ? "button" : "div"}>`, falhas = vezes.filter((v) => v.estado === "sem registro"), top = ORD.filter((a) => a.custo > 0).slice(0, 5), prox = proximas(E, Math.max(BASE, Date.now()), 2 * DIA).filter((v) => !v.rotina.ate).slice(0, 4), ult = [...PASSOS].reverse().filter((p) => !p.falta).slice(0, 4), m = Math.max(ritmo7 || 0, ritmoAntes || 0, 0.01), eqs = EQUIPES.map((q) => ({ n: q.nome, v: q.time.reduce((s, a) => s + a.custo, 0) })).filter((q) => q.v > 0).sort((a, b) => b.v - a.v).slice(0, 5);
  return `<div class="tvm"><header><div><h2>Resumo do escritório</h2><p>${rotulo()}${Date.now() - BASE > 12 * 36e5 ? ". Peça uma atualização para ver o dia de hoje" : ""}</p></div><button id="fechaTV" aria-label="Fechar">${ICO(I.x)}</button></header><div class="tvfiltra"><button class="tvc oco" data-tv="busca">${ICO(I.lupa)}Filtrar por agente</button></div><div class="tvg">
<section class="tvh"><h3>Consumo do ciclo</h3><strong>${din(C.total)}</strong><p>${[diasAte ? `Média de ${din(C.total / diasAte)} por dia` : "", PROJ ? `projeção de ${din(PROJ)} até ${dia(C.fim)}` : ""].filter(Boolean).join(", ")}</p>${ritmo7 && ritmoAntes ? bar("Por dia, antes", ritmoAntes, m, din(ritmoAntes)) + bar("Por dia, últimos 7 dias", ritmo7, m, din(ritmo7)) : ""}</section>
<section class="${PTS.length ? "tva" : ""}"><h3>${PTS.length ? plural(PTS.length, "ponto pede você", "pontos pedem você") : "Nada depende de você"}</h3>${PTS.slice(0, 4).map((p) => `<div class="tvl"><b>${esc(p.titulo)}</b><span>${esc(p.agente)}</span></div>`).join("")}${PTS.length ? '<button class="tvc" data-tv="pontos">Conferir agora</button>' : ""}</section>
<section><h3>Rotinas de ${dia(BASE)}</h3><strong class="med">${feitas} de ${devidas}</strong><p>deixaram registro</p><div class="tvs">${vezes.filter((v) => v.estado !== "depois").map((v) => `<i class="${v.estado === "feita" ? "" : "nao"}"></i>`).join("")}</div>${falhas.map((v) => `<p>Faltou: ${esc(v.rotina.nome)}, das ${esc(v.rotina.horas[0])}</p>`).join("")}</section>
<section><h3>Quem mais consumiu</h3>${top.map((a) => bar(a.nome, a.custo, top[0].custo, din(a.custo), `data-tvag="${esc(a.id)}"`)).join("") || "<p>Sem consumo registrado.</p>"}</section>
<section><h3>Consumo por equipe</h3>${eqs.map((q) => bar(q.n, q.v, eqs[0].v, pct(q.v / SOMA))).join("") || "<p>Sem consumo registrado.</p>"}</section>
<section><h3>Últimos registros</h3>${ult.map((p) => `<div class="tvl"><em>${hora(p.quando)}</em><b>${esc(p.texto)}</b><span>${esc(p.quem)}</span></div>`).join("") || "<p>Nada registrado no dia.</p>"}</section>
<section><h3>O que vem a seguir</h3>${prox.map((v) => `<div class="tvl"><em>${hora(v.quando)}</em><b>${esc(v.rotina.nome)}</b><span>${nomeDoDia(v.quando, Date.now())}, ${esc(v.rotina.agente)}</span></div>`).join("") || "<p>Nenhuma rotina nos próximos dois dias.</p>"}</section>
</div><footer><button class="tvc" data-tv="consumo">Ver consumo completo</button><button class="tvc oco" data-tv="copiar">${ICO(I.copia)}Copiar resumo</button></footer></div>`;
}
function abrirTV() { if (toca) { toca = false; vez++; limpar(); painel(); } tvAntes = document.activeElement; $("tv").innerHTML = telaTV(); $("tv").hidden = false; $("tv").focus({ preventScroll: true }); }
function fecharTV() { $("tv").hidden = true; tvAntes?.focus?.({ preventScroll: true }); }
$("tv").onclick = (e) => { if (e.target === $("tv") || e.target.closest("#fechaTV")) return fecharTV(); const b = e.target.closest("button"); if (!b) return; if (b.dataset.tv === "copiar") return copiar(resumo()); if (b.dataset.tv === "limpa") { fecharTV(); filtrar(null); return abrirTV(); } fecharTV(); if (b.dataset.tv === "busca") { abrirBusca(); voltaTV = true; return; } if (b.dataset.tvag) abrir(b.dataset.tvag); else if (b.dataset.tv === "consumo") trocarAba("consumo"); else { extra = "pontos"; trocarAba("acoes", true); } };
const pintarBotaoTV = () => ($("abreTV").innerHTML = `${ICO(I.tv)}<span>Resumo</span>${PTS.length ? `<b aria-label="${plural(PTS.length, "ponto para conferir", "pontos para conferir")}">${PTS.length}</b>` : ""}`); pintarBotaoTV(); $("abreTV").onclick = abrirTV;

/* ---------- Colunas da tela grande ---------- */
function colunasDosLados() {
  if (modo === "vivo") return colunasVivo();
  const pts = PTS.filter((p) => dele(p.agente)), lin = (at, h, t, s) => `<button class="linha" ${at}>${h ? `<span class="h">${h}</span>` : ""}<span><span class="n">${esc(t)}</span><span class="sub">${esc(s)}</span></span></button>`, px = proximas(E, Math.max(BASE, Date.now()), 2 * DIA).filter((v) => !v.rotina.ate && dele(v.rotina.agente)).slice(0, L < 1760 ? 3 : A > 1200 ? 6 : 4), id = (n) => { const a = achar(n); return a ? `data-ver="${esc(a.id)}"` : ""; }, top = ORD.filter((a) => a.custo > 0 && dele(a.nome)), m = Math.max(ritmo7 || 0, ritmoAntes || 0, 0.01), eqs = EQUIPES.map((q) => ({ n: q.nome, v: q.time.reduce((x, a) => x + a.custo, 0) })).filter((q) => q.v > 0).sort((a, b) => b.v - a.v);
  const nada = (t) => `<p class="sub">${t}</p>`, ult = so ? E.eventos.filter(evDele).slice(0, A > 1200 ? 12 : 8).map((x) => ({ de: achar(x.agente)?.id || "", quando: x.quando, texto: x.texto, quem: x.agente })) : [...PASSOS].reverse().filter((p) => !p.falta).slice(0, A > 1200 ? 8 : 5), quandoFoi = (t) => (t ? (t >= ZERO ? hora(t) : dia(t)) : ""), regs = ult.map((p) => lin(`data-ver="${esc(p.de)}"`, quandoFoi(p.quando), p.texto, p.quem)).join("") || nada(so ? "Nenhum registro." : "Nada registrado no dia.");
  $("lado1").innerHTML = `${etiquetaFiltro()}<h3>${pts.length ? "Precisa de você" : "Nada depende de você"}${pts.length ? ` <i>${pts.length}</i>` : ""}</h3>${pts.slice(0, 3).map((p) => lin(id(p.agente), "", p.titulo, p.agente)).join("")}<h3>O que vem a seguir</h3>${px.map((v) => lin(id(v.rotina.agente), hora(v.quando), v.rotina.nome, nomeDoDia(v.quando, Date.now()) + ", " + v.rotina.agente)).join("") || nada("Nenhuma rotina nos próximos dois dias.")}<div class="so1"><h3>${so ? "Consumo no ciclo" : "Quem mais consumiu"}</h3>${top.slice(0, 5).map((a) => barraAg(a, a.custo, SOMA, `data-ver="${esc(a.id)}"`)).join("") || nada("Sem consumo registrado.")}</div><div class="${so ? "" : "so2"}"><h3>Últimos registros</h3>${regs}</div>`;
  if (so) { const v = top.reduce((x, a) => x + a.custo, 0), li = LIGA.filter((l) => l.tipo === "troca" && noFiltro(l)).sort((a, b) => b.n - a.n).slice(0, 8); $("lado2").innerHTML = `<h3>Consumo no ciclo</h3><div class="num"><div><b>${top.length ? din(v) : "Sem consumo"}</b><span>${top.length ? pct(v / SOMA) + " do total" : "registrado"}</span></div>${so.t === "ag" && top.length ? `<div><b>${ORD.indexOf(top[0]) + 1}º</b><span>entre ${ORD.length} agentes</span></div>` : ""}</div>${top.slice(0, 8).map((a) => barraAg(a, a.custo, SOMA, `data-ver="${esc(a.id)}"`)).join("")}<h3>Conversas</h3>${li.map((l) => lin(`data-ver="${esc(l.de)}"`, "", `${LUGAR[l.de]?.nome || ""} para ${nomeDe(l.para)}`, plural(l.n, "troca registrada", "trocas registradas"))).join("") || nada("Nenhuma troca registrada.")}`; return; }
  $("lado2").innerHTML = `<h3>Consumo</h3><div class="num">${PROJ ? `<div><b>${din(PROJ)}</b><span>projeção até ${dia(C.fim)}</span></div>` : ""}${C.sete ? `<div><b>${din(C.sete)}</b><span>últimos 7 dias</span></div>` : ""}</div>${ritmo7 && ritmoAntes ? `<div class="compara"><div><span>Por dia, antes</span><span class="nivel"><i style="width:${(ritmoAntes / m) * 100}%"></i></span><b>${din(ritmoAntes)}</b></div><div class="forte"><span>Por dia, 7 dias</span><span class="nivel"><i style="width:${(ritmo7 / m) * 100}%"></i></span><b>${din(ritmo7)}</b></div></div>` : ""}<h3>Quem mais consumiu</h3>${top.slice(0, 6).map((a) => barraAg(a, a.custo, SOMA, `data-ver="${esc(a.id)}"`)).join("") || nada("Sem consumo registrado.")}<h3>Por equipe</h3>${eqs.map((q) => `<div class="gasto"><span class="n">${esc(q.n)}</span><b>${pct(q.v / SOMA)}</b><span class="nivel"><i style="width:${(q.v / eqs[0].v) * 100}%"></i></span></div>`).join("") || nada("Sem consumo registrado.")}`;
}
for (const k of ["lado1", "lado2"]) $(k).onclick = (e) => { if (e.target.closest("[data-limpa]")) return filtrar(null); const b = e.target.closest("[data-ver]"); if (b?.dataset.ver) abrir(b.dataset.ver); };
colunasDosLados();
/* ================================================================== */
/* BUSCA: acha um agente ou uma equipe e filtra custos e registros     */
/* ================================================================== */
const plano = (s) => liso(s).replace(/[_·.,/()-]+/g, " ").replace(/\s+/g, " ").trim(), naBusca = () => !$("sugere").hidden; let achados = [], naLista = -1, voltaTV = false;
/** Primeiro quem começa pelo que foi digitado, depois quem tem no nome, na função ou na equipe. */
function procurar(q) {
  const ts = plano(q).split(" ").filter(Boolean), serve = (s) => ts.every((t) => s.includes(t)), nota = (n) => (n.startsWith(ts[0] || "") ? 0 : n.split(" ").some((w) => w.startsWith(ts[0])) ? 1 : serve(n) ? 2 : 3);
  const eq = ts.length ? EQUIPES.filter((e) => serve(plano(e.nome))).map((e) => ({ t: "eq", nome: e.nome, time: e.time })) : [];
  const ag = AG.map((a) => ({ t: "ag", a, id: a.id, nome: a.nome, n: plano(a.nome) })).filter((x) => serve(x.n + " " + plano(x.a.cargo + " " + equipeDe(x.a)))).sort((x, y) => (ts.length ? nota(x.n) - nota(y.n) : 0) || !!x.a.novo - !!y.a.novo || x.nome.localeCompare(y.nome, "pt-BR"));
  return ag.length && ts.length && nota(ag[0].n) < 3 ? [...ag, ...eq] : [...eq, ...ag];
}
const ultimoDe = (a) => (a.ultima ? (a.ultima >= ZERO ? hora(a.ultima) : dia(a.ultima)) : "");
function sugerir() {
  const q = $("procura").value, digitou = !!q.trim() && !(so && q === so.nome); achados = procurar(digitou ? q : ""); naLista = digitou && achados.length ? 0 : -1;
  $("sugere").innerHTML = achados.map((x, i) => `<div role="option" id="op${i}" data-i="${i}" aria-selected="${i === naLista}">${x.t === "eq" ? `<span class="rosto eqp">${ICO(I.gente)}</span><span><b>${esc(x.nome)}</b><small>Equipe, ${plural(x.time.length, "agente", "agentes")}</small></span><span class="v">Filtrar</span>` : `${rosto(E.rostos[x.id], x.nome)}<span><b>${esc(x.nome)}</b><small>${esc(x.a.cargo || equipeDe(x.a))}</small></span><span class="v">${x.a.novo ? "Sem agente" : `${x.a.temCusto ? din(x.a.custo) : ""}<small>${ultimoDe(x.a)}</small>`}</span>`}</div>`).join("") || `<p class="sub">Nenhum agente com “${esc(q.trim())}”. Tente parte do nome, a função ou a equipe.</p>`;
  $("sugere").hidden = false; document.body.classList.add("buscando"); $("procura").setAttribute("aria-expanded", "true"); marcar(); $("sugere").scrollTop = 0; $("tiraBusca").hidden = !q;
  destacar(digitou && achados.length ? [...new Set(achados.flatMap((x) => (x.t === "eq" ? x.time.map((a) => a.id) : [x.id])))] : null);
}
function marcar() { [...$("sugere").children].forEach((e, i) => e.setAttribute("aria-selected", i === naLista)); const e = $("op" + naLista); if (e) { $("procura").setAttribute("aria-activedescendant", e.id); e.scrollIntoView({ block: "nearest" }); } else $("procura").removeAttribute("aria-activedescendant"); }
function abrirBusca() { if (toca) { toca = false; vez++; limpar(); painel(); } if (sentados.length || pauta) { encerrar(); painel(); inteiro(); } document.body.classList.add("buscando"); $("procura").focus({ preventScroll: true }); $("procura").select(); sugerir(); }
function fecharBusca(volta = true) { if (!naBusca() && !document.body.classList.contains("buscando")) return; $("sugere").hidden = true; document.body.classList.remove("buscando"); $("procura").setAttribute("aria-expanded", "false"); $("procura").removeAttribute("aria-activedescendant"); $("procura").value = so ? so.nome : ""; $("tiraBusca").hidden = !so; $("abreBusca").classList.toggle("ativo", !!so); if (volta) { if (aberto && LUGAR[aberto]) destacar([aberto]); else destacar(null); } }
/** Liga ou tira o filtro. Colunas, painel de baixo, conexões e Resumo passam a mostrar só o que é dele. */
function filtrar(x) {
  const tv = voltaTV; voltaTV = false; so = x ? { t: x.t, id: x.id, nome: x.nome } : null; fecharBusca(false); $("procura").value = so ? so.nome : ""; $("tiraBusca").hidden = !so; $("abreBusca").classList.toggle("ativo", !!so); $("procura").blur();
  toca = false; vez++; limpar(); idx = PASSOS.length; pintarAte(idx); eqConsumo = ""; colunasDosLados(); painel(); if (modo === "rede") conexoes();
  if (tv) { fecharFicha(); destacar(null); return abrirTV(); }
  if (so?.t === "ag") abrir(so.id); else { fecharFicha(); if (modo === "rede") conexoes(); else destacar(null); if (so) verPostos([...doFiltro()], { alto: 1.6 }); else inteiro(); }
}
$("abreBusca").innerHTML = ICO(I.lupa); $("iconeBusca").innerHTML = ICO(I.lupa); $("tiraBusca").innerHTML = ICO(I.x); $("abreBusca").onclick = abrirBusca;
$("procura").onfocus = () => { if (!naBusca()) abrirBusca(); }; $("procura").oninput = sugerir;
$("procura").onkeydown = (e) => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!naBusca()) return sugerir(); const n = achados.length; if (n) { naLista = e.key === "ArrowDown" ? (naLista + 1) % n : (naLista <= 0 ? n : naLista) - 1; marcar(); } }
  else if (e.key === "Enter") { e.preventDefault(); if (naBusca() && achados[naLista]) filtrar(achados[naLista]); } else if (e.key === "Escape") { e.stopPropagation(); voltaTV = false; fecharBusca(); $("procura").blur(); } else if (e.key === "Tab") { voltaTV = false; fecharBusca(); }
};
$("sugere").onpointerdown = (e) => { if (e.pointerType === "mouse") e.preventDefault(); }; $("sugere").onclick = (e) => { const o = e.target.closest("[data-i]"); if (o) filtrar(achados[+o.dataset.i]); };
$("tiraBusca").onclick = () => { if (so) filtrar(null); else { voltaTV = false; fecharBusca(); } };
addEventListener("pointerdown", (e) => { if (document.body.classList.contains("buscando") && !e.target.closest("#caixa")) { voltaTV = false; fecharBusca(); $("procura").blur(); } }, true);
addEventListener("keydown", (e) => { if ((e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) || (e.key === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); if (!$("tv").hidden) fecharTV(); abrirBusca(); } });
/* ================================================================== */
/* AO VIVO: recebe dados novos, mostra o que mudou e avisa dos alertas */
/* ================================================================== */
/* Regra da casa: "Ao vivo" só aparece quando a fonte está ligada e os dados são recentes. Retrato antigo diz a data. Simulação diz que é simulação. */
const CFG = { fonte: "", arquivo: "", cadaSegundos: 60, validadeMinutos: 75, pedido: "", ...(DADOS.aoVivo || {}) };
let chegouUma = false, mexeuV = false; for (const n of ["pointerdown", "keydown", "wheel"]) addEventListener(n, () => (mexeuV = true), { once: true, capture: true });
let real = DADOS, fila = [], tocandoFila = false, agoraEv = null, pendente = null, som = false, ultimoPlano = 0, plano_ = -1, chegadas = new Map(), roteiro = null, sinalAnt = "", errV = "", ajLido = false, ajSujo = false, etag = "";
function sinal() {
  const agora = Date.now(), idade = agora - BASE, quando = (inicioDoDia(agora) === ZERO ? "às " : "em " + dia(BASE) + ", ") + hora(BASE);
  if (simula) return { k: "sim", t: "Simulação", s: "nada disto aconteceu" };
  if (["url", "rotina"].includes(fonteV)) return idade <= CFG.validadeMinutos * MIN && agora - checouV < 6 * MIN ? { k: "vivo", t: "Ao vivo", s: `atualizado ${quando}` } : { k: "atras", t: agora - checouV < 6 * MIN ? "Sem dado novo" : "Sem sinal", s: `último dado ${quando}` };
  return DADOS.exemplo ? { k: "foto", t: "Dados de exemplo", s: `${dia(BASE)}, ${hora(BASE)}` } : { k: "foto", t: "Dados de " + dia(BASE), s: hora(BASE) };
}
function pintarSinal() { const s = sinal(), h = `<i class="luz ${s.k}"></i><b>${esc(s.t)}</b><span>, ${esc(s.s)}</span><em>${s.k === "sim" ? s.t : s.k === "vivo" ? "Ao vivo, " + hora(BASE) : (DADOS.exemplo ? "Exemplo, " : "") + dia(BASE) + ", " + hora(BASE)}</em>`; if (h !== sinalAnt) { sinalAnt = h; $("idade").innerHTML = h; $("idade").setAttribute("aria-label", `${s.t}, ${s.s}. Abrir o modo ao vivo`); $("tarja").hidden = !simula; document.body.classList.toggle("simula", simula); } return s; }
const faz = (t) => { const m = Date.now() - t; return m < 0 ? hora(t) : m < 45e3 ? "agora" : m < 12 * 36e5 ? "há " + duracao(m) : t >= ZERO && inicioDoDia(Date.now()) === ZERO ? hora(t) : dia(t) + ", " + hora(t); };
const conta = (t) => { const s = Math.max(0, Math.round((t - Date.now()) / 1000)), h = Math.floor(s / 3600); return h >= 48 ? Math.floor(h / 24) + " dias" : (h ? h + ":" : "") + dois(Math.floor(s / 60) % 60) + ":" + dois(s % 60); };
const relogio = () => { const t = Date.now(); return hora(t) + `<small>:${dois(brt(t).getUTCSeconds())}</small>`; };
const aSeguir = (ms = 7 * DIA) => proximas(E, Date.now(), ms).filter((v) => !v.rotina.ate && dele(v.rotina.agente));
const chaveE = (x) => [x.quando, liso(x.agente), x.texto].join("|"), pct1 = (n) => Math.max(0, Math.min(100, n * 100)).toFixed(1);

/* ---------- Régua do agora: 8 horas para trás, 4 para a frente ---------- */
function reguaVivo() {
  const t = Date.now(), a = t - 8 * 36e5, f = t + 4 * 36e5, x = (q) => pct1((q - a) / (f - a)), h0 = Math.ceil(a / 36e5) * 36e5, hs = []; for (let h = h0; h < f; h += 36e5) if (brt(h).getUTCHours() % 2 === 0) hs.push(h);
  const ev = E.eventos.filter((e) => e.quando && e.quando >= a && e.quando <= t && achar(e.agente)).map((e) => ({ q: e.quando, id: achar(e.agente).id, c: chegadas.has(chaveE(e)) ? "novo" : "", s: `${hora(e.quando)} ${e.agente}: ${e.texto}` })), fa = vezes.filter((v) => v.estado === "sem registro" && v.quando >= a).map((v) => ({ q: v.quando, id: achar(v.rotina.agente)?.id, c: "falta", s: `${hora(v.quando)} ${v.rotina.nome} não deixou registro` })), px = proximas(E, t, 4 * 36e5).filter((v) => !v.rotina.ate).map((v) => ({ q: v.quando, id: achar(v.rotina.agente)?.id, c: "vem", s: `${hora(v.quando)} ${v.rotina.nome}, programada` }));
  return `<div id="reguaV" class="reguaV">${hs.map((h) => `<em style="left:${x(h)}%">${hora(h).slice(0, 2)}h</em>`).join("")}<u style="left:${x(t)}%"></u>${[...ev, ...fa, ...px].filter((p) => p.id).map((p) => `<button data-ver="${esc(p.id)}" class="${p.c}${so && !doFiltro().has(p.id) ? " alheio" : ""}" style="left:${x(p.q)}%" title="${esc(p.s)}" aria-label="${esc(p.s)}"></button>`).join("")}</div>`;
}
const novidades = (n) => { const l = E.eventos.filter((x) => achar(x.agente) && evDele(x)).slice(0, n); return l.map((x) => { const a = achar(x.agente), p = destino(x.para); return `<button class="feito${chegadas.has(chaveE(x)) ? " novo" : ""}" data-ver="${esc(a.id)}">${rosto(E.rostos[a.id], a.nome)}<span><span class="n">${esc(x.texto)}</span><span class="sub">${esc(a.nome)} para ${esc(nomeDe(p))}</span></span><span class="h">${x.quando ? faz(x.quando) : ""}</span></button>`; }).join("") || '<p class="sub">Nenhum registro.</p>'; };
function medidas() {
  const ag = AG.filter((a) => !a.novo && dele(a.nome)), f = fresco(), n = ag.filter((a) => a.estado === "trabalhando").length, al = PTS.filter((p) => dele(p.agente)).length;
  return `<div class="placas">${f ? `<div><b>${n}</b><span>${n === 1 ? "ativo" : "ativos"}</span></div>` : ""}<button data-v="alertas" class="${al ? "tem" : ""}"><b>${al}</b><span>${al === 1 ? "alerta" : "alertas"}</span></button><div><b>${feitas}/${devidas}</b><span>rotinas em dia</span></div>${f ? "" : `<div><b>${ag.length}</b><span>agentes</span></div>`}</div>`;
}
function medidor() {
  if (!C.total) return ""; const l = aj.ciclo, m = Math.max(l, PROJ || 0, C.total) * 1.04;
  return `<div class="medidor"><div><b data-gasto>${din(C.total)}</b><span>${l ? `de ${din(l)} do limite` : "sem limite definido"}</span></div><span class="trilho${l && C.total > l ? " passou" : ""}">${PROJ ? `<i class="proj" style="width:${pct1(PROJ / m)}%"></i>` : ""}<i style="width:${pct1(C.total / m)}%"></i>${l ? `<u style="left:${pct1(l / m)}%"></u>` : ""}</span><p class="sub">${PROJ ? `Projeção de ${din(PROJ)} até ${dia(C.fim)}. ` : ""}<button class="elo" data-v="limites">Ajustar limites</button></p></div>`;
}
function painelVivo() {
  const s = sinal(), px = aSeguir()[0], e = agoraEv, botao = (v, ic, t, c = "") => `<button data-v="${v}" class="${c}">${ICO(ic)}${t}</button>`;
  const n = e ? `<b>${esc(e.quem)} para ${esc(nomeDe(e.para))}</b><span>${esc(e.texto)}</span>` : px ? `<b>A seguir, ${nomeDoDia(px.quando, Date.now()).toLowerCase()} às ${hora(px.quando)}: ${esc(px.rotina.nome)}</b><span>${esc(px.rotina.agente)}, faltam <time data-conta="${px.quando}">${conta(px.quando)}</time></span>` : `<b>Nenhuma rotina programada</b><span>Quando algo acontecer, aparece aqui.</span>`;
  return `${etiquetaFiltro()}<div class="toca"><div class="relogio vivo"><b data-rel>${relogio()}</b><span>${esc(s.t)}</span></div><div class="narra${e ? " acende" : ""}" aria-live="polite">${n}</div><div class="cmd"><button data-v="segue" aria-pressed="${segue}" aria-label="Câmera acompanha sozinha" title="Câmera acompanha sozinha">${ICO(I.segue)}</button><button data-v="som" aria-pressed="${som}" aria-label="Som ao chegar novidade" title="Som ao chegar novidade">${ICO(som ? I.som : I.mudo)}</button><button data-v="parede" aria-pressed="${document.body.classList.contains("parede")}" aria-label="Tela cheia" title="Tela cheia">${ICO(I.inteira)}</button></div></div>${reguaVivo()}${s.k === "vivo" ? "" : `<p class="sub honesto">${s.k === "sim" ? "Você está vendo uma simulação. Os nomes são dos seus agentes, os acontecimentos são inventados." : s.k === "atras" ? `A fonte está ligada, mas não mandou nada depois de ${dia(BASE)}, ${hora(BASE)}. ${esc(errV)}` : `${"Nenhuma fonte ligada ainda."} ${esc(errV)} O relógio e as próximas rotinas são de agora; os registros são de ${dia(BASE)}, ${hora(BASE)}.`}</p>`}<div class="fila">${simula ? botao("sai", I.x, "Sair da simulação", "alerta") : ""}${s.k === "foto" || s.k === "atras" ? botao("simula", I.toca, "Ver uma simulação", "alerta") + botao("como", I.vivo, "Como ligar") + botao("abre", I.abre, "Carregar dados") : ""}${botao("alertas", I.olho, PTS.length ? plural(PTS.length, "alerta", "alertas") : "Nenhum alerta")}${botao("passagens", I.rede, "Passagens")}</div><div class="sovivo">${medidas()}<h3>Últimos registros</h3>${novidades(5)}<h3>Consumo do ciclo</h3>${medidor()}</div>`;
}
function colunasVivo() {
  const tr = fresco() ? AG.filter((a) => a.estado === "trabalhando" && dele(a.nome)) : [], al = PTS.filter((p) => dele(p.agente)).slice(0, 5), px = aSeguir().slice(0, L < 1760 ? 3 : 5);
  const alertas = `<h3>${al.length ? "Alertas" : "Nenhum alerta"}${al.length ? ` <i>${PTS.filter((p) => dele(p.agente)).length}</i>` : ""}</h3>${al.map((p) => { const a = achar(p.agente); return `<button class="linha" ${a ? `data-ver="${esc(a.id)}"` : 'data-v="limites"'}><i class="marcaA ${p.tipo}"></i><span><span class="n">${esc(p.titulo)}</span><span class="sub">${esc(p.detalhe)}</span></span></button>`; }).join("")}${VISTOS.length || al.length ? `<button class="elo" data-v="alertas">Ver todos e ajustar limites</button>` : ""}`, trabalha = fresco() ? `<h3>Trabalhando agora</h3>${tr.map((a) => `<button class="linha" data-ver="${esc(a.id)}">${rosto(E.rostos[a.id], a.nome)}<span><span class="n">${esc(a.nome)}</span><span class="sub">${esc(a.tarefa || a.cargo)}</span></span></button>`).join("") || '<p class="sub">Ninguém neste momento.</p>'}` : "", seg = `<h3>O que vem a seguir</h3>${px.map((v) => { const a = achar(v.rotina.agente); return `<button class="linha" data-ver="${esc(a?.id || "")}"><span class="h">${hora(v.quando)}</span><span><span class="n">${esc(v.rotina.nome)}</span><span class="sub">${nomeDoDia(v.quando, Date.now())}, faltam <time data-conta="${v.quando}">${conta(v.quando)}</time></span></span></button>`; }).join("") || '<p class="sub">Nenhuma rotina nos próximos 7 dias.</p>'}`;
  $("lado1").innerHTML = `${etiquetaFiltro()}${medidas()}<div class="so1">${alertas}</div><h3>${fresco() ? "Acontecendo" : "Últimos registros"}</h3>${novidades(A > 1200 ? 12 : L < 1760 ? 5 : 8)}<div class="so1">${seg}</div>`;
  $("lado2").innerHTML = `${alertas}${trabalha}${seg}<h3>Consumo do ciclo</h3>${medidor()}`;
}

/* ---------- Palco: a câmera acompanha sozinha ---------- */
function ligarPalco(on) { if (palco === on) return; palco = on; document.body.classList.toggle("aovivo", on); ultimoPlano = Date.now(); if (!on) { agoraEv = null; if (document.body.classList.contains("parede")) parede(false); } setTimeout(() => { if (palco) tocarFila(); colunasDosLados(); pintarSinal(); }); }
/** Entre uma novidade e outra, passeia pelo que importa: alertas, quem trabalha, próxima rotina, equipes. */
function proximoPlano() {
  const f = [{ ver: inteiro }], px = aSeguir(DIA)[0]; for (const p of PTS.slice(0, 3)) { const a = achar(p.agente); if (a && dele(a.nome)) f.push({ ids: [a.id], t: p.titulo, x: p.detalhe }); }
  if (fresco()) { const t = AG.filter((a) => a.estado === "trabalhando" && dele(a.nome)).slice(0, 3); t.forEach((a) => f.push({ ids: [a.id], t: a.nome, x: a.tarefa || "Trabalhando agora" })); }
  if (px && achar(px.rotina.agente)) f.push({ ids: [achar(px.rotina.agente).id], t: px.rotina.nome, h: hora(px.quando), x: `${px.rotina.agente}, ${nomeDoDia(px.quando, Date.now()).toLowerCase()}.` });
  if (!so) EQUIPES.filter((q) => q.time.some((a) => !a.novo)).slice(0, 5).forEach((q) => f.push({ ids: q.time.map((a) => a.id) }));
  plano_ = (plano_ + 1) % f.length; const p = f[plano_]; ultimoPlano = Date.now(); dizer(null); if (p.ver) { destacar(null); p.ver(); meta.p += 0.03; } else { destacar(p.ids); verPostos(p.ids, { alto: p.t ? 2.2 : 1.6, min: p.t ? 15 : 13 }); if (p.t) dizer(LUGAR[p.ids[0]].cabeca, p.t, p.h || "", p.x); } if (!calmo) meta.a += plano_ % 2 ? 0.09 : -0.09;
}
/** Uma passagem na cena: o rosto sai da mesa, leva o recado e a mesa de destino acende. */
async function levar(e, eu) {
  limpar(); const l = LUGAR[e.de], p = LUGAR[e.para]; if (!l || !p) return true; destacar([e.de, e.para]); if (segue) verPostos([e.de, e.para], { p: 0.27, a: 0, alto: 2.4 }); dizer(l.cabeca, `${l.nome} para ${nomeDe(e.para)}`, e.quando ? hora(e.quando) : "", e.texto); await espera(850); if (eu !== vez) return false;
  if (e.de !== e.para) await viajar(e.de, p.frente, { doc: true, ms: 1900 }); if (eu !== vez) return false; onda(p.frente); await espera(350); if (eu !== vez) return false; onda(p.frente); await espera(1300); return eu === vez;
}
async function tocarFila() {
  if (tocandoFila || !palco || ocupado()) return; tocandoFila = true; const eu = ++vez; aberto && fecharFicha();
  while (fila.length && palco && eu === vez) { agoraEv = fila.shift(); painel(); toque(660); if (!(await levar(agoraEv, eu))) break; } agoraEv = null; tocandoFila = false; if (eu === vez) { limpar(); destacar(null); if (palco) { painel(); if (segue) inteiro(); ultimoPlano = Date.now(); } }
}
let audio = null; function toque(f, dura = 0.5) { if (!som) return; try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); const t = audio.currentTime; [1, 1.5].forEach((k, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = "sine"; o.frequency.value = f * k; g.gain.setValueAtTime(0, t + i * 0.09); g.gain.linearRampToValueAtTime(0.07, t + i * 0.09 + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, t + i * 0.09 + dura); o.connect(g).connect(audio.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + dura); }); } catch {} }
let vigia = null; async function parede(on) {
  document.body.classList.toggle("parede", on); try { if (on) await document.documentElement.requestFullscreen?.(); else if (document.fullscreenElement) await document.exitFullscreen(); } catch {}
  try { if (on) vigia = await navigator.wakeLock?.request("screen"); else { await vigia?.release(); vigia = null; } } catch {} medir(); margens(); painel(); inteiro();
}
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && document.body.classList.contains("parede")) parede(false); });

/* ---------- Dados novos ---------- */
/** Não troca os dados no meio de uma reunião, de uma busca, de um envio de foto ou de um texto sendo escrito. */
const ocupado = () => !!(pauta || sentados.length || toca || !$("tv").hidden || document.body.classList.contains("buscando") || (aberto === "personas" && !$("ficha").hidden) || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || ""));
const planta = () => AG.map((a) => [a.id, a.nome, a.equipe, a.apoio, a.estado === "fora", E.rostos[a.id]].join()).join("|") + E.dono;
function trocarDados(d, { alarma = true, chegam = [] } = {}) {
  const p0 = planta(), t0 = C.total, a0 = new Set([...PTS, ...VISTOS].map(chaveP)), abertoA = aberto; calcular(d);
  if (planta() !== p0) { if (viagens.size) { vez++; limpar(); } montar(); } else { EQUIPES.forEach((q) => (q.time = q.time.map((a) => AG.find((x) => x.id === a.id)))); for (const a of AG) { const l = LUGAR[a.id]; l.custo = a.custo; l.med.visible = a.custo > 0; l.med.scale.x = Math.max(0.001, 1.9 * (a.custo / maior)); } }
  idx = PASSOS.length; refazTela(); if (abertoA && $("ficha").hidden === false && LUGAR[abertoA]) { const m = { ...meta }, r = $("ficha").scrollTop; abrir(abertoA); Object.assign(meta, m); $("ficha").scrollTop = r; } rolar(t0, C.total);
  if (!chegouUma && !mexeuV && !palco && sinal().k === "vivo" && aberta) { chegouUma = true; trocarAba("vivo"); chegouUma = false; }
  if (alarma) PTS.filter((p) => !a0.has(chaveP(p)) && p.tipo !== "conferir").slice(0, chegouUma ? 3 : 1).forEach(alarme); if (alarma && !simula) chegouUma = true;
  if (chegam.length) { chegam.forEach((e) => { const k = chaveE(e); chegadas.set(k, Date.now()); setTimeout(() => { chegadas.delete(k); }, 90e3); const a = achar(e.agente); if (a) fila.push({ de: a.id, quem: a.nome, para: destino(e.para), texto: e.texto, quando: e.quando }); }); fila = fila.slice(-8); if (palco) { if (!aberto) tocarFila(); } else if (!ocupado() && !simula) { const e = chegam[chegam.length - 1]; avisar(`${e.agente}: ${e.texto}`); fila = []; } painelSeguro(); }
}
function refazTela() { pintarSinal(); pintarBotaoTV(); placarT = ""; naTelaDaMesa(); muralM.material.map.dispose(); muralM.material.map = muralT(); muralM.material.needsUpdate = true; pintarAte(idx); if (modo === "consumo") colunas(true); if (modo === "rede" && !aberto && vistaRede === "mapa") conexoes(); pintarAlertas(); colunasDosLados(); painelSeguro(); }
const painelSeguro = () => { if (!$("conteudo").contains(document.activeElement) || !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) painel(); };
function rolar(de, ate) { if (de === ate || calmo) return; const t0 = performance.now(), v = (t) => { const k = Math.min(1, (t - t0) / 1100), n = de + (ate - de) * (1 - (1 - k) ** 3); document.querySelectorAll("[data-gasto]").forEach((e) => (e.textContent = din(n))); if (k < 1) requestAnimationFrame(v); }; requestAnimationFrame(v); }
/** Completa o que chegou com o que a página já sabe: rosto, função, equipe e link. Estado, custo e horário só valem os que vieram agora. */
function juntar(v) {
  const base = new Map(); (DADOS.agentes || []).forEach((a) => { if (a && !a.semRegistro) { base.set(liso(texto(a.nome)), a); if (a.id) base.set("#" + a.id, a); } }); const ag = v.agentes.filter((a) => a && texto(a.nome)).map((a) => { const { estado, tarefa, ultimaAtividade, custo, ...b } = base.get("#" + a.id) || base.get(liso(texto(a.nome))) || {}; return { ...b, ...Object.fromEntries(Object.entries(a).filter(([, x]) => x !== null && x !== "" && x !== undefined)) }; }), tem = new Set(ag.map((a) => liso(texto(a.nome))));
  const visto = new Set(), ev = [...(Array.isArray(v.eventos) ? v.eventos : []), ...(real.eventos || [])].filter((e) => { if (!e || !texto(e.texto)) return false; const k = chaveE({ quando: data(e.quando), agente: texto(e.agente), texto: texto(e.texto) }); return !visto.has(k) && visto.add(k); }).sort((a, b) => (data(b.quando) || 0) - (data(a.quando) || 0)).slice(0, 300);
  const { consumo, pendencias, trabalhos, ...resto } = DADOS; return { ...resto, ...v, agentes: [...ag, ...(DADOS.agentes || []).filter((a) => a && a.semRegistro && !tem.has(liso(a.nome)))], eventos: ev, rotinas: Array.isArray(v.rotinas) && v.rotinas.length ? v.rotinas : DADOS.rotinas };
}
/** Só aceita dados completos, com data, mais novos que os atuais. Devolve o motivo quando recusa. */
function problemaDe(v) {
  if (!v || typeof v !== "object" || !Array.isArray(v.agentes) || !v.agentes.some((a) => a && texto(a.nome))) return "o arquivo não traz a lista de agentes"; const t = data(v.atualizadoEm);
  if (!t) return "o arquivo não diz a hora da atualização"; if (t > Date.now() + 5 * MIN) return "a hora da atualização está no futuro"; if (!DADOS.exemplo && (v.exemplo || v.simulacao)) return "o arquivo é de exemplo"; return "";
}
function chegou_(v, fonte) {
  const ruim = problemaDe(v); if (ruim) { errV = "O último arquivo foi recusado: " + ruim + "."; return ruim; } errV = ""; const t = data(v.atualizadoEm); if (t < data(real.atualizadoEm)) return "os dados da página são mais novos que os do arquivo"; if (t === data(real.atualizadoEm)) { fonteV = fonte; pintarSinal(); return ""; }
  const antes = new Set((real.eventos || []).map((e) => chaveE({ quando: data(e.quando), agente: texto(e.agente), texto: texto(e.texto) }))); real = juntar(v); fonteV = fonte; if (simula) return "";
  if (toca && !mexeuV) { toca = false; vez++; limpar(); } const usa = () => trocarDados(real, { chegam: E_novos(real, antes), alarma: Date.now() - t < CFG.validadeMinutos * MIN }); if (ocupado()) pendente = usa; else usa(); return "";
}
const E_novos = (d, antes) => ler(d).eventos.filter((e) => e.quando && Date.now() - e.quando < 90 * MIN && !antes.has(chaveE(e))).reverse();

/* ---------- Fontes: arquivo ao lado da página (em um servidor) ou arquivo escolhido à mão ---------- */
let esperaV = 0, buscando = false;
async function buscar() {
  if (buscando || document.hidden || Date.now() < esperaV) return; buscando = true; const cada = Math.max(20, CFG.cadaSegundos) * 1000; esperaV = Date.now() + cada;
  try {
    { const r = await fetch(CFG.arquivo, { cache: "no-store" }); if (!r.ok) { esperaV = Date.now() + Math.max(cada, 5 * MIN); throw new Error("sem arquivo"); } const v = await r.json(); checouV = Date.now(); chegou_(v, "url"); }
  } catch (e) { console.warn("ao vivo", e?.code || e?.message || e); }
  buscando = false; pintarSinal();
}
async function iniciarVivo() {
  try { Object.assign(aj, JSON.parse(localStorage.getItem("escritorio-ajustes") || "{}")); contarAlertas(); refazTela(); } catch {}
  const liga = (CFG.fonte === "url" && /^http/.test(location.protocol) && !window.claude?.use); if (liga) buscar(); setInterval(() => { if (liga) buscar(); }, 5000); setInterval(bater, 1000);
}
let batidas = 0; function bater() {
  if (document.hidden) return; batidas++; document.querySelectorAll("[data-rel]").forEach((e) => (e.innerHTML = relogio())); document.querySelectorAll("[data-conta]").forEach((e) => (e.textContent = conta(+e.dataset.conta)));
  if (pendente && !ocupado()) { const f = pendente; pendente = null; f(); } if (batidas % 5 === 0) { const k = sinalAnt; pintarSinal(); if (k !== sinalAnt) { pintarAlertas(); painelSeguro(); } }
  if (!palco) return; if (batidas % 20 === 0) { const r = $("reguaV"); if (r && !r.matches(":hover")) r.outerHTML = reguaVivo(); if (!$("lado1").matches(":hover") && !$("lado2").matches(":hover")) { const s = [$("lado1").scrollTop, $("lado2").scrollTop]; colunasVivo(); [$("lado1").scrollTop, $("lado2").scrollTop] = s; } if (!agoraEv && !$("conteudo").matches(":hover")) painelSeguro(); }
  if (fila.length && !aberto) tocarFila(); else if (aberta && segue && !aberto && !agoraEv && !ocupado() && !viagens.size && Date.now() - ultimoPlano > 9500) proximoPlano();
}
/** Limites, alertas vistos e dados carregados à mão ficam no link. Quem abrir em outro aparelho vê igual. */
function ouvirLink() {
  banco.doc("vivo/ajustes").onSnapshot((s) => { if (s.metadata.fromCache && !s.exists) return; ajLido = true; if (ajSujo) return guardarAj(); const d = s.exists ? s.data() : null; if (d) { aj = { ...AJ0, ...aj, ...JSON.parse(JSON.stringify(d)) }; contarAlertas(); refazTela(); } }, (e) => console.warn("ajustes", e?.code));
  banco.doc("vivo/dados").onSnapshot((s) => { if (!s.exists) return; try { const d = s.data(); if (d.origem === "rotina") checouV = Date.now(); chegou_(JSON.parse(d.json), d.origem === "rotina" ? "rotina" : "arquivo"); } catch (e) { console.warn("dados", e?.message); } }, (e) => console.warn("dados", e?.code));
}
async function guardarAj() { const v = Object.entries(aj.vistos).sort((a, b) => b[1] - a[1]).slice(0, 200); aj.vistos = Object.fromEntries(v); if (banco) { ajSujo = true; if (!ajLido) return; ajSujo = false; try { await banco.doc("vivo/ajustes").set(copia(aj)); } catch (e) { console.warn("ajustes", e?.code); avisar("Não consegui guardar agora. Vale até você sair."); } } else try { localStorage.setItem("escritorio-ajustes", JSON.stringify(aj)); } catch {} }
const seletorD = document.createElement("input"); seletorD.type = "file"; seletorD.accept = "application/json,.json"; seletorD.hidden = true; document.body.append(seletorD);
seletorD.onchange = async () => { const f = seletorD.files[0]; seletorD.value = ""; if (!f) return; let v; try { v = JSON.parse(await f.text()); } catch { return avisar("Não consegui ler esse arquivo. Ele precisa ser um JSON."); } const t0 = data(real.atualizadoEm), r = chegou_(v, "arquivo"); errV = ""; if (r) return avisar("Não usei o arquivo: " + r + "."); avisar(data(v.atualizadoEm) === t0 ? "Estes dados já estão na página." : `Dados de ${dia(data(v.atualizadoEm))}, ${hora(data(v.atualizadoEm))} carregados.`); if (banco && !simula) try { await banco.doc("vivo/dados").set({ json: JSON.stringify(v), origem: "arquivo", quando: Date.now() }); } catch (e) { console.warn("dados", e?.code); } };

/* ---------- Alertas ---------- */
const NOME_A = { falha: "Falha", rotina: "Sem registro", custo: "Custo", decisao: "Decisão sua", espera: "Espera você", conferir: "A conferir" }; let alarmes = [], alarmeT = 0;
function alarme(p) { if (!alarmes.some((x) => chaveP(x) === chaveP(p))) alarmes.push(p); if (alarmes.length && $("alarme").hidden) mostraAlarme(); }
function mostraAlarme() { clearTimeout(alarmeT); const p = alarmes[0], e = $("alarme"); if (!p) { e.hidden = true; return; } const a = achar(p.agente); toque(p.tipo === "custo" ? 520 : 390, 0.8); e.className = p.tipo; e.innerHTML = `${a ? rosto(E.rostos[a.id], a.nome) : `<i class="marcaA ${p.tipo}"></i>`}<div><small>${simula ? "Simulação, " : ""}${NOME_A[p.tipo]}${a && !p.titulo.includes(a.nome) ? ", " + esc(a.nome) : ""}</small><b>${esc(p.titulo)}</b><span>${esc(p.detalhe)}</span></div><div class="acoes"><button data-al="ver" class="cheio">Ver</button><button data-al="visto">Já vi</button></div>`; e.hidden = false; alarmeT = setTimeout(() => { alarmes.shift(); mostraAlarme(); }, 11000); }
$("alarme").onclick = (e) => { const b = e.target.closest("[data-al]"); if (!b) return; const p = alarmes.shift(); if (b.dataset.al === "visto") ver(p); else { const a = achar(p.agente); if (a) abrir(a.id); else irLimites(); } mostraAlarme(); };
function ver(p, volta) { const k = chaveP(p); if (volta) delete aj.vistos[k]; else aj.vistos[k] = Date.now(); contarAlertas(); refazTela(); if (!simula) guardarAj(); }
function telaAlertas(volta) {
  const it = (p, i, visto) => { const a = achar(p.agente); return `<div class="ponto${visto ? " visto" : ""}"><span class="tipoA ${p.tipo}">${NOME_A[p.tipo]}</span><b>${esc(p.titulo)}</b><span class="sub">${esc(p.detalhe)}</span><div class="acoes">${a && !visto ? `<button data-ver="${esc(a.id)}">${ICO(I.olho)}Ver ${esc(a.nome)}</button><button data-ped="${esc(a.id)}">${ICO(I.envia)}Preparar pedido</button>` : ""}<button data-v="${visto ? "volta" : "visto"}" data-i="${i}">${visto ? "Voltar a avisar" : "Já vi"}</button></div></div>`; };
  return `${volta}<div class="cabeca"><h3>${PTS.length ? plural(PTS.length, "alerta aberto", "alertas abertos") : "Nenhum alerta aberto"}</h3><div class="acoes"><button data-v="limites">${ICO(I.ajuste)}Ajustar limites</button></div></div>${PTS.map((p, i) => it(p, i)).join("")}${VISTOS.length ? `<h3>Já vistos</h3>${VISTOS.map((p, i) => it(p, i, true)).join("")}` : ""}`;
}
const irLimites = () => { extra = "limites"; trocarAba("acoes", true); };
function telaLimites() {
  const n = (v) => (v || v === 0 ? String(v).replace(".", ",") : ""), campo_ = (id, v, dica) => `<span class="valor"><i>${E.moeda === "USD" ? "US$" : "R$"}</i><input type="text" inputmode="decimal" data-lim="${esc(id)}" value="${n(v)}" placeholder="${esc(dica)}" aria-label="Limite"></span>`;
  return `<h3>Limites de custo por ciclo</h3><p class="sub">Passou do limite, o agente ganha um aviso dourado na mesa. Zero desliga o aviso.${aj.meu ? "" : " Os valores iniciais são uma sugestão minha, porque nenhum orçamento foi informado."}</p><div class="lims"><label class="lim forte"><span><b>Escritório todo</b><small data-uso="ciclo">${usoDe(C.total, aj.ciclo)}</small></span>${campo_("ciclo", aj.ciclo, "0")}</label><label class="lim forte"><span><b>Cada agente</b><small>vale para quem não tem limite próprio</small></span>${campo_("agente", aj.agente, "0")}</label>${ORD.map((a) => `<label class="lim"><span><b>${esc(a.nome)}</b><small data-uso="${esc(a.id)}">${usoDe(a.custo, limiteDe(a.id))}</small></span>${campo_(a.id, aj.de[a.id], n(aj.agente))}</label>`).join("")}</div><div class="acoes"><button data-v="padrao">Voltar aos valores sugeridos</button></div>`;
}
const usoDe = (v, l) => (l > 0 ? `${din(v)}, ${v > l ? "passou do limite" : pct(v / l) + " do limite"}` : `${din(v)}, sem aviso`);
let limT = 0; $("conteudo").addEventListener("input", (e) => { const k = e.target.dataset?.lim; if (!k) return; const t = e.target.value.trim(), v = t ? numero(t) : null; e.target.closest(".valor").classList.toggle("ruim", !!t && (v === null || v < 0)); if (t && (v === null || v < 0)) return; if (k === "ciclo" || k === "agente") aj[k] = v ?? 0; else if (v === null) delete aj.de[k]; else aj.de = { ...aj.de, [k]: v }; aj.meu = true; contarAlertas(); $("conteudo").querySelectorAll("[data-uso]").forEach((s) => { const a = AG.find((x) => x.id === s.dataset.uso); s.textContent = a ? usoDe(a.custo, limiteDe(a.id)) : usoDe(C.total, aj.ciclo); }); clearTimeout(limT); limT = setTimeout(() => { refazTela(); guardarAj(); }, 500); });

/* ---------- Passagens: quem entregou para quem, em ordem ---------- */
let qualP = "tudo", passo = -1, tocaP = false;
const segRede = () => `<div class="seg peq" role="group" aria-label="Como ver">${[["mapa", "Mapa"], ["passagens", "Passagens"]].map(([k, n]) => `<button data-vr="${k}" aria-pressed="${vistaRede === k}">${n}</button>`).join("")}</div>`;
const tipoP = (p) => (p.para === "dono" ? "voce" : p.para === "memoria" ? "memoria" : "entre");
const todasP = () => E.eventos.filter((x) => x.quando && achar(x.agente) && LUGAR[achar(x.agente).id]).map((x) => ({ de: achar(x.agente).id, quem: x.agente, para: destino(x.para), texto: x.texto, quando: x.quando, tarefa: x.tarefa })).filter((p) => p.de !== p.para && noFiltro(p)).reverse(), passagens = () => todasP().filter((p) => qualP === "tudo" || tipoP(p) === qualP).slice(-40);
const caraDe = (id) => (id === "memoria" ? `<span class="rosto mem">${ICO(I.tabela)}</span>` : rosto(id === "dono" ? E.personaDono : E.rostos[id], id === "dono" ? E.dono : LUGAR[id].nome));
function painelPassagens() {
  const t = todasP(), l = passagens(), n = (k) => t.filter((p) => tipoP(p) === k).length, p = l[passo], faixas = [...new Set(l.flatMap((x) => [x.de, x.para]))].sort((a, b) => (a === "dono") - (b === "dono") || (a === "memoria") - (b === "memoria") || l.findIndex((x) => x.de === a || x.para === a) - l.findIndex((x) => x.de === b || x.para === b)).sort((a, b) => (b === "dono") - (a === "dono")), y = (id) => faixas.indexOf(id), dias = (i) => !i || dia(l[i].quando) !== dia(l[i - 1].quando);
  const cab = `${etiquetaFiltro()}<div class="cabeca"><div class="toca"><button class="redondo" data-v="tocaP"${l.length ? "" : " disabled"} aria-label="${tocaP ? "Pausar" : "Ver as passagens em ordem"}">${ICO(tocaP ? I.pausa : I.toca)}</button><div class="narra" aria-live="polite">${p ? `<b>${esc(p.quem)} para ${esc(nomeDe(p.para))}</b><span>${dia(p.quando)}, ${hora(p.quando)}: ${esc(p.texto)}${p.tarefa ? `. Trabalho: ${esc(p.tarefa)}` : ""}</span>` : `<b>${plural(l.length, "passagem registrada", "passagens registradas")}</b><span>${n("entre") ? L < 700 ? "Toque em uma para ver na cena." : "Cada coluna é uma entrega. Toque para ver na cena." : "Ninguém registrou entrega direta de um agente para outro. Só para você e para a Memória."}</span>`}</div></div>${segRede()}</div><div class="fila">${[["tudo", "Todas", t.length], ["entre", "Entre agentes", n("entre")], ["voce", "Para você", n("voce")], ["memoria", "Para a Memória", n("memoria")]].map(([k, x, c]) => `<button data-qp="${k}" aria-pressed="${qualP === k}">${x} <b>${c}</b></button>`).join("")}</div>`;
  if (!l.length) return cab + `<p class="sub honesto">Quando um agente registrar para quem entregou o trabalho, a passagem aparece aqui.</p>`;
  if (L < 700) return cab + `<div class="passL">${l.map((x, i) => `${dias(i) ? `<h4>${nomeDoDia(x.quando, Date.now())}, ${dia(x.quando)}</h4>` : ""}<button data-pi="${i}" class="${i === passo ? "aqui" : ""}"><span class="h">${hora(x.quando)}</span>${caraDe(x.de)}<svg viewBox="0 0 26 12" aria-hidden="true"><path d="M1 6h22M18 1l5 5-5 5"/></svg>${caraDe(x.para)}<span class="tx"><b>${esc(x.quem)} para ${esc(nomeDe(x.para))}</b><span>${esc(x.texto)}</span></span></button>`).join("")}</div>`;
  return cab + `<div class="pass" style="--n:${l.length};--f:${faixas.length}"><div class="nomesP">${faixas.map((id) => `<span>${caraDe(id)}<em>${esc(id === "dono" ? E.dono : LUGAR[id].nome)}</em></span>`).join("")}</div><div class="grade" tabindex="0" aria-label="Linha do tempo das passagens"><div class="chao">${faixas.map((_, k) => `<i style="top:${k * 38 + 48}px"></i>`).join("")}${l.map((x, i) => { const a = y(x.de), b = y(x.para), c = Math.min(a, b), h = Math.abs(a - b); return `<button data-pi="${i}" class="${tipoP(x)}${i === passo ? " aqui" : ""}${dias(i) ? " novoDia" : ""}" style="left:${i * 156}px" title="${esc(x.texto)}" aria-label="${esc(`${dia(x.quando)}, ${hora(x.quando)}, ${x.quem} para ${nomeDe(x.para)}: ${x.texto}`)}"><time>${dias(i) ? `<b>${dia(x.quando)}</b> ` : ""}${hora(x.quando)}</time><s class="${a < b ? "desce" : "sobe"}" style="top:${c * 38 + 48}px;height:${h * 38}px"></s><u style="top:${a * 38 + 48}px"></u><small style="top:${c * 38 + 52}px;max-height:${Math.max(1, h) * 38 - 8}px">${esc(x.texto)}</small></button>`; }).join("")}</div></div></div>`;
}
async function verPassagem(i, segueLista) {
  const l = passagens(), p = l[i]; if (!p) return; passo = i; tocaP = !!segueLista; const eu = ++vez, rola = $("conteudo").querySelector(".grade")?.scrollLeft || 0; arcos.clear(); painel(); const g = $("conteudo").querySelector(".grade"); if (g) { g.scrollLeft = rola; g.scrollTo({ left: Math.max(0, i * 156 - g.clientWidth / 2 + 78), behavior: calmo ? "auto" : "smooth" }); } else $("conteudo").querySelector(".aqui")?.scrollIntoView({ block: "nearest" });
  if (!(await levar(p, eu))) return; if (tocaP && i + 1 < l.length) return verPassagem(i + 1, true); if (tocaP) { tocaP = false; passo = -1; limpar(); destacar(null); painel(); if (segue) inteiro(); }
}
const irPassagens = () => { vistaRede = "passagens"; passo = -1; tocaP = false; trocarAba("rede"); };

/* ---------- Simulação: mostra o modo ao vivo funcionando, sempre com o aviso na tela ---------- */
function simular() {
  if (simula) return; const r = AG.filter((a) => !a.novo && !a.apoio), rv = E.revisoes.map((x) => [achar(x.revisor), achar(x.revisa[0])]).filter(([a, b]) => a && b), ro = E.rotinas.filter((x) => achar(x.agente) && !achar(x.agente).apoio && !x.ate), [rev, faz_] = rv[0] || [r[0], r[1] || r[0]], [rev2, faz2] = rv[1] || [r[2] || r[0], r[3] || r[0]], a1 = achar(ro[0]?.agente || "") || r[0], caro = ORD.find((a) => a.custo <= limiteDe(a.id) && !a.apoio && !a.novo) || r[0], quebra = r.find((a) => ![rev, faz_, rev2, faz2, a1, caro].includes(a)) || r[0], N = (a) => a.nome;
  const t = Date.now(), d = copia(real); Object.assign(d, { atualizadoEm: new Date(t).toISOString(), eventos: [], pendencias: [], trabalhos: [] }); d.agentes.forEach((a) => { if (!a.semRegistro) { a.estado = "livre"; delete a.tarefa; } }); { const z = inicioDoDia(t), w = brt(t).getUTCDay(); E.rotinas.forEach((x) => { if (!x.frequencia && !x.ate && achar(x.agente) && (!x.dias.length || x.dias.includes(w))) x.horas.forEach((h) => { const q = z + (minutos(h) + 4) * MIN; if (q < t) d.eventos.unshift({ quando: new Date(q).toISOString(), agente: x.agente, para: "Memória", tipo: "Simulação", texto: "Rotina feita: " + x.nome }); }); }); }
  const P = [[{ [N(a1)]: ["trabalhando", ro[0]?.nome || "Rotina da manhã"] }], [{ [N(a1)]: ["livre"], [N(faz_)]: ["trabalhando", "Montando o relatório"] }, [N(a1), "Comando", "Rotina concluída, pronta para você"]], [{ [N(rev)]: ["trabalhando", "Conferindo o relatório"] }, [N(faz_), N(rev), "Relatório pronto para conferir", "Relatório"]], [{ [N(rev)]: ["livre"], [N(faz_)]: ["trabalhando", "Fazendo o ajuste pedido"] }, [N(rev), N(faz_), "Conferido, com um ajuste", "Relatório"]], [{ [N(quebra)]: ["problema", "Parou no meio da tarefa"] }], [{ [N(faz_)]: ["livre"], [N(faz2)]: ["trabalhando", "Separando os pedidos"] }, [N(faz_), "Comando", "Relatório final entregue", "Relatório"]], [{}, null, N(caro)], [{ [N(rev2)]: ["trabalhando", "Conferindo a fila"], [N(faz2)]: ["livre"] }, [N(faz2), N(rev2), "Pedidos separados", "Pedidos"]], [{ [N(quebra)]: ["livre"], [N(rev2)]: ["livre"] }, [N(quebra), "Memória", "Voltou a funcionar"]], [{}, [N(rev2), "Comando", "Fila conferida, nada pendente", "Pedidos"]]];
  roteiro = { d, P, k: 0, vistos: { ...aj.vistos } }; simula = true; som && toque(660); trocarAba("vivo"); trocarDados(copia(d), { alarma: false }); const eu = roteiro; setTimeout(() => cena_(eu), 1800);
}
function cena_(eu) {
  if (roteiro !== eu) return; if (tocandoFila || fila.length || ocupado()) return setTimeout(() => cena_(eu), 900); const p = eu.P[eu.k++]; if (!p) { sairSimulacao(); return avisar("A simulação terminou. Voltaram os dados registrados."); }
  const [est, ev, caro] = p, d = eu.d, agora = new Date().toISOString(), soma = { v: 0 }; d.atualizadoEm = agora; d.agentes.forEach((a) => { if (est[a.nome]) { a.estado = est[a.nome][0]; a.tarefa = est[a.nome][1] || ""; a.ultimaAtividade = agora; } const mais = a.nome === caro ? Math.max(0.5, limiteDe(a.id) - (a.custo || 0) + 0.8) : a.estado === "trabalhando" && typeof a.custo === "number" ? 0.04 : 0; if (mais) { a.custo = +((a.custo || 0) + mais).toFixed(2); soma.v += mais; } }); if (d.consumo) d.consumo.total = +(d.consumo.total + soma.v).toFixed(2);
  const chegam = []; if (ev) { const e = { quando: agora, agente: ev[0], para: ev[1], tipo: "Simulação", texto: ev[2], tarefa: ev[3] || "" }; d.eventos.unshift(e); chegam.push({ ...e, quando: data(agora) }); } trocarDados(copia(d), { chegam }); if (!ev && palco && !aberto && segue) { const a = achar(caro || Object.keys(est)[0] || ""); if (a) { vez++; limpar(); destacar([a.id]); verPostos([a.id], { alto: 2.2, min: 15 }); dizer(LUGAR[a.id].cabeca, a.nome, "", a.estado === "problema" ? a.tarefa : caro ? "Passou do limite de custo" : a.tarefa); ultimoPlano = Date.now(); } }
  setTimeout(() => cena_(eu), ev ? 2600 : 5600);
}
function sairSimulacao() { if (!simula) return; aj.vistos = roteiro.vistos; roteiro = null; simula = false; fila = []; alarmes = []; $("alarme").hidden = true; chegadas.clear(); vez++; tocandoFila = false; agoraEv = null; limpar(); tocaP = false; passo = -1; trocarDados(real, { alarma: false }); destacar(null); if (!aberto) inteiro(); }
$("tarja").onclick = (e) => { if (e.target.closest("button")) sairSimulacao(); };

/* ---------- Cliques do modo ao vivo ---------- */
const telaComo = () => `<h3>Como ligar o modo ao vivo</h3><p class="sub">${esc(CFG.explica || "A página lê um arquivo de dados e mostra o que mudou.")}</p>${CFG.pedido ? `<textarea id="txt" rows="7" aria-label="Pedido pronto">${esc(CFG.pedido)}</textarea><div class="acoes"><button class="cheio" data-copia="txt">${ICO(I.copia)}Copiar pedido</button></div>` : ""}`;
function cliqueVivo(b) {
  const d = b.dataset; if (d.vr) { vistaRede = d.vr; passo = -1; tocaP = false; vez++; limpar(); trocarAba("rede"); return true; } if (d.qp) { qualP = d.qp; passo = -1; tocaP = false; vez++; limpar(); destacar(null); painel(); return true; } if (d.pi) { segue || (segue = true); verPassagem(+d.pi); return true; }
  if (!d.v) return false; ({
    segue: () => { segue = !segue; painel(); if (segue) { ultimoPlano = 0; } }, som: () => { som = !som; toque(660); painel(); }, parede: () => parede(!document.body.classList.contains("parede")), simula: simular, sai: () => { sairSimulacao(); painel(); }, como: () => { extra = "como"; trocarAba("acoes", true); }, abre: () => seletorD.click(), alertas: () => { extra = "pontos"; trocarAba("acoes", true); }, limites: irLimites, passagens: irPassagens,
    visto: () => ver(PTS[+d.i]), volta: () => ver(VISTOS[+d.i], true), padrao: () => { aj = { ...AJ0, ...(DADOS.limites || {}), vistos: aj.vistos }; contarAlertas(); refazTela(); guardarAj(); }, tocaP: () => { if (tocaP) { tocaP = false; vez++; limpar(); destacar(null); painel(); } else verPassagem(passo >= 0 && passo + 1 < passagens().length ? passo : 0, true); },
  })[d.v]?.(); return true;
}
for (const k of ["lado1", "lado2"]) $(k).addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (b) cliqueVivo(b); });

/* ---------- Botões ---------- */
$("mais").innerHTML = ICO(I.mais); $("menos").innerHTML = ICO(I.menos); $("tudo").innerHTML = ICO(I.tudo); $("lista").innerHTML = ICO(I.gente); $("fecha").innerHTML = ICO(I.x);
$("mais").onclick = () => { soltar(); meta.d *= 0.78; limites(); }; $("menos").onclick = () => { soltar(); meta.d *= 1.28; limites(); }; $("tudo").onclick = () => { fechar(); inteiro(); }; $("lista").onclick = lista; $("fecha").onclick = () => { fechar(); inteiro(); };
addEventListener("keydown", (e) => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = { ArrowLeft: [-1.2, 0], ArrowRight: [1.2, 0], ArrowUp: [0, -1.2], ArrowDown: [0, 1.2] }[e.key]; if (k) { soltar(); meta.x += k[0]; meta.z += k[1]; meta.y -= k[1] * (ALT / PASSO_Z); limites(); } else if (e.key === "Escape" && !$("tv").hidden) fecharTV(); else if (e.key === "Escape") { fechar(); inteiro(); } });
$("nome").textContent = E.nome; pintarSinal(); $("idade").onclick = () => trocarAba("vivo");

/* ---------- Laço ---------- */
function medir() { L = innerWidth; A = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(L, A, false); cam.fov = L < 600 ? 34 : 30; cam.aspect = L / A; cam.updateProjectionMatrix(); }
let desvio = 60, desvioX = 0; const corA = new T.Color(), corB = new T.Color("#fff"); let antes = performance.now();
function quadro(agora) {
  requestAnimationFrame(quadro); if (document.hidden) { antes = agora; return; } const dt = Math.min(220, agora - antes) / 1000; antes = agora; const k = calmo ? 1 : 1 - Math.exp(-dt * 3.2);
  let anda = 0; for (const c in olho) anda += Math.abs(meta[c] - olho[c]); if (palco && !calmo) { batida += dt; if (AG.some((a) => LUGAR[a.id]?.sinal)) mexe(); } if (anda > 0.004 || viagens.size || ondas.length || arcos.children.length || sentados.length || balao) mexe();
  for (const a of AG) { const l = LUGAR[a.id], d = l.alvoCol - l.col.scale.y; if (Math.abs(d) > 0.01) { l.col.scale.y += d * k; mexe(); } l.col.visible = l.col.scale.y > 0.02; }
  if (sujo-- <= 0) { sujo = 0; return; }
  for (const c in olho) olho[c] += (meta[c] - olho[c]) * k;
  cam.position.set(olho.x + Math.sin(olho.a) * Math.cos(olho.p) * olho.d, olho.y + Math.sin(olho.p) * olho.d, olho.z + Math.cos(olho.a) * Math.cos(olho.p) * olho.d); cam.lookAt(olho.x, olho.y, olho.z); cam.updateMatrixWorld();
  // Barras cobrem o rodapé: sobe um pouco a cena para o meio ficar livre.
  desvio += ((Math.min(dockH, A * 0.55) - cimaH()) / 2 - desvio) * k; desvioX += ((MD - ME) / 2 - desvioX) * k; if (Math.abs((MD - ME) / 2 - desvioX) > 0.5) mexe(); cam.setViewOffset(L, A, desvioX, desvio, L, A);
  const giro = olho.a; for (const o of viradas) o.rotation.y = giro - (o.parent?.rotation.y || 0);
  for (const id in LUGAR) { const l = LUGAR[id]; if (!l.b || !l.med) continue; const on = !foco || foco.has(id), n = tema === "escuro", v = on ? (n ? 0.86 : 0.97) : 0.3; corA.setRGB(v, v * (n ? 0.98 : 1), v * (n ? 1.03 : 1)); if (Math.abs(l.b.material.color.r - corA.r) > 0.004) mexe(); l.b.material.color.lerp(corA, k); l.med.material.color.set(on ? "#FFC868" : "#5c4a2c"); l.col.material.opacity = on ? 0.95 : 0.2; if (l.sinal) { const p = palco && !calmo ? 0.5 + 0.5 * Math.sin(batida * (l.sinal === "falha" ? 5 : l.sinal === "custo" ? 3.2 : 2.2)) : 0.8; l.aro.material.opacity = (0.35 + 0.65 * p) * (on ? 1 : 0.35); if (l.selo.visible) { l.selo.scale.setScalar(1 + (palco ? 0.1 * p : 0)); l.selo.material.opacity = on ? 1 : 0.35; } } }
  sentados.forEach((s) => { const e = s.fala ? 1.08 : 1; s.o.scale.setScalar(s.o.scale.x + (e - s.o.scale.x) * k); });
  for (const v of viagens) { v.t = Math.min(1, v.t + (dt * 1000) / v.ms); const e = v.t < 0.5 ? 2 * v.t * v.t : 1 - Math.pow(-2 * v.t + 2, 2) / 2, p = v.c.getPointAt(e); v.m.position.copy(p).setY(p.y + 0.95); v.m.quaternion.copy(cam.quaternion); v.tubo.setDrawRange(0, Math.floor(e * v.n) * 36); if (v.t >= 1) { if (!v.fim) { v.fim = true; v.ok(); } if (!v.fica) { v.m.material.opacity = Math.max(0, v.m.material.opacity - dt * 3); v.linha.material.opacity = Math.max(0, v.linha.material.opacity - dt * 0.8); } } }
  for (let i = ondas.length; i--; ) { const o = ondas[i]; o.userData.t += dt / 0.9; o.scale.setScalar(0.4 + o.userData.t * 1.5); o.material.opacity = 1 - o.userData.t; if (o.userData.t >= 1) { cena.remove(o); ondas.splice(i, 1); } }
  for (const o of arcos.children) if (o.userData.c) { if (!calmo) o.userData.f = (o.userData.f + dt * 0.26) % 1; o.position.copy(o.userData.c.getPoint(calmo ? 0.7 : o.userData.f)); }
  const px = A / (2 * Math.tan((cam.fov * Math.PI) / 360) * olho.d), some = !!pauta;
  letreiros.forEach((l) => { const [x, y, z] = naTela(l.v), ver = z < 1 && px > 18 && !some && y > cimaH() && y < A - dockH && (l.lado < 0 ? x > ME + l.e.offsetWidth + 8 : x < L - MD - l.e.offsetWidth - 8); l.e.style.visibility = ver ? "visible" : "hidden"; l.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(${l.lado < 0 ? -100 : 0}%,-50%)`; });
  $("nomes").classList.toggle("longe", px < 60); $("nomes").style.setProperty("--l", Math.min(170, px * 2.25).toFixed(0) + "px");
  /* Etiquetas: quem fala e quem está em foco têm prioridade; ninguém cobre rosto, tela ou outra etiqueta, nem sai cortado */
  const caras = Object.values(LUGAR).filter((l) => l.b && l.b.visible).map((l) => { const [x, y] = naTela(l.cabeca); return { l, x, y, r: px * 0.42, h: px * l.tam * 0.72 }; }), postas = [...fixas], cruza = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  /* A tela da mesa cresce quando a câmera se afasta, para o número continuar legível */
  const pt = A / (2 * Math.tan((cam.fov * Math.PI) / 360) * cam.position.distanceTo(TV_C)), tl = T.MathUtils.clamp((L < 600 ? 146 : 236) / (pt * TELA_L), 1, 2.2); telao.scale.setScalar(tl); telao.position.y = -0.94 + (TELA_A * tl) / 2; const cabe = pt * TELA_L * tl < 215; if (cabe !== curta) { curta = cabe; escrever(...dizTela); }
  TV_C.y = holo.position.y + telao.position.y; const [mx, my, mz] = naTela(TV_C), tw = (pt * TELA_L * tl) / 2, th = (pt * TELA_A * tl) / 2; if (holo.visible && mz < 1) postas.push([mx - tw - 4, my - th - 4, mx + tw + 4, my + th + 4]);
  if (balao) { const b = $("balao"), [x, y] = naTela(balao), w = b.offsetWidth, h = b.offsetHeight, xx = T.MathUtils.clamp(x - w / 2, ME + 10, L - MD - w - 10), yy = Math.max(cimaH() + 8, y - h - 16); b.style.transform = `translate(${xx.toFixed(1)}px,${yy.toFixed(1)}px)`; b.style.setProperty("--bico", T.MathUtils.clamp(x - xx, 22, w - 22) + "px"); postas.push([xx, yy, xx + w, yy + h]); }
  const fila = Object.keys(etiquetas).map((id) => { const b = etiquetas[id], l = LUGAR[id], [x, y, z] = naTela(l.placa), alvo = !!foco && foco.has(id); return { id, b, l, x, y, z, alvo, w: b.offsetWidth / 2, h: b.offsetHeight / 2, n: (b.classList.contains("vez") ? 0 : alvo ? 1 : id === "dono" ? 2 : 3) * 100 + l.t }; }).sort((a, b) => a.n - b.n);
  for (const e of fila) {
    let ver = e.z < 1 && !some && (px > 46 || (e.id === "dono" && px > 13) || (foco && foco.size < 6 && e.alvo)) && e.x > -e.w && e.x < L + e.w; const cy = e.id === "dono" ? e.y - e.h : e.y, forte = e.n < 200, xx = forte ? T.MathUtils.clamp(e.x, ME + e.w + 6, L - MD - e.w - 6) : e.x, q = [xx - e.w, cy - e.h, xx + e.w, cy + e.h];
    ver &&= q[0] >= ME + 2 && q[2] <= L - MD - 2 && q[1] > cimaH() && q[3] < A - dockH + 6 && !postas.some((p) => cruza(p, q)) && (forte || !caras.some((c) => c.l !== e.l && c.l.t < e.l.t && cruza([c.x - c.r, c.y, c.x + c.r, c.y + c.h], q)));
    if (ver) { postas.push([q[0] - 3, q[1] - 2, q[2] + 3, q[3] + 2]); e.b.style.transform = `translate(${xx.toFixed(1)}px,${cy.toFixed(1)}px) translate(-50%,-50%)`; } e.b.style.visibility = ver ? "visible" : "hidden";
  }
  R.render(cena, cam);
}
medir(); margens(); addEventListener("resize", () => { medir(); margens(); painel(); if (!aberto && !pauta) inteiro(); });
let guardado = ""; try { guardado = localStorage.getItem("escritorio-tema") || ""; } catch {} const pede = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark");
Promise.all([document.fonts.ready, Promise.race([chegou, espera(2500)]), Promise.race([Promise.all(cargas), espera(9000)])]).then(() => { vestir(guardado || (pede === "light" ? "claro" : "escuro")); trocarAba(fresco() ? "vivo" : "dia"); Object.assign(olho, meta, { d: meta.d * (calmo ? 1 : 1.25), p: calmo ? meta.p : 0.62 }); requestAnimationFrame(quadro); aberta = true; $("carga").classList.add("foi"); if (!calmo && PASSOS.length) setTimeout(() => { if (modo === "dia" && !aberto && !so && !document.body.classList.contains("buscando") && idx >= PASSOS.length && !toca && !viagens.size) { toca = true; mostrar(seguinte(-1)); } }, 4200); });
}
