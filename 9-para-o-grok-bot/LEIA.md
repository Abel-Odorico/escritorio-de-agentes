# Escritório para o Grok Bot: duas versões

- **A-sala-de-frente**: três andares de mesas de madeira, telões e a cidade ao fundo. O nome de cada agente fica na placa da mesa.
- **B-andar-visto-do-alto**: uma sala de vidro para cada equipe, com o núcleo da memória no centro.
- **teste-pequeno**: seis blocos que mostram o que a Page aceita. Só é preciso se A ou B forem recusadas.

As duas salas foram modeladas e iluminadas em 3D, de dia e de noite. As pessoas, os números, os nomes e o movimento são desenhados por cima e mudam com os dados.

| Arquivo | A | B | Quando usar |
|---|---|---|---|
| `.canvas.tsx` | 2,0 MB | 2,0 MB | Comece por este. É o mais nítido |
| `-leve.canvas.tsx` | 0,8 MB | 0,7 MB | Só se o Grok Bot recusar o outro pelo tamanho. Mesmas funções, imagens menores |
| `.html` | | | Só para ver no navegador |

O texto para colar no Grok Bot é o `prompt-grok-bot.txt`. A primeira linha escolhe A ou B. Os dados daqui são exemplos: ao usar os seus, deixe-os só na sua Page.

Na tela, a sala ocupa quase tudo. Os dados abrem quando você toca em uma aba, em uma pessoa, em uma equipe ou no telão, e fecham no X. No celular, a sala corre para os lados com o dedo.

As duas têm as mesmas funções: busca, ao vivo, alertas com limite de custo, passagens, consumo, reunião, pedidos e troca de rosto entre os embutidos.

Diferenças em relação à versão 8, por causa das regras da Page:
- a câmera não gira; ela aproxima de quem você escolher;
- não dá para enviar foto nova pela página, só trocar entre os rostos que já estão nela;
- a página não busca dados sozinha; eles mudam quando o Grok Bot regrava o objeto DADOS;
- no celular, a busca é pelos botões de equipe e de letra; no computador, dá para digitar;
- rostos, limites e tema valem até fechar a página. Para guardar, use "Copiar para gravar" e mande o texto ao Grok Bot.
