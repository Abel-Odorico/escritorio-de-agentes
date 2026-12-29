/* ------------------------------------------------------------------ */
/* 3. LEITURA. Aceita campos em português ou inglês, faltando ou novos */
/* ------------------------------------------------------------------ */
type Estado = "trabalhando" | "esperando" | "problema" | "livre" | "fora";
type Agente = {
  id: string; nome: string; cargo: string; equipe: string; estado: Estado; tarefa: string; ultima: number | null;
  custo: number; temCusto: boolean; link: string; persona: string; apoio: boolean; extras: [string, string][];
};
type Rotina = { nome: string; agente: string; horas: string[]; ate: string; dias: number[]; frequencia: string };
type Evento = { quando: number | null; agente: string; para: string; tipo: string; texto: string; tarefa: string };
type Etapa = "programado" | "andamento" | "revisao" | "voce" | "feito";
type Trabalho = { titulo: string; agente: string; etapa: Etapa; desde: number | null; prazo: number | null; link: string };
type Revisao = { revisor: string; revisa: string[]; foco: string };
type Obj = Record<string, unknown>;

const ehObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const objs = (v: unknown): Obj[] => lista(v).filter(ehObj);
const texto = (v: unknown): string => (typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "");
const liso = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
function campo(o: Obj, ...nomes: string[]): unknown {
  for (const n of nomes) if (o[n] !== undefined && o[n] !== null && o[n] !== "") return o[n];
  return undefined;
}
function data(v: unknown): number | null {
  if (typeof v === "number") return v < 1e12 ? v * 1000 : v;
  const t = typeof v === "string" ? Date.parse(v) : NaN;
  return Number.isNaN(t) ? null : t;
}
function numero(v: unknown): number | null {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number((v.includes(",") ? v.replace(/\./g, "").replace(",", ".") : v).replace(/[^\d.-]/g, "")) : NaN;
  return Number.isFinite(n) ? n : null;
}
const linkSeguro = (v: unknown) => (/^(https:|grokbot:)/i.test(texto(v)) ? texto(v) : "");

const PALAVRAS_ESTADO: [Estado, RegExp][] = [
  ["problema", /erro|error|fail|falh|problem|quebr/], ["esperando", /esper|aguard|wait|block|bloque|approv|needs|pend/],
  ["fora", /inativ|inactive|fora|paus|off|desativ|disabled|arquiv|archiv/], ["trabalhando", /trabalh|working|running|rodando|exec|busy|ativo|active|andamento/],
];
function lerEstado(v: unknown): Estado {
  const s = liso(texto(v));
  for (const [e, r] of PALAVRAS_ESTADO) if (r.test(s)) return e;
  return "livre";
}
const PALAVRAS_EQUIPE: [string, RegExp][] = [
  ["Direção", /\bceo\b|diretor|conselho|orquestr|mediador/], ["Design", /design|imagem|video|thumb|marca/], ["Conteúdo", /conteud|redac|jornal|seo|news/],
  ["Dados e Pesquisa", /financ|mercado|pagamento/], ["Produto e Tecnologia", /engenh|code|github|front|dev|tecnolog|produto/], ["Operações", /operac|pmo|mail|agenda|nota|monitor|watch|suporte/],
];
function lerEquipe(v: unknown, resto: string): string {
  if (texto(v)) return texto(v);
  for (const [e, r] of PALAVRAS_EQUIPE) if (r.test(liso(resto))) return e;
  return "Outros agentes";
}
function lerEtapa(v: unknown): Etapa {
  const s = liso(texto(v));
  return /feit|conclu|done|entreg/.test(s) ? "feito" : /revis|review|confer/.test(s) ? "revisao" : /voce|gerente|dono|decis|aprov|owner/.test(s) ? "voce" : /andam|fazendo|progress|exec|doing/.test(s) ? "andamento" : "programado";
}
const CONHECIDOS = new Set("id uuid nome name cargo title role descricao description equipe team grupo group estado status state tarefa task ultimaAtividade lastActive lastActivity updatedAt custo cost usage link url persona imagem image visual look apoio support criadoEm createdAt".split(" "));

