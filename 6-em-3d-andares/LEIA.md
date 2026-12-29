# Escritório 3D em andares

Abra `escritorio-online.html` no navegador.

- `dados.json`: agentes, rotinas, eventos e consumo. Agente ou equipe nova ganha mesa sozinho.
- `pessoas.json`: retratos sem fundo, um por persona. Para um rosto novo, acrescente a chave e use-a em `persona` do agente.
- Depois de editar, rode `node montar.mjs` (Node 18 ou mais novo, sem instalar nada).

`fonte/` tem o código: `cena.js` é o ambiente e a câmera, `leitura.tsx` lê os dados, `avatares.ts` é a troca de avatar, `central.ts` tem a busca, o ao vivo, os alertas e as passagens e `pagina.html` é o estilo. `base.html` é a página pronta, sem dados e sem rostos.
