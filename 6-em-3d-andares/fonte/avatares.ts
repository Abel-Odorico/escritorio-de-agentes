const AVATARES: any = { mapa: {}, meus: [] };
const AV: any = { chave: "escritorio-avatares-6", repete: false, grok: false, fundo: false, l: 340, a: 340, cadeira: "", lista: () => Object.keys(RETRATOS), poe: (k: string, img: string) => { RETRATOS[k] = img; }, html: (k: string) => `<img src="${avEsc(RETRATOS[k])}" alt="" style="transform:scale(1.4);transform-origin:50% 8%">` };
/* ------------------------------------------------------------------ */
/* AVATARES. Troca o rosto de cada agente e aceita imagem nova.        */
/* O nome e a função não mudam: o avatar é só o rosto.                 */
/* O que for trocado fica no navegador, quando ele permite guardar.    */
/* Para gravar no arquivo, use "Copiar para gravar" e troque a linha   */
/* const AVATARES, logo depois dos dados.                              */
/* ------------------------------------------------------------------ */
type AvMeu = { id: string; nome: string; img: string };
type AvEstado = { mapa: Record<string, string>; meus: AvMeu[] };
type AvPessoa = { nome: string; sub: string; rosto: string };
const avLiso = (s: unknown) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const AV_IMG = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
const avEsc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
/** Confere o que veio do navegador ou de um arquivo antes de usar. */
function avLimpo(v: any): AvEstado {
  const meus: AvMeu[] = [], mapa: Record<string, string> = {};
  for (const m of Array.isArray(v?.meus) ? v.meus : []) if (m && AV_IMG.test(m.img)) { const id = String(m.id).replace(/[^\w-]/g, "").slice(0, 40); if (id) meus.push({ id, nome: String(m.nome || "Sem nome").slice(0, 40), img: m.img }); }
  for (const [k, p] of Object.entries(v?.mapa || {})) if (typeof p === "string") mapa[avLiso(k)] = p;
  return { mapa, meus };
}
const avLer = (): unknown => { try { return JSON.parse(localStorage.getItem(AV.chave) || "null"); } catch { return null; } };
let av: AvEstado = avLimpo(avLer() || AVATARES), avPilha: string[] = [], avRefaz: () => void = () => {}, avGente: AvPessoa[] = [], avClaro = false, avCaixa: HTMLElement | null = null, avTela: any = {}, avEnvio: any = null, avGuarda = true;
av.meus.forEach((m) => AV.poe("u-" + m.id, m.img));
const avMeu = (p: string) => av.meus.find((m) => "u-" + m.id === p), avTem = (p: string) => AV.lista().includes(p) || !!avMeu(p);
const avNome = (p: string) => (p ? avMeu(p)?.nome || p.replace(/^u-/, "").replace(/-/g, " ").replace("oculos", "óculos").replace("paleto", "paletó").replace(/^./, (c) => c.toUpperCase()) : "Iniciais");
/** Aplica as trocas em cima dos dados, sem mexer neles. */
function avVeste(bruto: any): any {
  const veste = (a: any) => { const o = a && typeof a === "object" ? a : { nome: a }, p = av.mapa[avLiso(o.nome ?? o.name)]; if (!p || !avTem(p)) return a; const { imagem, image, ...resto } = o; return { ...resto, persona: p }; };
  if (Array.isArray(bruto)) return bruto.map(veste);
  if (!bruto || typeof bruto !== "object") return bruto;
  const o: any = { ...bruto }; for (const k of ["agentes", "agents", "bots"]) if (Array.isArray(o[k])) o[k] = o[k].map(veste); for (const k of ["dono", "owner"]) if (o[k]) o[k] = veste(o[k]); return o;
}
/** A página chama a cada desenho, para a seção saber quem está em cena. */
function avLigar(gente: AvPessoa[], claro: boolean, refaz: () => void) { avGente = gente.filter((a, i) => a.nome && gente.findIndex((b) => avLiso(b.nome) === avLiso(a.nome)) === i); avClaro = claro; avRefaz = refaz; }