function ler(bruto: unknown) {
  const o: Obj = Array.isArray(bruto) ? { agentes: bruto } : ehObj(bruto) ? bruto : {};
  const dono = campo(o, "dono", "owner"), d: Obj = ehObj(dono) ? dono : { nome: dono };
  const consumo = campo(o, "consumo", "usage"), c: Obj = ehObj(consumo) ? consumo : {};
  const ids = new Set<string>(), agentes: Agente[] = [];
  lista(campo(o, "agentes", "agents", "bots")).forEach((v) => {
    const a: Obj = ehObj(v) ? v : { nome: v }, nome = texto(campo(a, "nome", "name"));
    if (!nome) return;
    const cargo = texto(campo(a, "cargo", "title", "role", "descricao", "description")), custo = numero(campo(a, "custo", "cost", "usage"));
    let id = texto(campo(a, "id", "uuid")) || liso(nome);
    while (ids.has(id)) id += "+";
    ids.add(id);
    agentes.push({
      id, nome, cargo, equipe: lerEquipe(campo(a, "equipe", "team", "grupo", "group"), nome + " " + cargo), estado: lerEstado(campo(a, "estado", "status", "state")),
      tarefa: texto(campo(a, "tarefa", "task")), ultima: data(campo(a, "ultimaAtividade", "lastActive", "lastActivity", "updatedAt")), custo: custo ?? 0, temCusto: custo !== null,
      link: linkSeguro(campo(a, "link", "url")), persona: texto(a.persona), apoio: campo(a, "apoio", "support") === true,
      extras: Object.keys(a).filter((k) => !CONHECIDOS.has(k)).map((k): [string, string] => [k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ").replace(/^./, (x) => x.toUpperCase()), Array.isArray(a[k]) ? lista(a[k]).map(texto).join(", ") : typeof a[k] === "boolean" ? (a[k] ? "Sim" : "Não") : texto(a[k])]).filter((x) => x[1]),
    });
  });
  const personaDono = RETRATOS[texto(d.persona)] ? texto(d.persona) : Object.keys(RETRATOS)[0];
  return {
    nome: texto(campo(o, "nome", "name")) || "Escritório", tema: (texto(campo(o, "tema", "theme")).match(/clar|light/i) ? "claro" : "escuro") as Tema,
    dono: texto(campo(d, "nome", "name")) || "Você", papel: texto(campo(d, "papel", "cargo", "subtitulo", "role")) || "Gerente do escritório", personaDono,
    rostos: distribuir(agentes, personaDono), agentes, atualizado: data(campo(o, "atualizadoEm", "updatedAt")), aviso: texto(campo(o, "aviso", "notice")),
    moeda: texto(campo(o, "moeda", "currency")) || "USD", pausadas: numero(campo(o, "rotinasPausadas", "pausedRoutines")) ?? 0,
    consumo: { total: numero(campo(c, "total")) ?? agentes.reduce((s, a) => s + a.custo, 0), sete: numero(campo(c, "ultimos7", "last7")), inicio: data(campo(c, "inicio", "start")), fim: data(campo(c, "fim", "end")) },
    rotinas: objs(campo(o, "rotinas", "routines")).map((r): Rotina => ({
      nome: texto(campo(r, "nome", "name")), agente: texto(campo(r, "agente", "agent")), ate: texto(campo(r, "ate", "until")), frequencia: texto(campo(r, "frequencia", "frequency")),
      horas: (Array.isArray(r.horas) ? r.horas : [campo(r, "hora", "time")]).map(texto).filter((h) => /^([01]?\d|2[0-3]):[0-5]\d$/.test(h)), dias: lista(campo(r, "dias", "days")).map(Number).filter((x) => x >= 0 && x <= 6),
    })).filter((r) => r.nome && (r.horas.length || r.frequencia)),
    eventos: objs(campo(o, "eventos", "events")).map((e): Evento => ({
      quando: data(campo(e, "quando", "when", "date")), agente: texto(campo(e, "agente", "de", "agent", "from")), para: texto(campo(e, "para", "destino", "to", "recipient")), tipo: texto(campo(e, "tipo", "type")) || "Registro", texto: texto(campo(e, "texto", "text", "message")), tarefa: texto(campo(e, "tarefa", "trabalho", "task")),
    })).filter((e) => e.texto).sort((a, b) => (b.quando ?? 0) - (a.quando ?? 0)),
    trabalhos: [
      ...objs(campo(o, "trabalhos", "tasks")).map((t) => ({ ...t, etapa: lerEtapa(campo(t, "etapa", "stage", "status")) })),
      ...objs(campo(o, "pendencias", "pending")).map((t) => ({ ...t, etapa: "voce" as Etapa })),
    ].map((t: Obj): Trabalho => ({ titulo: texto(campo(t, "titulo", "texto", "title", "text")), agente: texto(campo(t, "agente", "agent")), etapa: t.etapa as Etapa, desde: data(campo(t, "desde", "quando", "since")), prazo: data(campo(t, "prazo", "due")), link: linkSeguro(campo(t, "link", "url")) })).filter((t) => t.titulo),
    revisoes: objs(campo(o, "revisoes", "reviews")).map((r): Revisao => ({ revisor: texto(campo(r, "revisor", "reviewer")), revisa: lista(campo(r, "revisa", "reviews")).map(texto).filter(Boolean), foco: texto(campo(r, "foco", "scope")) })).filter((r) => r.revisor && r.revisa.length),
  };
}
type Escritorio = ReturnType<typeof ler>;

/** Um rosto para cada pessoa, nunca repetido. Se os retratos acabarem, a pessoa aparece com as iniciais. */
function distribuir(agentes: Agente[], dono: string): Record<string, string> {
  const usados = new Set([dono]), r: Record<string, string> = {};
  agentes.forEach((a) => { if (RETRATOS[a.persona] && !usados.has(a.persona)) { r[a.id] = a.persona; usados.add(a.persona); } });
  const livres = Object.keys(RETRATOS).filter((p) => !usados.has(p)).sort((a, b) => Number(a.startsWith("gerente")) - Number(b.startsWith("gerente")));
  agentes.forEach((a) => { if (!r[a.id] && livres.length) r[a.id] = livres.shift() as string; });
  return r;
}

/* ------------------------------------------------------------------ */
/* 4. TEMPO, sempre no horário de Brasília (UTC-3)                     */
/* ------------------------------------------------------------------ */
const DIA = 864e5, MIN = 6e4;
const brt = (t: number) => new Date(t - 180 * MIN);
const dois = (n: number) => String(n).padStart(2, "0");
const hora = (t: number) => dois(brt(t).getUTCHours()) + ":" + dois(brt(t).getUTCMinutes());
const dia = (t: number) => dois(brt(t).getUTCDate()) + "/" + dois(brt(t).getUTCMonth() + 1);
const inicioDoDia = (t: number) => Math.floor((t - 180 * MIN) / DIA) * DIA + 180 * MIN;
const minutos = (h: string) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const SEMANA = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const nomeDoDia = (t: number, agora: number) => { const n = Math.round((inicioDoDia(agora) - inicioDoDia(t)) / DIA); return n === 0 ? "Hoje" : n === 1 ? "Ontem" : n === -1 ? "Amanhã" : SEMANA[brt(t).getUTCDay()]; };
function duracao(ms: number): string {
  const min = ms / MIN;
  return min < 1 ? "menos de 1 min" : min < 60 ? Math.round(min) + " min" : min < 2880 ? Math.floor(min / 60) + " h" : Math.round(min / 1440) + " dias";
}
const plural = (n: number, um: string, varios: string) => n + " " + (n === 1 ? um : varios);

/* ------------------------------------------------------------------ */
/* 5. INTELIGÊNCIA. Tudo sai de regras simples sobre os DADOS.         */
/* ------------------------------------------------------------------ */
type Vez = { rotina: Rotina; quando: number; estado: "feita" | "sem registro" | "depois"; prova: number | null };
type Ponto = { titulo: string; detalhe: string; agente: string; quando: number | null; certo: boolean; grave: boolean; link: string; tipo: "falha" | "rotina" | "custo" | "decisao" | "espera" | "conferir" };

/** Compara cada rotina do dia do retrato com o que ficou registrado perto do horário. */
function vezesDoDia(e: Escritorio, base: number): Vez[] {
  const zero = inicioDoDia(base), d = brt(base).getUTCDay();
  return e.rotinas.filter((r) => !r.frequencia && (!r.dias.length || r.dias.includes(d))).flatMap((r) => {
    const provas = [...e.eventos.filter((x) => liso(x.agente) === liso(r.agente)).map((x) => x.quando), ...e.agentes.filter((a) => liso(a.nome) === liso(r.agente)).map((a) => a.ultima)].filter((x): x is number => x !== null);
    if (r.ate) {
      const fim = Math.min(base, zero + minutos(r.ate) * MIN), prova = Math.max(0, ...provas.filter((p) => p >= zero && p <= base));
      return [{ rotina: r, quando: zero + minutos(r.horas[0]) * MIN, estado: base < zero + minutos(r.horas[0]) * MIN ? "depois" : prova && fim - prova < 90 * MIN ? "feita" : "sem registro", prova: prova || null } as Vez];
    }
    return r.horas.map((h): Vez => {
      const q = zero + minutos(h) * MIN, prova = provas.filter((p) => p >= q - 10 * MIN && p <= q + 120 * MIN).sort((a, b) => a - b)[0] ?? null;
      return { rotina: r, quando: q, prova, estado: prova !== null ? "feita" : q + 30 * MIN > base ? "depois" : "sem registro" };
    });
  }).sort((a, b) => a.quando - b.quando);
}
/** Próximas vezes, a partir de agora. */
function proximas(e: Escritorio, agora: number, ms: number): Vez[] {
  const r: Vez[] = [];
  for (let i = 0; i <= Math.ceil(ms / DIA); i++) {
    const zero = inicioDoDia(agora) + i * DIA, d = brt(zero).getUTCDay();
    e.rotinas.forEach((x) => { if (!x.frequencia && (!x.dias.length || x.dias.includes(d))) x.horas.forEach((h) => { const q = zero + minutos(h) * MIN; if (q > agora && q <= agora + ms) r.push({ rotina: x, quando: q, estado: "depois", prova: null }); }); });
  }
  return r.sort((a, b) => a.quando - b.quando);
}
const ABERTO = /pendent|aguard|esperando|urgente|\berro|falh|bloquead|a aprovar/, FECHADO = /sem (novas? |novos? )?(urgent|pend|erro|falh)|zerad|resolvid|\b0 (urgent|pend|erro)/;

function pontos(e: Escritorio, vezes: Vez[], base: number): Ponto[] {
  const r: Ponto[] = [];
  e.trabalhos.filter((t) => t.etapa === "voce").forEach((t) => r.push({ titulo: t.titulo, detalhe: t.prazo ? "Prazo: " + dia(t.prazo) + " às " + hora(t.prazo) : "Depende da sua decisão", agente: t.agente, quando: t.desde, certo: true, grave: false, link: t.link, tipo: "decisao" }));
  e.agentes.filter((a) => a.estado === "problema" || a.estado === "esperando").forEach((a) => r.push({ titulo: a.tarefa || (a.estado === "problema" ? "Parou com um problema" : "Espera a sua resposta"), detalhe: a.estado === "problema" ? "O agente avisou que está com problema" : "O agente está esperando você", agente: a.nome, quando: a.ultima, certo: true, grave: a.estado === "problema", link: a.link, tipo: a.estado === "problema" ? "falha" : "espera" }));
  e.eventos.forEach((x) => {
    const t = liso(x.texto);
    if (x.quando === null || base - x.quando > 2 * DIA || !ABERTO.test(t) || FECHADO.test(t)) return;
    const depois = e.eventos.filter((y) => liso(y.agente) === liso(x.agente) && (y.quando ?? 0) > (x.quando as number));
    if (depois.some((y) => FECHADO.test(liso(y.texto)))) return;
    r.push({ titulo: x.texto, detalhe: depois[0] ? "Depois disso, às " + hora(depois[0].quando as number) + ": " + depois[0].texto + ". Confira se resolveu." : "Nenhum registro diz que foi resolvido.", agente: x.agente, quando: x.quando, certo: false, grave: false, link: "", tipo: /falh|\berro/.test(t) ? "falha" : "conferir" });
  });
  vezes.filter((v) => v.estado === "sem registro").forEach((v) => r.push({ titulo: v.rotina.nome + " sem registro", detalhe: "Era para rodar às " + hora(v.quando) + " e não há registro perto desse horário.", agente: v.rotina.agente, quando: v.quando, certo: false, grave: false, link: "", tipo: "rotina" }));
  return r;
}
function projecao(e: Escritorio, base: number): number | null {
  const { total, sete, inicio, fim } = e.consumo;
  if (!fim || fim <= base || (!sete && !inicio)) return null;
  return total + (sete ? sete / 7 : total / Math.max(1, (base - (inicio as number)) / DIA)) * ((fim - base) / DIA);
}
function leituras(e: Escritorio, base: number, din: (n: number) => string): { texto: string; agente: string }[] {
  const r: { texto: string; agente: string }[] = [], soma = e.agentes.reduce((s, a) => s + a.custo, 0), ord = [...e.agentes].sort((a, b) => b.custo - a.custo), p = (n: number) => Math.round((n / soma) * 100) + "%";
  if (!soma) return r;
  if (ord.length > 3 && ord[0].custo / soma > 0.2) r.push({ texto: `${ord[0].nome} usa ${p(ord[0].custo)} do consumo do ciclo (${din(ord[0].custo)}).`, agente: ord[0].id });
  const ap = e.agentes.filter((a) => a.apoio).reduce((s, a) => s + a.custo, 0);
  if (ap / soma > 0.05) r.push({ texto: `Os bots que só cuidam desta página somam ${din(ap)}, ou ${p(ap)} do ciclo.`, agente: "" });
  const mudos = ord.filter((a) => !a.apoio && a.ultima === null && a.custo > 0), cm = mudos.reduce((s, a) => s + a.custo, 0);
  if (mudos.length) r.push({ texto: `${plural(mudos.length, "agente tem", "agentes têm")} consumo de ${din(cm)} sem data de última atividade. O maior é ${mudos[0].nome}.`, agente: mudos[0].id });
  const parado = ord.find((a) => !a.apoio && a.ultima !== null && base - a.ultima > 4 * DIA);
  if (parado) r.push({ texto: `${parado.nome} não registra atividade há ${duracao(base - (parado.ultima as number))}.`, agente: parado.id });
  return r;
}

