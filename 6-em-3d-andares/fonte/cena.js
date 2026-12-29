/* ================================================================== */
/* ESCRITÓRIO ON-LINE. Tudo nasce do bloco "dados", o mesmo do modelo. */
/* ================================================================== */
{
const T = THREE, $ = (id) => document.getElementById(id), D0 = ctDados(DADOS), E = ler(avVeste(D0)), AG = E.agentes; let BASE = E.atualizado ?? Date.now(), ZERO = inicioDoDia(BASE);
const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches, igual = (a, b) => liso(a) === liso(b), achar = (n) => AG.find((a) => igual(a.nome, n));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"), din = (n) => (E.moeda === "USD" ? "US$ " : "R$ ") + n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const vezesDaBase = () => vezesDoDia(E, BASE).filter((v) => !achar(v.rotina.agente)?.apoio); let vezes = vezesDaBase(), PTS = pontos(E, vezes, BASE);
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
let PASSOS = passosDoDia();
/** O que cada um diria, só com o que está nos dados. */
function fala(a) {
  const ev = E.eventos.find((x) => igual(x.agente, a.nome)), pt = PTS.find((p) => igual(p.agente, a.nome)), px = proximas(E, Date.now(), 7 * DIA).find((v) => igual(v.rotina.agente, a.nome)), f = [];
  if (pt) f.push("Para conferir: " + pt.titulo + ".");
  else if (ev && ev.quando) f.push((ev.quando >= ZERO ? "Às " + hora(ev.quando) : "Em " + dia(ev.quando)) + ": " + ev.texto + ".");
  else if (a.ultima) f.push("Minha última atividade foi em " + dia(a.ultima) + ", às " + hora(a.ultima) + ".");
  if (px && !px.rotina.ate) f.push("Próxima: " + px.rotina.nome + ", " + nomeDoDia(px.quando, Date.now()).toLowerCase() + " às " + hora(px.quando) + ".");
  return f.join(" ") || "Trabalho quando me chamam. A data da minha última atividade não está registrada.";
}

/* ---------- Palco ---------- */
let R;
try { R = new T.WebGLRenderer({ canvas: $("cena"), antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { $("carga").innerHTML = "<p>Este navegador não abriu a cena em 3D. Tente em outro navegador ou aparelho.</p>"; throw new Error("sem WebGL"); }
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false;
const cena = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.5, 200), ceu = new T.HemisphereLight("#fff", "#cbb394", 1.6), sol = new T.DirectionalLight("#fff3dc", 2.4);
sol.position.set(-14, 26, 20); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 5, far: 70 }); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.03; cena.add(ceu, sol, sol.target);
/* Materiais que mudam entre o dia e a noite: [dia, noite, brilho à noite]. */
const MAT = {}, CORES = { piso: ["#F1E9DC", "#1d3a56"], beira: ["#FFFDF8", "#143049"], chao: ["#D9E4E4", "#12293f"], frente: ["#FFFDF8", "#1c344c"], tampo: ["#C48F5E", "#8a5c3c"], metal: ["#8d99a6", "#6c7987"], couro: ["#2f3a45", "#1d2732"], folha: ["#4C8064", "#3f6f58"], folha2: ["#6FA184", "#4f8269"], vaso: ["#B85C4E", "#8f463b"], petroleo: ["#0E6A7E", "#0c5567"], ouro: ["#C9A961", "#C9A961", 0.25], papel: ["#FFFFFF", "#d9dee4"], rack: ["#12304a", "#0b1d30"], fio: ["#C9A961", "#E3C684", 0.9], vidro: ["#BFDDE6", "#3a7f92"], sofa: ["#7A8B7F", "#55675b"], lona: ["#6B2E3E", "#6B2E3E"] };
for (const k in CORES) MAT[k] = new T.MeshStandardMaterial({ color: CORES[k][0], roughness: k === "ouro" || k === "metal" ? 0.4 : 0.85, metalness: k === "ouro" || k === "metal" ? 0.35 : 0 });
MAT.vidro.transparent = true; MAT.vidro.opacity = 0.28; MAT.vidro.depthWrite = false;
const TONS = ["#0A4D5C", "#6B2E3E", "#7A8B7F", "#B85C4E", "#C9A961", "#26466B"];
const malha = (g, m, x, y, z, sombra = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sombra; o.receiveShadow = true; return o; };
const caixa = (l, a, p, m, x, y, z, r = 0.05) => malha(r ? new T.RoundedBoxGeometry(l, a, p, 3, Math.min(r, a / 2.01, l / 2.01, p / 2.01)) : new T.BoxGeometry(l, a, p), m, x, y, z);
function telinha(l, a, pinta) { const c = document.createElement("canvas"); c.width = l; c.height = a; pinta(c.getContext("2d"), l, a); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }

/* ---------- Planta: um degrau para cada par de equipes ---------- */
const PASSO_Z = 5.8, ALT = 1.05, VAO = 1.9, LARG = 2.4;
const mexeu = (t) => PASSOS.filter((p) => t.some((a) => a.id === p.de)).length;
const time = AG.filter((a) => !a.apoio), apoio = AG.filter((a) => a.apoio), EQUIPES = [...new Set(time.map((a) => a.equipe))].map((nome) => ({ nome, time: time.filter((a) => a.equipe === nome) }));
if (apoio.length) EQUIPES.push({ nome: "Bastidores", time: apoio });
const solo = EQUIPES.length % 2 ? EQUIPES.find((q) => q.time.length === 1) : null, BLOCOS = [];
EQUIPES.filter((q) => q !== solo).sort((a, b) => (a.nome === "Bastidores") - (b.nome === "Bastidores") || mexeu(b.time) - mexeu(a.time) || b.time.length - a.time.length).forEach((q) => { for (let i = 0; i < q.time.length; i += 4) BLOCOS.push({ nome: q.nome, time: q.time.slice(i, i + 4) }); });
const ANDARES = Math.ceil(BLOCOS.length / 2), TOPO = ANDARES, zDo = (t) => 1.6 - t * PASSO_Z, yDo = (t) => (t + 1) * ALT, META = VAO / 2 + 4 * LARG + 0.5;
const letreiros = [], LUGAR = {}, clicaveis = [], mundo = new T.Group(); cena.add(mundo);

/* Piso, degraus e trilhas de luz */
const fundoZ = zDo(TOPO) - 3.1, frenteZ = 12.4;
mundo.add(caixa(META * 2 + 0.8, 0.5, frenteZ - fundoZ + 0.4, MAT.chao, 0, -0.25, (frenteZ + fundoZ) / 2, 0.2));
for (let t = 0; t <= TOPO; t++) {
  const z0 = fundoZ, z1 = zDo(t) + 2.1, y = yDo(t);
  mundo.add(caixa(META * 2, ALT, z1 - z0, MAT.beira, 0, y - ALT / 2, (z0 + z1) / 2, 0.06), caixa(META * 2 - 0.1, 0.04, z1 - z0 - 0.1, MAT.piso, 0, y + 0.01, (z0 + z1) / 2, 0));
  mundo.add(malha(new T.BoxGeometry(META * 2, 0.05, 0.05), MAT.fio, 0, y - 0.05, z1 + 0.02, false), malha(new T.BoxGeometry(META * 2 - 1.4, 0.02, 0.05), MAT.fio, 0, y + 0.04, zDo(t) + 1.45, false));
  for (let k = 1; k < 4; k++) mundo.add(caixa(VAO, ALT - (k * ALT) / 4, 0.34, MAT.piso, 0, y - ALT + (ALT - (k * ALT) / 4) / 2, z1 + 0.17 + (k - 1) * 0.34, 0.02));
}
/* Panorama atrás da sala do gerente */
function panorama(noite) {
  return telinha(2048, 620, (g, l, a) => {
    let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, ceuG = g.createLinearGradient(0, 0, 0, a), c = noite ? ["#061226", "#0A4D5C", "#A06A5E"] : ["#7DB6D0", "#C6E1E8", "#FBE9CB"];
    c.forEach((x, i) => ceuG.addColorStop([0, 0.62, 1][i], x)); g.fillStyle = ceuG; g.fillRect(0, 0, l, a);
    const ax = l * 0.76, ay = a * 0.24, h = g.createRadialGradient(ax, ay, 20, ax, ay, 210); h.addColorStop(0, noite ? "rgba(243,233,210,.5)" : "rgba(255,246,214,.95)"); h.addColorStop(1, "rgba(255,246,214,0)"); g.fillStyle = h; g.fillRect(0, 0, l, a); g.fillStyle = noite ? "#F6EEDB" : "#FFFBEA"; g.beginPath(); g.arc(ax, ay, 46, 0, 7); g.fill();
    if (noite) { g.fillStyle = "#fff"; for (let i = 0; i < 90; i++) { g.globalAlpha = r() * 0.7; g.fillRect(r() * l, r() * a * 0.45, 2, 2); } g.globalAlpha = 1; }
    [[0.62, 58, noite ? "#17485d" : "#A9C9D3"], [0.45, 76, noite ? "#0d2c44" : "#7FA6B4"], [0.3, 98, noite ? "#061527" : "#4F7C8D"]].forEach(([alt, larg, cor], camada) => { let x = -20; while (x < l) { const w = larg * (0.6 + r() * 0.8), hh = a * alt * (0.45 + r() * 0.6); g.fillStyle = cor; g.fillRect(x, a - hh, w, hh); if (r() > 0.7) g.fillRect(x + w / 2 - 2, a - hh - 34, 4, 34); if (camada) { g.fillStyle = noite ? "#EBCB8C" : "rgba(255,255,255,.35)"; for (let yy = a - hh + 14; yy < a - 10; yy += 19) for (let xx = x + 9; xx < x + w - 11; xx += 16) if (r() > (noite ? 0.62 : 0.4)) g.fillRect(xx, yy, 7, 9); } x += w + r() * 12; } });
  });
}
const vistaDia = panorama(false), vistaNoite = panorama(true), janela = new T.Mesh(new T.PlaneGeometry(META * 2 - 0.4, 6.6), new T.MeshBasicMaterial({ map: vistaDia }));
janela.position.set(0, yDo(TOPO) + 3.3, fundoZ + 0.22); mundo.add(janela);
for (let i = 0; i <= 6; i++) mundo.add(caixa(0.16, 6.8, 0.2, MAT.beira, -META + 0.2 + (i * (META * 2 - 0.4)) / 6, yDo(TOPO) + 3.4, fundoZ + 0.32, 0.03));
mundo.add(caixa(META * 2, 0.34, 1.5, MAT.beira, 0, yDo(TOPO) + 6.9, fundoZ + 0.8, 0.08), malha(new T.BoxGeometry(META * 2 - 0.6, 0.05, 0.08), MAT.fio, 0, yDo(TOPO) + 6.72, fundoZ + 1.5, false));

/* Folhagem */
const folha = (() => { const g = new T.SphereGeometry(0.5, 8, 8); g.scale(0.3, 1, 0.09); g.translate(0, 0.5, 0); return g; })();
function planta(x, y, z, e = 1) { const g = new T.Group(); g.add(malha(new T.CylinderGeometry(0.3, 0.22, 0.52, 18), MAT.vaso, 0, 0.26, 0)); for (let i = 0; i < 11; i++) { const f = malha(folha, i % 2 ? MAT.folha : MAT.folha2, 0, 0.5, 0); f.rotation.set(0.18 + (i % 3) * 0.24, i * 2.4, 0, "YXZ"); f.scale.setScalar(0.85 + (i % 4) * 0.17); g.add(f); } g.position.set(x, y, z); g.scale.setScalar(e); mundo.add(g); }
for (let t = 0; t < TOPO; t++) { planta(-META + 0.35, yDo(t), zDo(t) - 1.7, 1.15); planta(META - 0.35, yDo(t), zDo(t) - 1.7, 1.15); }
planta(-META + 0.7, yDo(TOPO), zDo(TOPO) - 1.6, 1.7); planta(META - 0.7, yDo(TOPO), zDo(TOPO) - 1.6, 1.7);

/* Pessoas: retrato recortado, sempre de frente para a câmera */
const carregador = new T.TextureLoader(), TEX = {}, viradas = [];
const textura = (p) => TEX[p] || (TEX[p] = (() => { const t = carregador.load(RETRATOS[p]); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; })());
const iniciais = (n) => n.replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join("");
function busto(p, nome, tam) {
  const m = new T.MeshBasicMaterial({ map: p ? textura(p) : telinha(256, 256, (g) => { g.fillStyle = "#0E6A7E"; g.beginPath(); g.arc(128, 138, 104, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "700 84px Manrope,Texto,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(iniciais(nome), 128, 144); }), transparent: true, alphaTest: 0.35 });
  const o = new T.Mesh(new T.PlaneGeometry(tam, tam), m); viradas.push(o); return o;
}
const TEM_CADEIRA = /^(?!u-|helena|teo|clara|vera|dante|nina|lua|bia|estela|mel|malu|gerente|olivia|raul|yumi|iris|nora|celia|caio|lia|bento)/, TEM_NOTE = /^(caio|gerente-notebook)$/;
function posto(id, nome, persona, x, t, tom, grande, fora) {
  const y = yDo(t), z = zDo(t), g = new T.Group(), l = grande ? 4.3 : 2.06, tam = grande ? 2.9 : 2.05, corpo = grande ? 1.05 : 0.95, m = new T.MeshStandardMaterial({ color: tom, roughness: 0.8 });
  g.position.set(x, y, z); g.userData.id = id;
  g.add(caixa(l, 0.09, 1.02, MAT.tampo, 0, corpo, 0.3), caixa(l - 0.18, corpo - 0.08, 0.08, MAT.frente, 0, (corpo - 0.08) / 2, 0.66, 0.03), caixa(l - 0.18, 0.09, 0.1, m, 0, corpo - 0.12, 0.67, 0.02), caixa(0.07, corpo, 0.8, MAT.frente, -l / 2 + 0.12, corpo / 2, 0.24, 0.02), caixa(0.07, corpo, 0.8, MAT.frente, l / 2 - 0.12, corpo / 2, 0.24, 0.02));
  if (!persona || !TEM_CADEIRA.test(persona)) g.add(caixa(grande ? 1.5 : 1.06, grande ? 1.9 : 1.35, 0.16, MAT.couro, 0, corpo + (grande ? 0.75 : 0.5), -0.66, 0.16));
  const b = busto(persona, nome, tam); b.position.set(grande ? 0 : -0.06, corpo + tam / 2 - 0.02, -0.38); b.visible = !fora; b.userData.id = id; g.add(b);
  const luz = new T.MeshStandardMaterial({ color: "#7d8a96", emissive: "#8fe0ea", emissiveIntensity: 0 });
  if (!persona || !TEM_NOTE.test(persona)) { const n = new T.Group(); n.add(caixa(0.62, 0.42, 0.03, MAT.metal, 0, 0.23, 0, 0.02), malha(new T.CircleGeometry(0.05, 16), luz, 0, 0.23, 0.018, false), caixa(0.64, 0.025, 0.4, MAT.metal, 0, 0.012, -0.18, 0.01)); n.children[0].rotation.x = 0; n.position.set(grande ? 1.35 : 0.62, corpo + 0.05, 0.5); n.rotation.y = -0.12; g.add(n); }
  if (grande) { g.add(malha(new T.CylinderGeometry(0.02, 0.02, 0.7, 8), MAT.ouro, -1.75, corpo + 0.38, 0.2), malha(new T.CylinderGeometry(0.15, 0.27, 0.26, 20, 1, true), MAT.fio, -1.75, corpo + 0.8, 0.2)); }
  else g.add(malha(new T.CylinderGeometry(0.065, 0.055, 0.15, 14), m, -0.78, corpo + 0.12, 0.42));
  const papeis = new T.Group(); papeis.position.set(grande ? -1.05 : -0.5, corpo + 0.05, 0.46); g.add(papeis);
  mundo.add(g); clicaveis.push(g); LUGAR[id] = { id, nome, x, y, z, t, g, b, luz, papeis, corpo, tam, tom, cabeca: new T.Vector3(x, y + corpo + tam, z), frente: new T.Vector3(x, y, z + 1.45), placa: new T.Vector3(x, y + corpo * 0.45, z + 0.75), brilho: 0 };
}
BLOCOS.forEach((q, i) => {
  const t = Math.floor(i / 2), lado = i % 2 ? 1 : -1, tom = TONS[i % TONS.length], n = q.time.length, l = n * LARG, xc = lado * (VAO / 2 + 0.1 + l / 2);
  mundo.add(caixa(l - 0.12, 0.03, 3, new T.MeshStandardMaterial({ color: tom, roughness: 1, transparent: true, opacity: 0.55 }), xc, yDo(t) + 0.035, zDo(t) - 0.25, 0));
  q.time.forEach((a, k) => posto(a.id, a.nome, E.rostos[a.id], lado * (VAO / 2 + 0.1 + (k + 0.5) * LARG), t, tom, false, a.estado === "fora"));
  const e = document.createElement("span"); e.textContent = q.nome; $("nomes").append(e); letreiros.push({ e, v: new T.Vector3(xc, yDo(t), zDo(t) + 1.62) });
});
posto("dono", E.dono, E.personaDono, 0, TOPO, "#C9A961", true, false);
if (solo) posto(solo.time[0].id, solo.time[0].nome, E.rostos[solo.time[0].id], -5.6, TOPO, "#0A4D5C", false, false);

/* Memória: um armário que acende a cada registro */
const LEDS = [], mem = new T.Group(), mx = 6.4; mem.userData.id = "memoria"; mem.position.set(mx, yDo(TOPO), zDo(TOPO) - 0.6);
for (let k = 0; k < 3; k++) { mem.add(caixa(1.12, 2.7, 0.9, MAT.rack, (k - 1) * 1.2, 1.35, 0, 0.06)); for (let j = 0; j < 7; j++) { const m = new T.MeshStandardMaterial({ color: "#2c4a63", emissive: "#8fe0ea", emissiveIntensity: 0 }); mem.add(malha(new T.BoxGeometry(0.88, 0.2, 0.03), m, (k - 1) * 1.2, 2.4 - j * 0.33, 0.46, false)); LEDS[j * 3 + k] = m; } }
mundo.add(mem); clicaveis.push(mem); LUGAR.memoria = { id: "memoria", nome: "Memória", x: mx, y: yDo(TOPO), z: zDo(TOPO), t: TOPO, g: mem, cabeca: new T.Vector3(mx, yDo(TOPO) + 2.7, zDo(TOPO)), frente: new T.Vector3(mx, yDo(TOPO), zDo(TOPO) + 1.45), placa: new T.Vector3(mx, yDo(TOPO) + 3.1, zDo(TOPO) - 0.6), brilho: 0 };
/* Mural de medições, ao lado do gerente */
let feitas = vezes.filter((v) => v.estado === "feita").length, devidas = feitas + vezes.filter((v) => v.estado === "sem registro").length;
const mural = new T.Group(); mural.userData.id = "mural"; mural.position.set(solo ? -8.7 : -6.2, yDo(TOPO), zDo(TOPO) - 0.9);
mural.add(caixa(3.1, 2.1, 0.12, MAT.couro, 0, 2, 0, 0.05), caixa(0.1, 1, 0.1, MAT.metal, -1, 0.5, 0, 0), caixa(0.1, 1, 0.1, MAT.metal, 1, 0.5, 0, 0));
const muralT = () => telinha(876, 576, (g) => { g.fillStyle = "#0B1F3B"; g.fillRect(0, 0, 876, 576); [[String(PTS.length), PTS.length === 1 ? "ponto para conferir" : "pontos para conferir"], [feitas + " de " + devidas, "rotinas com registro"], [din(E.consumo.total), "gastos no ciclo"]].forEach(([n, t], i) => { g.fillStyle = "#E3C684"; g.font = "700 76px Manrope,Texto,sans-serif"; g.fillText(n, 44, 108 + i * 176); g.fillStyle = "#E8EDF1"; g.font = "500 40px Texto,sans-serif"; g.fillText(t, 44, 160 + i * 176); }); }), muralM = new T.Mesh(new T.PlaneGeometry(2.92, 1.92), new T.MeshBasicMaterial({ map: muralT() })); muralM.position.set(0, 2, 0.07); mural.add(muralM);
mundo.add(mural); clicaveis.push(mural); LUGAR.mural = { x: mural.position.x, y: yDo(TOPO), z: zDo(TOPO), g: mural, cabeca: new T.Vector3(mural.position.x, yDo(TOPO) + 3, zDo(TOPO)) };

/* Arena de reunião, na frente */
const MZ = 8.3, mesaR = new T.Group(); mesaR.position.set(0, 0, MZ);
{ const tampo = malha(new T.CylinderGeometry(2.5, 2.42, 0.13, 64), MAT.tampo, 0, 0.98, 0); tampo.scale.set(1.5, 1, 0.62); const pe = malha(new T.CylinderGeometry(0.5, 0.95, 0.95, 32), MAT.frente, 0, 0.48, 0), aro = malha(new T.TorusGeometry(4.5, 0.035, 8, 96), MAT.fio, 0, 0.03, 0, false); aro.rotation.x = Math.PI / 2; aro.scale.y = 0.7; const tapete = malha(new T.CylinderGeometry(4.4, 4.4, 0.03, 64), new T.MeshStandardMaterial({ color: "#0A4D5C", roughness: 1, transparent: true, opacity: 0.6 }), 0, 0.012, 0, false); tapete.scale.z = 0.7; mesaR.add(tampo, pe, aro, tapete); }
mundo.add(mesaR);
for (const s of [-1, 1]) { const g = new T.Group(); g.add(caixa(3.2, 0.42, 1.1, MAT.sofa, 0, 0.36, 0, 0.14), caixa(3.2, 0.9, 0.3, MAT.sofa, 0, 0.62, -0.5, 0.14), caixa(0.32, 0.66, 1.1, MAT.sofa, -1.5, 0.44, 0, 0.14), caixa(0.32, 0.66, 1.1, MAT.sofa, 1.5, 0.44, 0, 0.14), caixa(0.6, 0.42, 0.16, s < 0 ? MAT.vaso : MAT.ouro, -0.9, 0.76, -0.26, 0.08), malha(new T.CylinderGeometry(0.62, 0.62, 0.07, 32), MAT.tampo, 0, 0.42, 1.6), malha(new T.CylinderGeometry(0.05, 0.3, 0.4, 16), MAT.metal, 0, 0.2, 1.6)); g.position.set(s * 8, 0, 7.4); g.rotation.y = -s * 0.2; mundo.add(g); planta(s * 10.4, 0, 8.7, 1.4);  }
/* Luzes quentes da noite */
const quentes = []; [[-6, 0], [6, 0], [-6, 2], [6, 2], [0, TOPO]].forEach(([x, t]) => { const l = new T.PointLight("#ffcf8f", 0, 15, 1.6); l.position.set(x, yDo(Math.min(t, TOPO)) + 4, zDo(Math.min(t, TOPO)) + 1.2); cena.add(l); quentes.push(l); });

/* ---------- Tema ---------- */
let tema = "claro";
function vestir(t, guarda) { setTimeout(ligarCentral, 0);
  tema = t; const n = t === "escuro"; document.documentElement.classList.toggle("noite", n);
  for (const k in CORES) { const [d, e, b] = CORES[k]; MAT[k].color.set(n ? e : d); if (b) { MAT[k].emissive.set(e); MAT[k].emissiveIntensity = n ? b : 0.12; } }
  ceu.color.set(n ? "#7fa6c8" : "#ffffff"); ceu.groundColor.set(n ? "#14202e" : "#d9d2c6"); ceu.intensity = n ? 1.15 : 2.1; sol.color.set(n ? "#9fc0e6" : "#fff8ea"); sol.intensity = n ? 0.75 : 2.1; quentes.forEach((l) => (l.intensity = n ? 20 : 0));
  janela.material.map = n ? vistaNoite : vistaDia; R.shadowMap.needsUpdate = true;
  document.querySelectorAll("#temas button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === t)); if (guarda) try { localStorage.setItem("escritorio-tema", t); } catch {}
}
$("temas").innerHTML = [["claro", "Dia", I.sol], ["escuro", "Noite", I.lua]].map(([k, n, d]) => `<button data-t="${k}" aria-label="Tema ${k}">${ICO(d)}${n}</button>`).join(""); $("temas").onclick = (e) => { const b = e.target.closest("button"); if (b) vestir(b.dataset.t, true); };

/* ---------- Câmera: arrastar passeia, pinça ou roda aproxima, botão direito gira ---------- */
const olho = { x: 0, y: 2.6, z: -1, d: 34, a: 0, p: 0.42 }, meta = { ...olho }; let L = 1, A = 1, segue = !calmo;
const estreito = () => L < 820;
function inteiro() { const f = Math.tan((cam.fov * Math.PI) / 360), util = (estreito() ? 0.94 : 1) * (ctCaixa && L >= 760 ? (L - 388) / L : 1); Object.assign(meta, { x: 0, y: 1.1 + TOPO * 0.73, z: 1.6 - TOPO * PASSO_Z * 0.39, a: 0, p: 0.4, d: Math.max((META + 1.2) / (f * cam.aspect * util) + 5, 14 + TOPO * 7) }); if (L < 600) meta.d = Math.min(meta.d, 32 + TOPO * 5); }
function mirar(v, d, dy = 0) { Object.assign(meta, { x: v.x, y: v.y + dy, z: v.z, d, a: T.MathUtils.clamp(v.x * -0.012, -0.16, 0.16), p: 0.3 }); }
const perto = () => (estreito() ? 15 : 14);
function limites() { meta.d = T.MathUtils.clamp(meta.d, 7, 60); meta.x = T.MathUtils.clamp(meta.x, -META, META); meta.z = T.MathUtils.clamp(meta.z, fundoZ, 11); meta.y = T.MathUtils.clamp(meta.y, 0.8, yDo(TOPO) + 3); meta.a = T.MathUtils.clamp(meta.a, -0.65, 0.65); meta.p = T.MathUtils.clamp(meta.p, 0.12, 1.1); }
const tela = $("cena"), dedos = new Map(); let andou = 0, pin = 0;
tela.addEventListener("contextmenu", (e) => e.preventDefault());
tela.addEventListener("pointerdown", (e) => { tela.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); andou = dedos.size > 1 ? 99 : 0; pin = 0; tela.classList.add("pega"); });
tela.addEventListener("pointermove", (e) => {
  const d = dedos.get(e.pointerId); if (!d) { if (e.pointerType === "mouse") tela.classList.toggle("mao", !!alvo(e)); return; }
  const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; andou += Math.abs(dx) + Math.abs(dy); if (andou < 6) return; soltar();
  if (dedos.size === 2) { const [p, q] = [...dedos.values()], n = Math.hypot(p.x - q.x, p.y - q.y); if (pin) meta.d *= pin / n; pin = n; meta.a -= dx * 0.002; }
  else if (e.buttons === 2) { meta.a -= dx * 0.004; meta.p += dy * 0.004; }
  else { const k = (meta.d * Math.tan((cam.fov * Math.PI) / 360) * 2) / A; meta.x -= dx * k; meta.z -= dy * k * 0.9; meta.y = 1.4 + T.MathUtils.clamp((1.6 - meta.z) / PASSO_Z + 0.4, 0, TOPO + 0.6) * ALT; }
  limites();
});
const larga = (e) => { if (!dedos.delete(e.pointerId)) return; if (!dedos.size) tela.classList.remove("pega"); if (e.type === "pointerup" && andou < 6) { const id = alvo(e); if (id) abrir(id); else fechar(); } };
tela.addEventListener("pointerup", larga); tela.addEventListener("pointercancel", larga);
tela.addEventListener("wheel", (e) => { e.preventDefault(); soltar(); meta.d *= Math.exp(e.deltaY * 0.0012); limites(); }, { passive: false });
const raio = new T.Raycaster(), pt = new T.Vector2();
function alvo(e) { pt.set((e.clientX / L) * 2 - 1, 1 - (e.clientY / A) * 2); raio.setFromCamera(pt, cam); for (const h of raio.intersectObjects(clicaveis, true)) { if (!h.object.visible) continue; let o = h.object; while (o && !o.userData.id) o = o.parent; if (o) return o.userData.id; } return ""; }
function soltar() { if (segue) { segue = false; const b = $("segue"); if (b) b.setAttribute("aria-pressed", "false"); } }

/* ---------- Nomes e balões, presos aos lugares ---------- */
const etiquetas = {};
for (const id in LUGAR) { if (id === "mural") continue; const b = document.createElement("button"); b.className = id === "dono" ? "chefe" : ""; b.onclick = () => abrir(id); $("nomes").append(b); etiquetas[id] = b; }
let balao = null; const v3 = new T.Vector3(), naTela = (v) => { v3.copy(v).project(cam); return [((v3.x + 1) / 2) * L, ((1 - v3.y) / 2) * A, v3.z]; };
function dizer(onde, titulo, h, texto) { const b = $("balao"); balao = onde; b.hidden = !onde; if (onde) b.innerHTML = `<b>${h ? `<span>${esc(h)}</span>` : ""}${esc(titulo)}</b><p>${esc(texto)}</p>`; }

/* ---------- Trajetos: do posto ao corredor, pelos degraus, até o destino ---------- */
function caminho(a, b) {
  const p = [a.clone()], sobe = (z) => { let t = -1; for (let k = 0; k <= TOPO; k++) if (z <= zDo(k) + 2.1) t = k; return t; }, h = (z) => { const t = sobe(z); if (t >= TOPO) return yDo(TOPO); const borda = zDo(t + 1) + 2.1, y0 = t < 0 ? 0 : yDo(t); return z < borda + 1.05 ? y0 + ALT * (1 - (z - borda) / 1.05) : y0; };
  if (Math.abs(a.z - b.z) < 0.1) { p.push(b.clone()); } else { const dir = Math.sign(b.z - a.z), n = Math.ceil(Math.abs(b.z - a.z) / 0.35); p.push(new T.Vector3(0, a.y, a.z)); for (let i = 1; i < n; i++) { const z = a.z + ((b.z - a.z) * i) / n; p.push(new T.Vector3(0, h(z), z)); } p.push(new T.Vector3(0, b.y, b.z)); if (Math.abs(b.x) > 0.1) p.push(b.clone()); }
  const c = new T.CurvePath(); for (let i = 1; i < p.length; i++) c.add(new T.LineCurve3(p[i - 1].clone().setY(p[i - 1].y + 0.1), p[i].clone().setY(p[i].y + 0.1))); return c;
}
const viagens = new Set();
function medalha(id, doc) {
  const l = LUGAR[id], a = AG.find((x) => x.id === id), p = id === "dono" ? E.personaDono : a && E.rostos[id];
  const t = telinha(256, 256, (g) => { const pinta = () => { g.clearRect(0, 0, 256, 256); g.save(); g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fillStyle = "#0E5468"; g.fill(); g.clip(); if (p && img.complete) g.drawImage(img, -50, 6, 356, 356); else { g.fillStyle = "#fff"; g.font = "700 90px Manrope,sans-serif"; g.textAlign = "center"; g.fillText(iniciais(l.nome), 128, 160); } g.restore(); g.lineWidth = 11; g.strokeStyle = "#E3C684"; g.beginPath(); g.arc(128, 128, 114, 0, 7); g.stroke(); if (doc) { g.fillStyle = "#FFFDF8"; g.strokeStyle = "#B85C4E"; g.lineWidth = 7; g.fillRect(150, 172, 96, 68); g.strokeRect(150, 172, 96, 68); g.beginPath(); g.moveTo(152, 176); g.lineTo(198, 212); g.lineTo(244, 176); g.stroke(); } }; const img = new Image(); if (p) { img.onload = () => { pinta(); t.needsUpdate = true; }; img.src = RETRATOS[p]; } setTimeout(pinta); });
  const o = new T.Mesh(new T.PlaneGeometry(1.35, 1.35), new T.MeshBasicMaterial({ map: t, transparent: true, depthTest: false })); o.renderOrder = 20; return o;
}
/** Leva a medalha de um ponto a outro. Devolve uma promessa que termina na chegada. */
function viajar(id, para, { ms = 2100, doc = false, volta = false, fica = false } = {}) {
  return new Promise((ok) => {
    const de = volta || LUGAR[id].frente, c = caminho(de, para), n = 140, tubo = new T.TubeGeometry(c, n, 0.055, 6), linha = new T.Mesh(tubo, new T.MeshBasicMaterial({ color: tema === "claro" ? "#B85C4E" : "#F0CD84", transparent: true, depthTest: false })), m = medalha(id, doc); linha.renderOrder = 10; tubo.setDrawRange(0, 0); cena.add(linha, m);
    viagens.add({ m, linha, c, tubo, n, ms: calmo ? 1 : ms, t: 0, fica, ok, fim: false });
  });
}
function limpar() { for (const v of viagens) { cena.remove(v.m, v.linha); v.tubo.dispose(); v.m.material.map.dispose(); } viagens.clear(); ondas.forEach((o) => cena.remove(o)); ondas.length = 0; dizer(null); }
const ondas = []; function onda(v) { const o = new T.Mesh(new T.RingGeometry(0.9, 1, 48), new T.MeshBasicMaterial({ color: "#E3C684", transparent: true, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.copy(v).setY(v.y + 0.12); o.userData.t = 0; cena.add(o); ondas.push(o); }

/* ---------- Estado da cena num momento do dia ---------- */
function pintarAte(i, vez) {
  const fim = i >= PASSOS.length, ja = PASSOS.slice(0, i + 1), regs = ja.filter((p) => p.viaja && p.para === "memoria").length;
  LEDS.forEach((m, k) => (m.emissiveIntensity = k < regs ? 0.95 : 0));
  for (const id in etiquetas) {
    const l = LUGAR[id], b = etiquetas[id], a = AG.find((x) => x.id === id), meus = ja.filter((p) => p.de === id), u = meus[meus.length - 1]; let nota = "", falta = false;
    if (id === "dono") { const n = ja.filter((p) => p.viaja && p.para === "dono").length; nota = n ? plural(n, "entrega recebida", "entregas recebidas") : E.papel; empilha(l, n); }
    else if (id === "memoria") nota = plural(regs, "registro", "registros");
    else { falta = !!u?.falta; nota = falta ? "Sem registro às " + hora(u.quando) : u ? "Registro às " + hora(u.quando) : fim ? (a.ultima ? (a.ultima >= ZERO ? "Ativo às " + hora(a.ultima) : "Ativo em " + dia(a.ultima)) : "Última: sem data") : ""; const vivo = meus.some((p) => !p.falta) || (fim && a.ultima >= ZERO && a.ultima !== null); l.luz.emissiveIntensity = vivo ? 1 : 0; l.vivo = vivo; empilha(l, meus.filter((p) => !p.falta).length); }
    b.innerHTML = `<em>${esc(l.nome)}</em>` + (nota ? `<small>${esc(nota)}</small>` : ""); b.className = (id === "dono" ? "chefe " : "") + (falta ? "falta " : "") + (id === vez ? "vez" : "");
  }
  setTimeout(ctCena, 0);
}
const folhaG = new T.BoxGeometry(0.42, 0.035, 0.32);
function empilha(l, n) { while (l.papeis.children.length > Math.min(8, n)) l.papeis.remove(l.papeis.children[0]); while (l.papeis.children.length < Math.min(8, n)) { const k = l.papeis.children.length, f = malha(folhaG, MAT.papel, 0, 0.02 + k * 0.04, 0, false); f.rotation.y = ((k * 7) % 5) * 0.09 - 0.18; l.papeis.add(f); } }

/* ---------- Modo 1: o dia ---------- */
let modo = "", vez = 0, idx = PASSOS.length, toca = false, relogio = 0; const espera = (ms) => new Promise((r) => setTimeout(r, ms));
async function mostrar(i) {
  const eu = ++vez; idx = i; limpar(); const p = PASSOS[i]; pintarAte(i, p?.de); barraDia(); destacar(p ? [p.de, p.viaja ? p.para : ""] : null);
  if (!p) { if (segue) inteiro(); return; }
  const l = LUGAR[p.de]; if (segue) { const d = p.viaja ? LUGAR[p.para] : l, meio = l.cabeca.clone().lerp(d.cabeca, 0.4), v = Math.max(Math.abs(l.x - d.x) / Math.max(0.5, cam.aspect) * 1.9, Math.abs(l.z - d.z) * 1.1); mirar(meio.setY(meio.y - 1), Math.max(perto() + 3, Math.min(estreito() ? 34 : 27, v + 14))); }
  dizer(l.cabeca, p.viaja ? l.nome + " para " + nomeDe(p.para) : l.nome, hora(p.quando), p.texto);
  if (p.viaja) { await espera(900); if (eu !== vez) return; await viajar(p.de, LUGAR[p.para].frente, { doc: true }); if (eu !== vez) return; onda(LUGAR[p.para].frente); LUGAR[p.para].brilho = 1; await espera(1300); } else { onda(l.frente); await espera(2400); }
  if (eu === vez && toca) { if (i + 1 < PASSOS.length) mostrar(i + 1); else { toca = false; mostrar(PASSOS.length); } }
}
function barraDia() {
  if (modo !== "dia") return; const n = PASSOS.length, fim = idx >= n, p = PASSOS[idx], a0 = PASSOS[0]?.quando ?? 0, a1 = Math.max(a0 + 1, BASE), pos = (q) => ((q - a0) / (a1 - a0)) * 100;
  if (!n) { $("barra").innerHTML = `<div class="narra"><b>Nada registrado em ${dia(BASE)}.</b><span>Quando houver eventos, o dia passa por aqui.</span></div>`; return; }
  $("barra").innerHTML = `<div class="toca"><button class="redondo" id="play" aria-label="${toca ? "Pausar" : fim ? "Ver o dia acontecer" : "Continuar"}">${ICO(toca ? I.pausa : I.toca)}</button><div class="relogio"><b>${hora(fim ? BASE : p.quando)}</b><span>${fim ? "Retrato de " : "Revendo "}${dia(BASE)}</span></div><div class="narra" aria-live="polite">${fim ? `<b>${esc(PTS.length ? plural(PTS.length, "ponto para você conferir", "pontos para você conferir") : "Nada depende de você")}</b><span>Toque em ▸ para ver os ${n} momentos do dia, em ordem.</span>` : `<b>${esc(p.quem)}${p.viaja ? " para " + esc(nomeDe(p.para)) : ""}</b><span>${esc(p.texto)}</span>`}</div><div class="cmd"><button id="segue" aria-pressed="${segue}" aria-label="Câmera segue a ação" title="Câmera segue a ação">${ICO(I.segue)}</button><button id="ant" aria-label="Momento anterior">${ICO(I.ant)}</button><button id="prox" aria-label="Próximo momento"${fim ? " disabled" : ""}>${ICO(I.prox)}</button></div><div class="regua"><i style="width:${fim ? 100 : pos(p.quando)}%"></i>${PASSOS.map((x, k) => `<button data-k="${k}" style="left:${pos(x.quando)}%" class="${k <= idx ? "ja" : ""}${k === idx ? " aqui" : ""}${x.falta ? " falta" : ""}" aria-label="${esc(hora(x.quando) + ", " + x.texto)}" title="${esc(hora(x.quando) + " " + x.texto)}"></button>`).join("")}</div></div>`;
}
$("barra").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return; const n = PASSOS.length, para = (k) => { toca = false; mostrar(Math.max(0, Math.min(n, k))); };
  if (b.id === "play") { if (toca) { toca = false; vez++; barraDia(); } else { toca = true; fechar(); mostrar(idx >= n ? 0 : idx); } }
  else if (b.id === "ant") para(idx - 1); else if (b.id === "prox") para(idx + 1); else if (b.dataset.k) para(+b.dataset.k);
  else if (b.id === "segue") { segue = !segue; b.setAttribute("aria-pressed", segue); if (segue && idx < n) mostrar(idx); }
  else if (b.dataset.eq) reunir(+b.dataset.eq); else if (b.id === "encerra") { encerrar(); barraReuniao(); inteiro(); } else if (b.dataset.f) { filtro = b.dataset.f; conexoes(); }
});
/** Escurece quem não participa do momento. */
let foco = null; function destacar(ids) { foco = ids ? new Set(ids) : null; }

/* ---------- Modo 2: conexões ---------- */
const arcos = new T.Group(); cena.add(arcos); let filtro = "tudo";
const ligacoes = () => { const m = {}; E.eventos.forEach((x) => { const a = achar(x.agente); if (!a) return; const p = destino(x.para), k = a.id + ">" + p; if (a.id !== p) (m[k] ||= { de: a.id, para: p, n: 0, tipo: "troca", foco: "" }).n++; }); E.revisoes.forEach((r) => { const a = achar(r.revisor); if (a) r.revisa.forEach((n) => { const b = achar(n); if (b) m[a.id + "r" + b.id] = { de: a.id, para: b.id, n: 1, tipo: "revisao", foco: r.foco }; }); }); return Object.values(m); }; let LIGA = ligacoes();
function conexoes(so) {
  arcos.clear(); const ver = LIGA.filter((l) => (so ? l.de === so || l.para === so : filtro === "tudo" || l.tipo === filtro)), cor = { troca: tema === "claro" ? "#0A4D5C" : "#6FD0DF", revisao: tema === "claro" ? "#B85C4E" : "#F0CD84" };
  ver.forEach((l, i) => { const a = LUGAR[l.de].cabeca, b = LUGAR[l.para].cabeca, m = a.clone().lerp(b, 0.5); m.y = Math.max(a.y, b.y) + 0.9 + a.distanceTo(b) * 0.13; const c = new T.QuadraticBezierCurve3(a, m, b), o = new T.Mesh(new T.TubeGeometry(c, 48, 0.03 + Math.min(6, l.n) * 0.014, 8), new T.MeshBasicMaterial({ color: cor[l.tipo], transparent: true, opacity: 0.85, depthTest: false })); o.renderOrder = 8; const s = new T.Mesh(new T.SphereGeometry(0.15, 14, 14), new T.MeshBasicMaterial({ color: tema === "claro" ? "#0B1F3B" : "#fff", depthTest: false })); s.renderOrder = 9; s.userData = { c, f: (i * 0.37) % 1 }; arcos.add(o, s); });
  destacar(ver.length ? ver.flatMap((l) => [l.de, l.para]) : null);
  if (modo === "rede") { const ini = Math.min(...E.eventos.map((x) => x.quando || Infinity)), t = LIGA.filter((l) => l.tipo === "troca"), r = LIGA.length - t.length; $("barra").innerHTML = `<div class="narra"><b>Quem conversa com quem</b><span>As bolinhas mostram o sentido. Quanto mais grossa a linha, mais trocas. Toque em alguém para ver só as dele.</span></div><div class="fila">${[["tudo", "Tudo"], ["troca", plural(t.reduce((s, l) => s + l.n, 0), "troca registrada", "trocas registradas") + (isFinite(ini) ? " desde " + dia(ini) : "")], ["revisao", plural(r, "revisão combinada", "revisões combinadas")]].map(([k, n]) => `<button data-f="${k}" aria-pressed="${filtro === k && !so}">${k === "tudo" ? "" : `<i style="width:18px;height:4px;border-radius:2px;background:${cor[k]}"></i>`}${n}</button>`).join("")}</div>`; }
}

/* ---------- Modo 3: reunião ---------- */
let sentados = [];
function barraReuniao(i = -1, txt) { if (modo !== "reuniao") return; $("barra").innerHTML = `<div class="narra"><b>${i < 0 ? "Chame uma equipe para a mesa" : esc(EQUIPES[i].nome) + " na mesa"}</b><span>${txt || "Cada um conta o que tem registrado e o que vem a seguir."}</span></div><div class="fila">${i < 0 ? "" : `<button id="encerra">Encerrar</button>`}${EQUIPES.map((q, k) => `<button data-eq="${k}" aria-pressed="${k === i}">${esc(q.nome)}</button>`).join("")}</div>`; }
function encerrar() { vez++; limpar(); sentados.forEach((s) => { mundo.remove(s.o); viradas.splice(viradas.indexOf(s.o), 1); LUGAR[s.a.id].b.visible = s.a.estado !== "fora"; }); sentados = []; destacar(null); pintarAte(PASSOS.length); }
async function reunir(i) {
  encerrar(); fechar(); const eu = vez, q = EQUIPES[i], t = q.time.slice(0, 7), n = t.length; barraReuniao(i, "As falas são montadas com os registros de " + dia(BASE) + ", " + hora(BASE) + ".");
  mirar(new T.Vector3(0, 1.5, 4), estreito() ? 24 : 21); meta.p = 0.36; const lugar = (k) => { const x = n > 1 ? (k / (n - 1) - 0.5) * Math.min(6, (n - 1) * 1.75) : 0; return new T.Vector3(x, 0, MZ - 1.55 * Math.sqrt(1 - (x / 3.75) ** 2) - 0.1); };
  await Promise.all(t.map(async (a, k) => { await espera(calmo ? 0 : 160 * k); if (eu !== vez) return; const p = lugar(k); LUGAR[a.id].b.visible = false; await viajar(a.id, p, { ms: 1800 }); if (eu !== vez) return; const o = busto(E.rostos[a.id], a.nome, 2.05); o.position.set(p.x, 0.98 + 0.93, p.z); mundo.add(o); sentados.push({ a, o, p }); onda(p); }));
  if (eu !== vez) return; for (const v of [...viagens]) { cena.remove(v.m, v.linha); viagens.delete(v); }
  mirar(new T.Vector3(0, 1.7, MZ - 1), estreito() ? 19 : 14); meta.p = 0.24;
  for (const a of t) { const s = sentados.find((x) => x.a === a); if (!s || eu !== vez) return; sentados.forEach((x) => (x.fala = x === s)); dizer(new T.Vector3(s.p.x, 3.1, s.p.z), a.nome, "", fala(a)); await espera(Math.max(3600, fala(a).length * 48)); if (eu !== vez) return; }
  sentados.forEach((x) => (x.fala = false)); dizer(null); const pts = PTS.filter((p) => t.some((a) => igual(a.nome, p.agente)));
  barraReuniao(i, pts.length ? "Fica com você: " + esc(pts.map((p) => p.titulo).join("; ")) + "." : "Nada desta equipe depende de você.");
}

/* ---------- Ficha ---------- */
const rosto = (p, n) => (p ? `<span class="rosto"><img src="${RETRATOS[p]}" alt=""></span>` : `<span class="rosto" style="display:grid;place-items:center;color:#fff;font-weight:700">${esc(iniciais(n))}</span>`);
const linhaEv = (x) => `<div class="linha"><span class="h">${x.quando ? (x.quando >= ZERO ? hora(x.quando) : dia(x.quando)) : ""}</span><span><span class="n">${esc(x.texto)}</span><span class="sub">${esc(x.agente)} para ${esc(nomeDe(destino(x.para)))}</span></span></div>`;
const linhaAg = (a, s) => `<button class="linha" data-ag="${esc(a.id)}">${rosto(E.rostos[a.id], a.nome)}<span><span class="n">${esc(a.nome)}</span><span class="sub">${esc(s)}</span></span></button>`;
let aberto = "";
function mostrarFicha(h) { $("miolo").innerHTML = h; $("ficha").hidden = false; $("ficha").scrollTop = 0; }
function fechar() { $("ficha").hidden = true; if (aberto) { aberto = ""; if (modo === "rede") conexoes(); else { arcos.clear(); if (!toca) destacar(null); } } }
function abrir(id) {
  if (sentados.length) { encerrar(); barraReuniao(); } if (toca) { toca = false; vez++; limpar(); barraDia(); } else if (modo === "dia") { vez++; limpar(); } aberto = id; const l = LUGAR[id]; const c = l.cabeca.clone(); c.y -= 1.3; mirar(c, perto()); if (!estreito()) meta.x += 2.1; else { meta.y -= 1.5; meta.d = 13; }
  if (id === "memoria") { destacar(["memoria"]); mostrarFicha(`<h2>Memória</h2><p class="sub">Tudo o que os agentes registraram, do mais novo ao mais antigo.</p>${E.eventos.map(linhaEv).join("") || "<p>Nada registrado ainda.</p>"}`); return; }
  if (id === "mural") { const o = [...AG].sort((a, b) => b.custo - a.custo), top = o[0]?.custo || 1, pr = projecao(E, BASE); destacar(["mural"]); mostrarFicha(`<h2>Medições</h2><p class="sub">Retrato de ${dia(BASE)}, ${hora(BASE)}.</p><div class="num"><div><b>${din(E.consumo.total)}</b><span>no ciclo</span></div>${pr ? `<div><b>${din(pr)}</b><span>estimados até o fim</span></div>` : ""}<div><b>${feitas} de ${devidas}</b><span>rotinas com registro</span></div><div><b>${PTS.length}</b><span>para conferir</span></div></div><h3>Consumo por agente</h3>${o.map((a) => `<button class="linha" data-ag="${esc(a.id)}"><span style="flex:1"><span class="n">${esc(a.nome)}</span><span class="nivel" style="display:block"><i style="width:${(a.custo / top) * 100}%"></i></span></span><span class="h">${din(a.custo)}</span></button>`).join("")}`); return; }
  if (id === "dono") { destacar(["dono"]); mostrarFicha(`<div class="quem">${rosto(E.personaDono, E.dono)}<div><h2>${esc(E.dono)}</h2><p class="sub">${esc(E.papel)}</p></div></div><h3>${PTS.length ? "Precisa de você" : "Nada depende de você agora"}</h3>${PTS.map((p) => { const a = achar(p.agente), k = p.link || a?.link; return `<div class="linha"><span></span><span><span class="n">${esc(p.titulo)}</span><span class="sub">${esc(p.detalhe)}</span>${k ? `<span class="acoes" style="margin-top:8px"><a href="${esc(k)}">Abrir conversa com ${esc(p.agente)}</a></span>` : ""}</span></div>`; }).join("")}<h3>Entregas para você</h3>${E.eventos.filter((x) => ehDono(x.para)).map(linhaEv).join("") || '<p class="sub">Nenhuma nos registros.</p>'}`); return; }
  const a = AG.find((x) => x.id === id), ev = E.eventos.filter((x) => igual(x.agente, a.nome) || igual(x.para, a.nome)), ro = E.rotinas.filter((r) => igual(r.agente, a.nome)), li = LIGA.filter((k) => k.de === id || k.para === id), soma = AG.reduce((s, x) => s + x.custo, 0), quando = (r) => (r.frequencia || (r.dias.join() === "1,2,3,4,5" ? "seg a sex" : r.dias.length ? r.dias.map((d) => DIAS[d]).join(", ") : "todo dia")) + ", " + (r.ate ? "de " + r.horas[0] + " a " + r.ate : r.horas.join(" e "));
  conexoes(id); destacar([id, ...li.flatMap((k) => [k.de, k.para])]);
  mostrarFicha(`<div class="quem">${rosto(E.rostos[id], a.nome)}<div><h2>${esc(a.nome)}</h2><p class="sub">${esc(a.cargo)}</p><p class="sub">${esc(a.apoio ? "Bastidores" : a.equipe)}</p></div></div><div class="acoes"><button class="cheio" data-chama="${esc(id)}">Chamar à minha mesa</button><button data-avatar="${esc(a.nome)}">Trocar avatar</button>${a.link ? `<a href="${esc(a.link)}">Abrir conversa</a>` : ""}</div><div class="num"><div><b>${a.ultima ? (a.ultima >= ZERO ? hora(a.ultima) : dia(a.ultima)) : "Sem data"}</b><span>última atividade</span></div>${a.temCusto ? `<div><b>${din(a.custo)}</b><span>no ciclo${soma ? ", " + Math.round((a.custo / soma) * 100) + "%" : ""}</span></div>` : ""}</div>${li.length ? `<h3>Com quem se conecta</h3>${li.map((k) => { const o = k.de === id ? k.para : k.de, x = AG.find((y) => y.id === o), s = k.tipo === "troca" ? plural(k.n, "troca registrada", "trocas registradas") : k.de === id ? "Revisa. " + k.foco : "É quem revisa. " + k.foco; return x ? linhaAg(x, s) : `<button class="linha" data-ag="${o}"><span></span><span><span class="n">${o === "dono" ? esc(E.dono) : "Memória"}</span><span class="sub">${esc(s)}</span></span></button>`; }).join("")}` : ""}<h3>Rotinas</h3>${ro.map((r) => `<div class="linha"><span></span><span><span class="n">${esc(r.nome)}</span><span class="sub">${esc(quando(r))}</span></span></div>`).join("") || '<p class="sub">Trabalha só quando chamado.</p>'}${ev.length ? `<h3>Histórico</h3>${ev.map(linhaEv).join("")}` : ""}`);
}
const semAcento = (s) => liso(s);
function lista() { if (sentados.length || modo === "reuniao") { encerrar(); barraReuniao(); inteiro(); } if (toca) { toca = false; vez++; limpar(); barraDia(); } aberto = "lista"; mostrarFicha(`<h2>${plural(time.length, "agente", "agentes")}</h2><input id="busca" type="search" placeholder="Buscar por nome ou função" aria-label="Buscar agente"><div id="achados"></div>`); const f = () => { const q = semAcento($("busca").value); $("achados").innerHTML = AG.filter((a) => semAcento(a.nome + a.cargo + a.equipe).includes(q)).map((a) => linhaAg(a, a.cargo)).join("") || '<p class="sub">Ninguém com esse nome.</p>'; }; $("busca").oninput = f; f(); }
$("miolo").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.ag) abrir(b.dataset.ag); else if (b.dataset.chama) chamar(b.dataset.chama); else if (b.dataset.avatar) avAbrir(b.dataset.avatar); });
/** Traz o agente até a mesa do gerente, para contar o que tem registrado. */
async function chamar(id) {
  if (modo !== "dia") trocar("dia"); const eu = ++vez, a = AG.find((x) => x.id === id), d = LUGAR.dono.frente.clone(); d.x += LUGAR[id].x < 0 ? -1.6 : 1.6; $("ficha").hidden = true; aberto = ""; arcos.clear(); limpar(); toca = false; idx = PASSOS.length; pintarAte(idx); barraDia(); destacar([id, "dono"]); inteiro(); LUGAR[id].b.visible = false;
  const volta = () => (LUGAR[id].b.visible = a.estado !== "fora"); await viajar(id, d, { ms: 2300, fica: true }); if (eu !== vez) return volta();
  onda(d); mirar(new T.Vector3(d.x * 0.5, d.y + 1.7, d.z), perto()); dizer(d.clone().setY(d.y + 1.9), a.nome, "", fala(a)); await espera(Math.max(5200, fala(a).length * 60)); if (eu !== vez) return volta();
  limpar(); await viajar(id, LUGAR[id].frente, { ms: 1700, volta: d }); volta(); if (eu !== vez) return; limpar(); destacar(null); inteiro();
}

/* ---------- Modos e botões ---------- */
function trocar(m) {
  toca = false; if (sentados.length || modo) encerrar(); modo = m; idx = PASSOS.length; $("ficha").hidden = true; aberto = ""; arcos.clear(); destacar(null); for (const a of AG) LUGAR[a.id].b.visible = a.estado !== "fora"; pintarAte(PASSOS.length); inteiro();
  document.querySelectorAll("#modos button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); if (m === "dia") barraDia(); else if (m === "rede") { filtro = "tudo"; conexoes(); } else barraReuniao();
}
$("modos").innerHTML = [["dia", "O dia", I.dia], ["rede", "Conexões", I.rede], ["reuniao", "Reunião", I.mesa]].map(([k, n, d]) => `<button data-m="${k}">${ICO(d)}${n}</button>`).join(""); $("modos").onclick = (e) => { const b = e.target.closest("button"); if (b) trocar(b.dataset.m); };
$("mais").innerHTML = ICO(I.mais); $("menos").innerHTML = ICO(I.menos); $("tudo").innerHTML = ICO(I.tudo); $("lista").innerHTML = ICO(I.gente); $("fecha").innerHTML = ICO(I.x);
/* ---------- Avatares: troca o rosto em cena, sem recarregar ---------- */
function ligarAvatares() { avLigar([{ nome: E.dono, sub: E.papel, rosto: E.personaDono }, ...AG.map((a) => ({ nome: a.nome, sub: a.cargo || a.equipe, rosto: E.rostos[a.id] || "" }))], tema !== "escuro", () => { const n = ler(avVeste(D0)); E.rostos = n.rostos; E.personaDono = n.personaDono; for (const id in LUGAR) { const l = LUGAR[id], p = id === "dono" ? E.personaDono : E.rostos[id]; if (!l.b) continue; const o = busto(p, l.nome, l.tam); viradas.splice(viradas.indexOf(o), 1); l.b.material.map = o.material.map; l.b.material.needsUpdate = true; } ligarAvatares(); if (aberto && aberto !== "lista" && aberto !== "mural" && !$("ficha").hidden) abrir(aberto); else if (aberto === "lista") lista(); }); }
$("avatares").innerHTML = ICO("M10 11a4 4 0 100-8 4 4 0 000 8zM3 20c.5-4 3-6 7-6 1 0 1.900.100 2.700.400M15 17h6l-2-2M21 20h-6l2 2"); $("avatares").onclick = () => { ligarAvatares(); avAbrir(); }; ligarAvatares();
/* ---------- No claude.ai, as trocas ficam no próprio link; fora dele, neste navegador ---------- */
if (window.claude?.use) {
  const usa = (n) => window.claude.use(n).catch(() => null), limpa = (m) => Object.fromEntries(Object.entries(m || {}).filter(([, p]) => typeof p === "string")); let banco = null, cofre = null, fila = Promise.resolve(), pend = 0, salvo = "", l1 = false, l2 = false; const nosLink = new Map(), subidos = new Map(), chave = (m) => JSON.stringify(Object.entries(m).sort());
  const depois = (f) => { pend++; fila = fila.then(f).catch(() => avPinta("Não consegui guardar no link agora. A troca vale até você fechar a página.")).finally(() => { pend--; }); };
  avNuvem = { lida: false, texto: "Buscando as trocas que você já guardou…", nota: "As trocas ficam guardadas neste link, na sua conta, e aparecem nos seus outros aparelhos. ",
    salva() {
      if (!banco) return; const ids = new Set(av.meus.map((m) => m.id));
      for (const m of av.meus) if (!nosLink.has(m.id) && !subidos.has(m.id) && m.img.startsWith("data:")) { subidos.set(m.id, ""); depois(async () => { if (!cofre) throw 0; try { const [c, d] = m.img.split(","), r = await cofre.upload(new Blob([Uint8Array.from(atob(d), (x) => x.charCodeAt(0))], { type: c.slice(5, c.indexOf(";")) })); subidos.set(m.id, r.id); await banco.doc("rostos/" + m.id).set({ nome: m.nome, asset: r.id, criado: Date.now() }); } catch (e) { subidos.delete(m.id); throw e; } }); }
      for (const id of new Set([...nosLink.keys(), ...subidos.keys()])) if (!ids.has(id)) depois(async () => { const a = nosLink.get(id) || subidos.get(id); nosLink.delete(id); subidos.delete(id); await banco.doc("rostos/" + id).delete(); if (a && cofre) await cofre.delete(a).catch(() => {}); });
      const t = JSON.stringify(av.mapa); if (chave(av.mapa) !== salvo) { salvo = chave(av.mapa); depois(async () => { try { await banco.doc("avatares/estado").set({ mapa: JSON.parse(t) }); } catch (e) { salvo = ""; throw e; } }); }
    },
    async baixa(t) { const s = await usa("downloads"); if (!s) return avPinta("Este navegador não deixou baixar daqui."); try { await s.save({ filename: "minhas-personas.json", data: new Blob([t], { type: "application/json" }) }); } catch { avPinta("O arquivo não foi baixado."); } } };
  const mostra = () => { avRefaz(); if (avTela.t !== "envio") avPinta(); }, lida = () => { if (l1 && l2 && !avNuvem.lida) { avNuvem.lida = true; mostra(); } }, caiu = () => { avNuvem.texto = "Não consegui buscar o que você já guardou. Feche esta página e abra de novo."; if (!avNuvem.lida) avPinta(); };
  setTimeout(() => { if (!avNuvem?.lida) { avNuvem && (avNuvem.texto = "Ainda não consegui buscar o que você já guardou. Continuo tentando."); if (avTela.t !== "envio") avPinta(); } }, 10000);
  Promise.all([usa("db"), usa("assets")]).then(([b, c]) => { banco = b; cofre = c; if (!b) { avNuvem = null; avGuarda = false; return mostra(); }
    b.doc("avatares/estado").onSnapshot((s) => { if (!pend && !s.metadata.hasPendingWrites) { const n = limpa(s.exists ? s.data().mapa : {}), igualzinho = chave(n) === chave(av.mapa); salvo = chave(n); if (!igualzinho) { av.mapa = n; mostra(); } } if (!s.metadata.fromCache) { l1 = true; lida(); } }, caiu);
    b.collection("rostos").onSnapshot((q) => { const vem = q.docs.map((s) => ({ id: s.id, ...s.data() })).filter((d) => /^[\w-]+$/.test(d.asset || "")).sort((x, y) => (x.criado || 0) - (y.criado || 0)); if (!pend) { nosLink.clear(); vem.forEach((d) => { nosLink.set(d.id, d.asset); subidos.delete(d.id); RETRATOS["u-" + d.id] ||= "/_blob/" + d.asset; }); const antes = av.meus.map((m) => m.id).join(); av.meus = vem.map((d) => ({ id: d.id, nome: String(d.nome || "Sem nome"), img: RETRATOS["u-" + d.id] })); if (antes !== av.meus.map((m) => m.id).join()) mostra(); } if (!q.metadata.fromCache) { l2 = true; lida(); } }, caiu);
  });
}

$("mais").onclick = () => { soltar(); meta.d *= 0.78; limites(); }; $("menos").onclick = () => { soltar(); meta.d *= 1.28; limites(); }; $("tudo").onclick = () => { fechar(); inteiro(); }; $("lista").onclick = lista; $("fecha").onclick = () => { fechar(); inteiro(); };
addEventListener("keydown", (e) => { if (e.target.tagName === "INPUT") return; const k = { ArrowLeft: [-1.2, 0], ArrowRight: [1.2, 0], ArrowUp: [0, -1.2], ArrowDown: [0, 1.2] }[e.key]; if (k) { soltar(); meta.x += k[0]; meta.z += k[1]; limites(); } else if (e.key === "Escape") { fechar(); inteiro(); } });
$("nome").textContent = E.nome; 

/* ---------- Central: busca, ao vivo, alertas e passagens. O painel fica em central.ts; aqui está o que ele faz na cena ---------- */
/** Troca os dados com a cena aberta. Quem entrou no time agora ganha mesa na próxima abertura. */
CT.dados = (d) => {
  const n = ler(avVeste(d)); n.agentes.forEach((a) => { const o = AG.find((x) => igual(x.nome, a.nome)); if (o) Object.assign(o, a, { id: o.id, persona: o.persona, extras: a.extras.filter((x) => !/^sem registro$/i.test(x[0])) }); }); const { agentes, rostos, personaDono, ...resto } = n; Object.assign(E, resto);
  BASE = E.atualizado ?? Date.now(); ZERO = inicioDoDia(BASE); vezes = vezesDaBase(); PTS = pontos(E, vezes, BASE); PASSOS = passosDoDia(); LIGA = ligacoes(); feitas = vezes.filter((v) => v.estado === "feita").length; devidas = feitas + vezes.filter((v) => v.estado === "sem registro").length;
  toca = false; vez++; limpar(); idx = PASSOS.length; for (const a of AG) if (LUGAR[a.id] && !sentados.length) LUGAR[a.id].b.visible = a.estado !== "fora"; muralM.material.map.dispose(); muralM.material.map = muralT(); muralM.material.needsUpdate = true; pintarAte(idx); if (modo === "dia") barraDia(); else if (modo === "rede") conexoes(); if (aberto && LUGAR[aberto]) { const m = { ...meta }; abrir(aberto); Object.assign(meta, m); }
};
CT.foco = (nomes, um) => { const ids = nomes.map((n) => achar(n)?.id).filter((i) => LUGAR[i]); toca = false; vez++; limpar(); idx = PASSOS.length; pintarAte(idx); $("ficha").hidden = true; aberto = ""; arcos.clear(); if (modo === "dia") barraDia(); if (!ids.length) { destacar(null); return inteiro(); } destacar(ids); if (um) { const l = LUGAR[ids[0]], c = l.cabeca.clone(); c.y -= 1; mirar(c, perto() + 3); onda(l.frente); } else inteiro(); };
CT.abre = (nome) => { const a = achar(nome); if (a) abrir(a.id); };
CT.abriu = (sim) => { if (!sim) { destacar(null); limpar(); inteiro(); } else if (!ctSo && !aberto && !sentados.length) inteiro(); };
CT.leva = async (p) => {
  const a = achar(p.agente), para = p.para === "*dono" ? "dono" : p.para === "*memoria" ? "memoria" : achar(p.para)?.id, l = a && LUGAR[a.id], q = LUGAR[para]; if (!l || !q || sentados.length) return; toca = false; const eu = ++vez; limpar(); $("ficha").hidden = true; aberto = ""; arcos.clear(); if (modo === "dia") barraDia(); destacar([a.id, para]); if (segue) { const v = Math.max(Math.abs(l.x - q.x) / Math.max(0.5, cam.aspect) * 1.9, Math.abs(l.z - q.z) * 1.1), meio = l.cabeca.clone().lerp(q.cabeca, 0.4); mirar(meio.setY(meio.y - 1), Math.max(perto() + 3, Math.min(estreito() ? 34 : 27, v + 14))); }
  dizer(l.cabeca, `${a.nome} para ${nomeDe(para)}`, p.quando ? hora(p.quando) : "", p.texto); await espera(850); if (eu !== vez) return; if (a.id !== para) await viajar(a.id, q.frente, { doc: true, ms: 1900 }); if (eu !== vez) return; onda(q.frente); await espera(1400); if (eu !== vez) return; limpar(); destacar(null); inteiro();
};
for (const id in etiquetas) etiquetas[id].dataset.posto = id;
const ligarCentral = () => ctLigar({ claro: tema !== "escuro", refaz: () => {}, postos: AG.map((a) => ({ id: a.id, nome: a.nome })) });
if (window.claude?.use) window.claude.use("db").then(ctNuvem).catch(() => {});
let recuo = 0, sobe = 0;

/* ---------- Laço ---------- */
function medir() { L = innerWidth; A = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(L, A, false); cam.aspect = L / A; cam.updateProjectionMatrix(); }
const corA = new T.Color(), corB = new T.Color("#fff"); let antes = performance.now();
function quadro(agora) {
  requestAnimationFrame(quadro); if (document.hidden) { antes = agora; return; } const dt = Math.min(220, agora - antes) / 1000; antes = agora; const k = calmo ? 1 : 1 - Math.exp(-dt * 3.4);
  for (const c in olho) olho[c] += (meta[c] - olho[c]) * k;
  cam.position.set(olho.x + Math.sin(olho.a) * Math.cos(olho.p) * olho.d, olho.y + Math.sin(olho.p) * olho.d, olho.z + Math.cos(olho.a) * Math.cos(olho.p) * olho.d); cam.lookAt(olho.x, olho.y, olho.z); cam.updateMatrixWorld();
  // Barras cobrem o rodapé: sobe um pouco a cena para o meio ficar livre.
  recuo += ((ctCaixa && L >= 760 ? -194 : 0) - recuo) * k; cam.setViewOffset(L, A, recuo, (sobe += ((estreito() ? (ctCaixa && L < 760 ? ctCaixa.offsetHeight / 2 - 50 : 0) : A * 0.035) - sobe) * k), L, A);
  const giro = olho.a; for (const o of viradas) o.rotation.y = giro;
  for (const id in LUGAR) { const l = LUGAR[id]; if (!l.b) continue; const on = !foco || foco.has(id), alvoC = on ? (tema === "escuro" && !l.vivo && !(foco && foco.has(id)) && id !== "dono" ? 0.72 : 1) : 0.42; corA.setScalar(alvoC); l.b.material.color.lerp(corA, k); l.brilho = Math.max(0, l.brilho - dt * 0.7); }
  sentados.forEach((s) => { const e = s.fala ? 1.08 : 1; s.o.scale.setScalar(s.o.scale.x + (e - s.o.scale.x) * k); });
  for (const v of viagens) { v.t = Math.min(1, v.t + (dt * 1000) / v.ms); const e = v.t < 0.5 ? 2 * v.t * v.t : 1 - Math.pow(-2 * v.t + 2, 2) / 2, p = v.c.getPointAt(e); v.m.position.copy(p).setY(p.y + 0.95); v.m.quaternion.copy(cam.quaternion); v.tubo.setDrawRange(0, Math.floor(e * v.n) * 36); if (v.t >= 1) { if (!v.fim) { v.fim = true; v.ok(); } if (!v.fica) { v.m.material.opacity = Math.max(0, v.m.material.opacity - dt * 3); v.linha.material.opacity = Math.max(0, v.linha.material.opacity - dt * 0.8); } } }
  for (let i = ondas.length; i--; ) { const o = ondas[i]; o.userData.t += dt / 0.9; o.scale.setScalar(0.4 + o.userData.t * 1.5); o.material.opacity = 1 - o.userData.t; if (o.userData.t >= 1) { cena.remove(o); ondas.splice(i, 1); } }
  for (const o of arcos.children) if (o.userData.c) { if (!calmo) o.userData.f = (o.userData.f + dt * 0.26) % 1; o.position.copy(o.userData.c.getPoint(calmo ? 0.7 : o.userData.f)); }
  const px = A / (2 * Math.tan((cam.fov * Math.PI) / 360) * olho.d), some = modo === "reuniao" && meta.z > 3;
  letreiros.forEach((l) => { const [x, y, z] = naTela(l.v), ver = z < 1 && px > 34 && !some && y > 60; l.e.style.visibility = ver ? "visible" : "hidden"; l.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; });
  $("nomes").classList.toggle("longe", px < 58); $("nomes").style.setProperty("--l", Math.min(170, px * 2.26).toFixed(0) + "px");
  for (const id in etiquetas) { const b = etiquetas[id], l = LUGAR[id], [x, y, z] = naTela(l.placa), ver = z < 1 && x > -60 && x < L + 60 && y > 60 && y < A + 20 && !some && (px > 35 || id === "dono" || (foco && foco.size < 6 && foco.has(id))); b.style.visibility = ver ? "visible" : "hidden"; if (ver) b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; }
  if (balao) { const b = $("balao"), [x, y] = naTela(balao), w = b.offsetWidth, h = b.offsetHeight, xx = T.MathUtils.clamp(x - w / 2, 10, L - w - 10), yy = Math.max(estreito() ? 124 : 78, y - h - 16); b.style.transform = `translate(${xx.toFixed(1)}px,${yy.toFixed(1)}px)`; b.style.setProperty("--bico", T.MathUtils.clamp(x - xx, 22, w - 22) + "px"); }
  R.render(cena, cam);
}
medir(); addEventListener("resize", () => { medir(); if (!aberto && !sentados.length) inteiro(); });
let guardado = ""; try { guardado = localStorage.getItem("escritorio-tema") || ""; } catch {} const pede = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
document.fonts.ready.then(() => { vestir(guardado || (pede === "dark" ? "escuro" : "claro")); trocar("dia"); Object.assign(olho, meta, { d: meta.d * (calmo ? 1 : 1.35), p: calmo ? meta.p : 0.7 }); requestAnimationFrame(quadro); $("carga").classList.add("foi"); if (!calmo && PASSOS.length) setTimeout(() => { if (modo === "dia" && !aberto && idx >= PASSOS.length && !toca) { toca = true; mostrar(0); } }, 3200); });
}