let avNuvem: any = null;
function avGuardar() { if (avNuvem) { avNuvem.salva(); return; } try { localStorage.setItem(AV.chave, JSON.stringify(av)); avGuarda = true; } catch { avGuarda = false; } }
/** Toda troca passa por aqui: congela quem usa o quê, muda e redesenha a página. */
function avMuda(f: (m: Record<string, string>) => void, msg: string) {
  avPilha.push(JSON.stringify(av)); if (avPilha.length > 20) avPilha.shift(); const m: Record<string, string> = { ...av.mapa }; avGente.forEach((a) => { if (a.rosto) m[avLiso(a.nome)] = a.rosto; }); f(m); av.mapa = m; avPronto(msg);
}
function avPronto(msg: string) { avGuardar(); avRefaz(); setTimeout(() => avPinta(msg), 60); }
function avDar(nome: string, p: string) {
  const a = avGente.find((x) => x.nome === nome); if (!a || a.rosto === p) return; const outro = AV.repete ? undefined : avGente.find((x) => x.rosto === p), antes = a.rosto;
  avMuda((m) => { m[avLiso(nome)] = p; if (outro) { if (antes) m[avLiso(outro.nome)] = antes; else delete m[avLiso(outro.nome)]; } }, `${nome} agora usa ${avNome(p)}.${outro && antes ? ` ${outro.nome} ficou com ${avNome(antes)}.` : ""}`);
}

