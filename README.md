# Escritório de Agentes

Um escritório virtual que mostra agentes de IA trabalhando: quem está ativo, o que passou de mesa em mesa, as rotinas do dia, o consumo e o que precisa da sua decisão.

![Versão 8, à noite](imagens/versao-8.jpg)

Todos os nomes, números e registros deste repositório são **exemplos**.

## Como abrir

Baixe o repositório em **Code > Download ZIP** e abra o `.html` da pasta que quiser, em um navegador de computador. Não precisa instalar nada. A versão principal é a **8**.

| Pasta | O que é | Também em `.tsx` |
|---|---|---|
| `1-pessoas-realistas` | Sala de operações em tela única | Sim |
| `2-com-trocas-de-informacao` | A 1, com as trocas de informação animadas | Sim |
| `3-ilustrado-em-svg` | Rostos ilustrados só com código | Sim |
| `4-com-subpaginas` | Hoje, trabalho, equipe, medições, rotinas e diário | Sim |
| `5-com-ambiente` | A 4, com o prédio do escritório | Sim |
| `6-em-3d-andares` | Escritório 3D em andares | Não |
| `7-futurista` | Escritório 3D futurista | Não |
| `8-futurista-com-personas` | **A principal:** troca de personas, painel de TV e tela grande | Não |
| `9-para-o-grok-bot` | **Para rodar dentro do Grok Bot:** a sala de frente (A) e o andar visto do alto (B) | Sim |

| Versão 6 | Versão 5 | Versão 3 |
|---|---|---|
| ![](imagens/versao-6.jpg) | ![](imagens/versao-5.jpg) | ![](imagens/versao-3.jpg) |

## Dentro do Grok Bot

| A, sala de frente | B, andar visto do alto |
|---|---|
| ![](imagens/grok-bot-a-dia.jpg) | ![](imagens/grok-bot-b-dia.jpg) |
| ![](imagens/grok-bot-a-noite.jpg) | ![](imagens/grok-bot-b-noite.jpg) |

Use a pasta [`9-para-o-grok-bot`](9-para-o-grok-bot/LEIA.md). Copie o texto de `prompt-grok-bot.txt`, escolha A ou B na primeira linha e cole no Grok Bot. As versões 1 a 5 usam recursos que a Page dele pode recusar.

## Busca, ao vivo, alertas e passagens

Estão em todas as versões, no visual de cada uma. Nas versões 1 a 7, use os botões no alto da página; na 8, a busca e as abas.

- **Buscar agente** por nome, função ou tarefa, e filtrar tudo por ele.
- **Ao vivo**: relógio, próximas rotinas, quem está trabalhando e o que acabou de acontecer. O sinal diz sempre de quando são os dados e só mostra "Ao vivo" quando eles têm até 75 minutos.
- **Alertas** de falha, rotina sem registro e custo acima do limite, que você ajusta em `limites`.
- **Passagens**: a linha do tempo de quem entregou o quê para quem.
- **Ver uma simulação**: tudo em movimento com fatos inventados, sempre marcado como simulação.

Para o modo ao vivo, sirva a pasta da versão em um site e grave ao lado da página um `ao-vivo.json`, com os mesmos campos dos dados e com `atualizadoEm`. A página confere o arquivo a cada minuto. Aberta direto do computador, use **Carregar dados**. Dentro do Grok Bot, as páginas não buscam dados sozinhas: elas mudam quando o agente regrava o objeto `DADOS`.

## Usar com os seus agentes

- **Versões 1 a 5:** troque o objeto `DADOS`, no começo do `.tsx`. O arquivo `prompt-grok-bot.txt` traz o pedido pronto para o Grok Bot.
- **Versão 9:** troque `DADOS` e os nomes em `ROSTOS`. O `prompt-grok-bot.txt` já pede isso.
- **Versões 6 a 8:** edite `dados.json` e rode `node montar.mjs` (Node 18 ou mais novo, sem instalar nada).

Só o `nome` é obrigatório em cada agente. Agente ou equipe nova ganha lugar sozinho.

```json
{
  "agentes": [{ "nome": "Agenda", "cargo": "Prepara as reuniões", "equipe": "Comunicação", "estado": "livre", "custo": 2.7 }],
  "rotinas": [{ "nome": "Reuniões do dia", "agente": "Agenda", "horas": ["07:00"], "dias": [1, 2, 3, 4, 5] }],
  "eventos": [{ "quando": "2026-11-09T07:03:00-03:00", "agente": "Agenda", "para": "Comando", "tipo": "Entrega", "texto": "Três reuniões preparadas" }]
}
```

A página mostra o que está nos dados. Ela não se conecta a nenhuma conta nem envia nada; no modo ao vivo, só lê o arquivo que você puser ao lado dela.

## Trocar os rostos

As versões 1 a 8 têm **Avatares** ou **Trocar persona**: escolha outro rosto ou envie uma imagem. A 9 troca só entre os rostos que já estão nela, na aba **Rostos**. A troca fica guardada no navegador. O fundo da foto sai no próprio aparelho, com a pasta `recorte`; por isso, deixe-a no lugar.

## Licenças

As licenças dos componentes de terceiros estão em [`licencas/`](licencas/LEIA.md). O código e os retratos deste repositório ainda não têm licença de reuso definida.
