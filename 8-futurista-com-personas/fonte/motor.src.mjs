import * as ort from "onnxruntime-web/wasm";
const abreGz = async (b) => new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
let s;
window.RECORTE = { async abrir() {
  if (!s) { ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false; ort.env.wasm.wasmBinary = (await abreGz(window.RECORTE_WASM)).buffer; window.RECORTE_WASM = ""; const m = await abreGz(window.RECORTE_MODELO); window.RECORTE_MODELO = ""; s = await ort.InferenceSession.create(m, { executionProviders: ["wasm"] }); }
  return async (d) => { const N = 102400, x = new Float32Array(3 * N), me = [0.485, 0.456, 0.406], dp = [0.229, 0.224, 0.225]; let mx = 1; for (let i = 0; i < N * 4; i++) if (i % 4 < 3 && d[i] > mx) mx = d[i]; for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) x[c * N + i] = (d[i * 4 + c] / mx - me[c]) / dp[c]; const o = (await s.run({ [s.inputNames[0]]: new ort.Tensor("float32", x, [1, 3, 320, 320]) }))[s.outputNames[0]].data; let a = 1e9, b = -1e9; for (const v of o) { if (v < a) a = v; if (v > b) b = v; } return Float32Array.from(o, (v) => ((v - a) / (b - a || 1)) * 255); };
} };
