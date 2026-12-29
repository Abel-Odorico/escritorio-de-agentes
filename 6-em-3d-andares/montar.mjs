// Junta dados.json e pessoas.json em escritorio-online.html. Precisa só do Node 18 ou mais novo: node montar.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const em = (...p) => path.join(path.dirname(fileURLToPath(import.meta.url)), ...p), json = (f) => JSON.stringify(JSON.parse(fs.readFileSync(em(f), "utf8")), null, 1).replace(/</g, "\\u003c");
const sub = { DADOS: json("dados.json"), PESSOAS: json("pessoas.json") };
fs.writeFileSync(em("escritorio-online.html"), fs.readFileSync(em("fonte", "base.html"), "utf8").replace(/\/\*(DADOS|PESSOAS)\*\//g, (_, k) => sub[k]));
console.log("Pronto: escritorio-online.html");