/* ---------- Imagem nova: o fundo sai no próprio aparelho, sem mandar a foto para nenhum serviço ---------- */
const avTinta = (l: number, a: number) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(l)); c.height = Math.max(1, Math.round(a)); return c; };
const avAbre = (src: string) => new Promise<HTMLImageElement>((ok, ruim) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ruim; i.src = src; });
const avScript = (src: string) => new Promise((ok, ruim) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ruim; document.head.append(s); });
let avMotor: any = null;
/** A pasta "recorte" pode estar ao lado da página ou um nível acima. Sem ela, a imagem entra em um círculo. */
async function avLigaMotor() { const w: any = window; for (const d of ["recorte/", "../recorte/"]) try { await avScript(d + "motor.js"); await avScript(d + "modelo.js"); return await w.RECORTE.abrir(); } catch { /* tenta a próxima pasta */ } throw new Error("sem recorte"); }
function avVazada(c: HTMLCanvasElement) { const g = avTinta(64, 64).getContext("2d")!; g.drawImage(c, 0, 0, 64, 64); const d = g.getImageData(0, 0, 64, 64).data; let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] < 40 ? 1 : 0; return n > 200; }
async function avSemFundo(c: HTMLCanvasElement) {
  avMotor ||= avLigaMotor(); let mascara: any; try { mascara = await avMotor; } catch (e) { avMotor = null; throw e; }
  const p = avTinta(320, 320), g = p.getContext("2d", { willReadFrequently: true })!; g.drawImage(c, 0, 0, 320, 320); const q = g.getImageData(0, 0, 320, 320), m = await mascara(q.data); let n = 0;
  for (let i = 0; i < m.length; i++) { const v = Math.max(0, Math.min(255, m[i] * 1.5 - 40)); q.data[i * 4 + 3] = v; n += v > 127 ? 1 : 0; } if (n < 2500) throw new Error("sem pessoa"); g.putImageData(q, 0, 0);
  const o = avTinta(c.width, c.height), h = o.getContext("2d")!; h.imageSmoothingQuality = "high"; h.drawImage(p, 0, 0, o.width, o.height); h.globalCompositeOperation = "source-in"; h.drawImage(c, 0, 0); return o;
}
/** Enquadramento inicial: a pessoa inteira, com o topo da cabeça perto do alto e a base no pé da imagem. */
function avEnquadra(c: HTMLCanvasElement, corte: boolean) {
  if (!corte) { const s = Math.min(c.width, c.height); return { cx: c.width / 2, cy: s / 2, t: s }; }
  const k = 100, g = avTinta(k, k).getContext("2d")!; g.drawImage(c, 0, 0, k, k); const d = g.getImageData(0, 0, k, k).data; let x0 = k, x1 = 0, y0 = k, y1 = 0; for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) if (d[(y * k + x) * 4 + 3] > 120) { x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); }
  const l = ((x1 - x0) / k) * c.width, a = ((y1 - y0) / k) * c.height, t = Math.min(Math.max(l * 1.06, Math.min(a, l * 1.15) * 1.08), Math.max(l, a) * 1.1); return { cx: ((x0 + x1) / 2 / k) * c.width, cy: (y0 / k) * c.height - t * 0.06 + t / 2, t };
}
function avDesenha(c: HTMLCanvasElement) {
  const g = c.getContext("2d")!, v = avEnvio, src = v.sem && v.corte ? v.corte : v.foto, q = v.q, L = c.width, H = c.height, cheio = !(v.sem && v.corte); g.clearRect(0, 0, L, H); g.imageSmoothingQuality = "high";
  if (AV.fundo) { const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, "#14607A"); f.addColorStop(1, "#0A1B33"); g.fillStyle = f; g.fillRect(0, 0, L, H); }
  if (AV.cadeira && v.cadeira) g.drawImage(v.cadeira, 0, 0, L, H);
  const lado = AV.fundo ? L : Math.round(L * (AV.cadeira ? 0.94 : 0.98)), x = (L - lado) / 2, y = AV.fundo ? 0 : H - lado, e = lado / q.t; g.save();
  if (cheio && !AV.fundo) { g.beginPath(); g.arc(L / 2, y + lado / 2, lado * 0.45, 0, 7); g.clip(); g.fillStyle = "#0E5468"; g.fill(); } else { g.beginPath(); g.rect(0, 0, L, H); g.clip(); }
  g.drawImage(src, x - (q.cx - q.t / 2) * e, y - (q.cy - q.t / 2) * e, src.width * e, src.height * e); g.restore();
  if (cheio && !AV.fundo) { g.lineWidth = L * 0.022; g.strokeStyle = "#C9A961"; g.beginPath(); g.arc(L / 2, y + lado / 2, lado * 0.45, 0, 7); g.stroke(); }
}
async function avRecebe(f: File | undefined, para: string) {
  if (!f) return; if (f.size > 25e6) return avPinta("Essa imagem passa de 25 MB. Escolha uma menor.");
  avTela = { t: "envio", para }; avEnvio = null; avPinta(); const u = URL.createObjectURL(f);
  try { const i = await avAbre(u), e = Math.min(1, 1200 / Math.max(i.naturalWidth, i.naturalHeight)), c = avTinta(i.naturalWidth * e, i.naturalHeight * e); c.getContext("2d")!.drawImage(i, 0, 0, c.width, c.height);
    const eu: any = { foto: c, corte: avVazada(c) ? c : null, sem: true, nome: f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").slice(0, 40), nota: "", cadeira: AV.cadeira ? await avAbre(AV.cadeira).catch(() => null) : null }; if (!eu.corte) eu.sem = false; eu.q = avEnquadra(c, !!eu.corte); eu.z = eu.q.t; avEnvio = eu;
    if (eu.corte) { eu.nota = "A imagem já veio sem fundo."; avPinta(); return; } if (AV.fundo) { eu.nota = "O fundo da foto fica."; avPinta(); return; }
    eu.nota = "Tirando o fundo no seu aparelho…"; avPinta(); try { const r = await avSemFundo(c); if (avEnvio !== eu) return; eu.corte = r; eu.sem = true; eu.q = avEnquadra(r, true); eu.z = eu.q.t; eu.nota = "Fundo retirado no seu aparelho."; } catch { eu.nota = "Aqui não deu para tirar o fundo. A foto entra em um círculo. Para entrar inteira, use um PNG sem fundo."; } if (avEnvio === eu) avPinta();
  } catch { avTela = { t: para ? "agente" : "lista", nome: para }; avPinta("Não consegui abrir essa imagem. Use JPG, PNG ou WEBP."); } finally { URL.revokeObjectURL(u); }
}
function avSalva() {
  const c = avTinta(AV.l, AV.a); avDesenha(c); let img = c.toDataURL("image/webp", 0.86); const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nome = (avCaixa!.querySelector("#av-nome") as HTMLInputElement).value.trim() || "Sem nome", para = (avCaixa!.querySelector("#av-para") as HTMLSelectElement).value;
  const antes = JSON.stringify(av); av.meus.push({ id, nome, img }); AV.poe("u-" + id, img); avEnvio = null; avTela = para ? { t: "agente", nome: para } : { t: "lista" };
  if (para) { avDar(para, "u-" + id); avPilha[avPilha.length - 1] = antes; } else { avPilha.push(antes); avPronto(`${nome} entrou nos avatares. Toque em um agente para usar.`); }
}
function avApaga(p: string) { avPilha.push(JSON.stringify(av)); av.meus = av.meus.filter((m) => "u-" + m.id !== p); for (const k in av.mapa) if (av.mapa[k] === p) delete av.mapa[k]; if (avNuvem) avPilha = []; avPronto("Avatar apagado."); }

/* ---------- Levar para outro lugar ---------- */
const avDado = async (u: string) => u.startsWith("data:") ? u : new Promise<string>(async (ok, ruim) => { try { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = ruim; r.readAsDataURL(await (await fetch(u)).blob()); } catch (e) { ruim(e); } });
async function avBaixa() { const minhas: AvMeu[] = []; for (const m of av.meus) try { minhas.push({ ...m, img: await avDado(m.img) }); } catch { /* pula a imagem que não abriu */ } const t = JSON.stringify({ tipo: "personas-do-escritorio", alocacao: Object.fromEntries(avGente.filter((a) => a.rosto).map((a) => [a.nome, a.rosto])), minhas }, null, 1); if (avNuvem) return avNuvem.baixa(t); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "application/json" })); a.download = "minhas-personas.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
async function avCarrega(f: File | undefined) {
  if (!f) return; let d: any; try { d = JSON.parse(await f.text()); if (d.tipo !== "personas-do-escritorio") throw 0; } catch { return avPinta("Este arquivo não é de avatares do escritório."); }
  const novo = avLimpo({ mapa: d.alocacao, meus: d.minhas }); avPilha.push(JSON.stringify(av)); novo.meus.forEach((m) => { if (!avMeu("u-" + m.id)) { av.meus.push(m); AV.poe("u-" + m.id, m.img); } });
  let n = 0; for (const a of avGente) { const p = novo.mapa[avLiso(a.nome)]; if (p && avTem(p)) { av.mapa[avLiso(a.nome)] = p; n++; } } avPronto(n ? `Avatares carregados em ${n} ${n === 1 ? "pessoa" : "pessoas"}.` : "Os avatares entraram, mas nenhum agente daqui tem o mesmo nome dos que estão no arquivo.");
}
async function avCopia() {
  const usados = new Set(Object.values(av.mapa)), t = `Na página Escritório de Agentes, troque só a linha que começa com "const AVATARES" por esta e não mude mais nada:\n\nconst AVATARES: { mapa: Record<string, string>; meus: { id: string; nome: string; img: string }[] } = ${JSON.stringify({ mapa: av.mapa, meus: av.meus.filter((m) => usados.has("u-" + m.id)) })};`;
  try { await navigator.clipboard.writeText(t); avPinta("Copiado. Cole no Grok Bot, na conversa desta página."); } catch { avTela = { t: "texto", texto: t }; avPinta("Copie o texto abaixo."); }
}

/* ---------- A janela ---------- */
const AV_CSS = `.av-fundo{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:linear-gradient(rgba(4,10,20,.72),rgba(4,10,20,.72));font:400 16px/1.45 Texto,"Helvetica Neue",system-ui,sans-serif;text-align:left;--p:#0E2036;--b:#1B3650;--n:#33495F;--t:#FAF8F5;--s:#B8C2CC;--o:#E0C27A;color:var(--t);color-scheme:dark;}
.av-fundo.av-claro{--p:#FFFDF9;--b:#EFE8DC;--n:#D8CDBB;--t:#0B1F3B;--s:#4F5A66;--o:#85600F;color-scheme:light;}
.av-fundo *{box-sizing:border-box;min-width:0;}
.av-j{position:relative;width:min(860px,100%);max-height:100%;overflow:auto;overscroll-behavior:contain;border-radius:20px;padding:22px 24px 24px;background:linear-gradient(var(--p),var(--p));box-shadow:0 24px 70px rgba(0,0,0,.45);color:var(--t);}
.av-j h2{font:700 24px/1.15 Manrope,Texto,sans-serif;letter-spacing:-.02em;margin:0 52px 4px 0;padding:0;border:0;color:var(--t);}.av-j h3{font:700 16px/1.2 Manrope,Texto,sans-serif;margin:22px 0 10px;padding:0;border:0;color:var(--t);}.av-j p{margin:0;font-size:15px;color:var(--s);}
.av-j button,.av-j input,.av-j select,.av-j textarea{font:inherit;color:var(--t);margin:0;}
.av-j button{border:0;padding:0;background:none;cursor:pointer;box-shadow:none;}
.av-j :focus-visible{outline:3px solid var(--o);outline-offset:2px;}
.av-j .av-x{position:absolute;right:14px;top:14px;width:44px;height:44px;border-radius:12px;font-size:26px;line-height:1;}.av-j .av-x:hover{background:linear-gradient(var(--b),var(--b));}
.av-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px 6px;}
.av-j .av-c{display:grid;justify-items:center;align-content:start;gap:5px;padding:8px 4px;border-radius:12px;text-align:center;font-size:14px;font-weight:600;line-height:1.25;overflow-wrap:anywhere;}.av-j .av-c:hover{background:linear-gradient(var(--b),var(--b));}.av-j .av-c small{font-size:13px;font-weight:400;color:var(--s);}.av-j .av-c[aria-pressed=true] .av-r{outline:3px solid var(--o);outline-offset:2px;}
.av-r{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;overflow:hidden;background:linear-gradient(#1D5A70,#0A2238);color:#fff;font-weight:700;flex:none;}.av-r img,.av-r svg{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 0;max-width:none;margin:0;}
.av-q{display:flex;gap:14px;align-items:center;margin-top:4px;}.av-q .av-r{width:92px;height:92px;border-radius:18px;}
.av-a{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;}.av-j .av-a button{min-height:44px;padding:0 16px;border-radius:11px;border:1px solid var(--n);font-size:15px;font-weight:600;}.av-j .av-a button:hover{border-color:var(--o);}.av-j .av-a .av-f{background:linear-gradient(#C9A961,#C9A961);border-color:#C9A961;color:#0B1F3B;}
.av-j .av-v{min-height:44px;font-size:15px;font-weight:600;color:var(--s);}
.av-j .av-m{margin-top:14px;padding:10px 14px;border-radius:11px;background:linear-gradient(var(--b),var(--b));color:var(--t);}
.av-j label{display:block;font-size:14px;font-weight:600;color:var(--t);margin-top:14px;}.av-j input[type=text],.av-j select,.av-j textarea{display:block;width:100%;min-height:46px;margin-top:5px;padding:0 12px;border-radius:11px;border:1px solid var(--n);background:linear-gradient(var(--b),var(--b));font-size:16px;font-weight:400;}.av-j textarea{height:180px;padding:10px 12px;}.av-j input[type=range]{display:block;width:100%;height:36px;accent-color:#C9A961;}
.av-e{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:8px 26px;align-items:start;margin-top:12px;}.av-e canvas{display:block;width:100%;height:auto;border-radius:16px;background:linear-gradient(#1D5A70,#0A2238);touch-action:none;cursor:grab;}
@media(max-width:620px){.av-fundo{padding:0;align-items:flex-end;}.av-j{border-radius:20px 20px 0 0;padding:18px 16px 24px;max-height:94%;}.av-e{grid-template-columns:minmax(0,1fr);}.av-e canvas{width:210px;margin:0 auto;}}`.replace(/;/g, "!important;");
const avCara = (p: string, nome: string) => `<span class="av-r">${p ? AV.html(p) : avEsc(nome.split(/\s+/).map((x) => x[0]).slice(0, 2).join("").toUpperCase())}</span>`;
const avBotao = (d: string, v: string, p: string, nome: string, sub: string, on = false) => `<button type="button" class="av-c" data-${d}="${avEsc(v)}"${on ? ' aria-pressed="true"' : ""}>${avCara(p, nome)}<span>${avEsc(nome).replace(/_/g, "_<wbr>")}</span>${sub ? `<small>${avEsc(sub)}</small>` : ""}</button>`;
function avCorpo(): string {
  if (avNuvem && !avNuvem.lida) return `<h2>Avatares</h2><p role="status">${avEsc(avNuvem.texto)}</p>`;
  const desf = avPilha.length ? '<button type="button" data-f="desfaz">Desfazer</button>' : "", volta = `<button type="button" class="av-v" data-f="lista">‹ Todos os avatares</button>`;
  if (avTela.t === "texto") return `${volta}<h2>Gravar no arquivo</h2><textarea readonly>${avEsc(avTela.texto)}</textarea>`;
  if (avTela.t === "agente") {
    const a = avGente.find((x) => x.nome === avTela.nome); if (a) { const usa = (p: string) => avGente.filter((x) => x.rosto === p && x !== a).map((x) => x.nome), todos = [...av.meus.map((m) => "u-" + m.id).reverse(), ...AV.lista().filter((p) => !p.startsWith("u-"))], cara = (p: string) => { const u = usa(p); return avBotao("dar", p, p, avNome(p), u.length ? (u.length > 1 ? `${u.length} agentes` : u[0]) : "", p === a.rosto); }, livres = todos.filter((p) => p !== a.rosto && !usa(p).length), uso = todos.filter((p) => p !== a.rosto && usa(p).length);
      return `${volta}<div class="av-q">${avCara(a.rosto, a.nome)}<div><h2>${avEsc(a.nome)}</h2><p>${avEsc(a.sub)}</p><p>Avatar: ${avEsc(avNome(a.rosto))}</p></div></div><div class="av-a"><button type="button" class="av-f" data-f="arquivo">Adicionar imagem</button>${avMeu(a.rosto) ? `<button type="button" data-f="apaga">${avTela.certeza ? "Toque de novo para apagar" : "Apagar este avatar"}</button>` : ""}${desf}</div>@@${livres.length ? `<h3>Livres</h3><div class="av-g">${livres.map(cara).join("")}</div>` : ""}${uso.length ? `<h3>${AV.repete ? "Já em uso em outro agente" : "Em uso, os dois trocam"}</h3><div class="av-g">${uso.map(cara).join("")}</div>` : ""}`; }
  }
  if (avTela.t === "envio") {
    if (!avEnvio) return `${volta}<h2>Preparando a imagem…</h2>`;
    return `${volta}<h2>Ajuste o avatar</h2><p>Arraste a imagem para posicionar.</p><div class="av-e"><canvas width="${AV.l * 2}" height="${AV.a * 2}" aria-label="Prévia do avatar"></canvas><div><p role="status">${avEsc(avEnvio.nota)}</p><label>Aproximar<input id="av-zoom" type="range" min="40" max="260" value="${Math.round((avEnvio.z / avEnvio.q.t) * 100)}"></label><label>Nome do avatar<input id="av-nome" type="text" maxlength="40" autocomplete="off" value="${avEsc(avEnvio.nome)}"></label><label>Usar em<select id="av-para"><option value="">Ninguém por enquanto</option>${avGente.map((a) => `<option${a.nome === avTela.para ? " selected" : ""}>${avEsc(a.nome)}</option>`).join("")}</select></label><div class="av-a"><button type="button" class="av-f" data-f="salva">Salvar avatar</button><button type="button" data-f="lista">Cancelar</button></div></div></div>`;
  }
  const soltos = av.meus.filter((m) => !avGente.some((a) => a.rosto === "u-" + m.id));
  return `<h2>Avatares</h2><p>Toque em um agente para trocar o rosto. O nome e a função continuam os mesmos.</p><div class="av-a"><button type="button" class="av-f" data-f="arquivo">Adicionar avatar</button>${desf}</div>@@<h3>Escritório</h3><div class="av-g">${avGente.map((a) => avBotao("quem", a.nome, a.rosto, a.nome, avNome(a.rosto))).join("")}</div>${soltos.length ? `<h3>Seus avatares ainda sem agente</h3><div class="av-g">${soltos.map((m) => avBotao("solto", "u-" + m.id, "u-" + m.id, m.nome, avTela.solto === "u-" + m.id ? "Toque de novo para apagar" : "Apagar")).join("")}</div>` : ""}<h3>Guardar e levar</h3><p>${avNuvem ? avNuvem.nota : avGuarda ? "As trocas ficam guardadas neste navegador. " : "Aqui não dá para guardar: as trocas valem até fechar a página. "}${AV.grok ? "No Grok Bot, use Copiar para gravar, para a troca ficar no arquivo da página." : "Para levar a outra versão do escritório, baixe o arquivo e carregue lá."}</p><div class="av-a">${AV.grok ? '<button type="button" data-f="copia">Copiar para gravar</button>' : ""}<button type="button" data-f="baixa">Baixar meus avatares</button><button type="button" data-f="carrega">Carregar arquivo</button>${Object.keys(av.mapa).length ? '<button type="button" data-f="original">Voltar aos rostos originais</button>' : ""}</div>`;
}
function avPinta(msg = "") {
  if (!avCaixa) return; const j = avCaixa.querySelector(".av-j") as HTMLElement, topo = avTela.t === avCaixa.dataset.t ? j.scrollTop : 0, aviso = msg ? `<p class="av-m" role="status">${avEsc(msg)}</p>` : ""; let h = avCorpo(); h = h.includes("@@") ? h.replace("@@", () => aviso) : h + aviso;
  avCaixa.className = "av-fundo" + (avClaro ? " av-claro" : ""); avCaixa.dataset.t = avTela.t; j.innerHTML = `<button type="button" class="av-x" data-f="fecha" aria-label="Fechar">×</button>` + h; j.scrollTop = msg ? 0 : topo;
  const c = j.querySelector("canvas") as HTMLCanvasElement | null; if (c && avEnvio) { avDesenha(c); let de: number[] | null = null; c.onpointerdown = (e) => { de = [e.clientX, e.clientY]; try { c.setPointerCapture(e.pointerId); } catch { /* segue sem captura */ } }; c.onpointermove = (e) => { if (!de) return; const k = avEnvio.q.t / c.clientWidth; avEnvio.q.cx -= (e.clientX - de[0]) * k; avEnvio.q.cy -= (e.clientY - de[1]) * k; de = [e.clientX, e.clientY]; avDesenha(c); }; c.onpointerup = c.onpointercancel = () => { de = null; }; (j.querySelector("#av-zoom") as HTMLInputElement).oninput = (e) => { avEnvio.q.t = avEnvio.z / (Number((e.target as HTMLInputElement).value) / 100); avDesenha(c); }; (j.querySelector("#av-nome") as HTMLInputElement).oninput = (e) => { avEnvio.nome = (e.target as HTMLInputElement).value; }; (j.querySelector("#av-para") as HTMLSelectElement).onchange = (e) => { avTela.para = (e.target as HTMLSelectElement).value; }; }
}
let avTecla: ((e: KeyboardEvent) => void) | null = null;
function avFecha() { if (avTecla) document.removeEventListener("keydown", avTecla, true); avTecla = null; avCaixa?.remove(); avCaixa = null; avEnvio = null; }
/** Abre a seção. Com um nome, vai direto para aquele agente. */
function avAbrir(nome = "") {
  avFecha(); const d = document.createElement("div"), volta = document.activeElement as HTMLElement | null; avCaixa = d; avTela = nome ? { t: "agente", nome } : { t: "lista" };
  d.innerHTML = `<style>${AV_CSS}</style><div class="av-j" role="dialog" aria-modal="true" aria-label="Avatares" tabindex="-1"></div><input type="file" accept="image/jpeg,image/png,image/webp" hidden data-i="1"><input type="file" accept="application/json,.json" hidden data-i="2">`; document.body.append(d);
  const [img, json] = [...d.querySelectorAll<HTMLInputElement>("input[data-i]")]; img.onchange = () => { const f = img.files?.[0]; img.value = ""; avRecebe(f, avTela.t === "agente" ? avTela.nome : ""); }; json.onchange = () => { const f = json.files?.[0]; json.value = ""; avCarrega(f); };
  const fecha = () => { avFecha(); volta?.focus?.(); }; avTecla = (e) => { e.stopPropagation(); if (e.key === "Escape") fecha(); if (e.key === "Tab") { const l = [...d.querySelectorAll<HTMLElement>(".av-j button,.av-j input,.av-j select,.av-j textarea")], u = l[l.length - 1]; if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); u.focus(); } else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); l[0].focus(); } } };
  d.onclick = (e) => {
    if (e.target === d) return fecha(); const b = (e.target as HTMLElement).closest("button"); if (!b) return; const s = b.dataset;
    if (s.quem !== undefined) { avTela = { t: "agente", nome: s.quem }; avPinta(); } else if (s.dar !== undefined) avDar(avTela.nome, s.dar); else if (s.solto) { if (avTela.solto === s.solto) { avTela = { t: "lista" }; avApaga(s.solto); } else { avTela.solto = s.solto; avPinta(); } }
    else if (s.f === "fecha") fecha(); else if (s.f === "lista") { avEnvio = null; avTela = { t: "lista" }; avPinta(); } else if (s.f === "arquivo") img.click(); else if (s.f === "carrega") json.click(); else if (s.f === "salva") avSalva(); else if (s.f === "baixa") avBaixa(); else if (s.f === "copia") avCopia();
    else if (s.f === "apaga") { const a = avGente.find((x) => x.nome === avTela.nome); if (avTela.certeza && a) { avTela.certeza = false; avApaga(a.rosto); } else { avTela.certeza = true; avPinta(); } }
    else if (s.f === "original") { avPilha.push(JSON.stringify(av)); av.mapa = {}; avPronto("Voltaram os rostos originais."); } else if (s.f === "desfaz") { av = JSON.parse(avPilha.pop() as string); av.meus.forEach((m) => AV.poe("u-" + m.id, m.img)); avPronto("Troca desfeita."); }
  };
  document.addEventListener("keydown", avTecla, true); avPinta(); const j = d.querySelector(".av-j") as HTMLElement; j.focus({ preventScroll: true }); d.scrollIntoView?.({ block: "nearest" });
}

