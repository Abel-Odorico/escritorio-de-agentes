# Escritório futurista com troca de personas

Abra `escritorio.html` no computador, em um navegador atual. A pasta `recorte`, um nível acima, tira o fundo das fotos.
No iPhone, o visualizador de arquivos pode não abrir a página inteira.

## Pela página (front)

Ícone de pessoa com setas, na barra lateral. Também há **Trocar persona** na ficha de cada agente e em **Ações**:

- Toque em um agente e escolha outro rosto. Se o rosto já tem dono, os dois trocam.
- **Enviar um rosto** aceita JPG, PNG ou WEBP. O fundo sai no próprio aparelho; a foto não vai para nenhum serviço de recorte.
- **Baixar minhas personas** gera `minhas-personas.json`, com as trocas e os rostos enviados.

Nome, função, equipe, rotinas e consumo são sempre os do agente em produção. A persona é só o rosto.

Toque na mesa ou em **Resumo** para abrir o painel de TV com os números do dia e do ciclo. Em telas largas, os resumos ficam abertos dos lados do escritório.

## Busca, ao vivo, alertas e passagens

- **Buscar agente** fica no topo; no celular, é a lupa. Aceita nome, função ou equipe. Ao escolher, a página mostra a ficha e filtra consumo, eventos, alertas e o Resumo.
- **Ao vivo** mostra relógio, próximas rotinas, quem está trabalhando e o que acabou de acontecer. O sinal no topo sempre diz de quando são os dados. Só aparece "Ao vivo" se eles têm até 75 minutos e a fonte está respondendo.
- **Ver uma simulação** mostra tudo em movimento com fatos inventados. A tela fica marcada como simulação e nada é gravado.
- **Alertas**: falha, rotina sem registro e custo acima do limite. Os limites iniciais ficam em `limites`, no `dados.json`. Mude em Ações, Alertas e limites.
- **Passagens**, em Conexões, mostra em ordem quem entregou o quê para quem. Só entram trocas registradas em `eventos`.

### Ligar os dados

O bloco `aoVivo` de `dados.json` diz de onde vêm os dados:

| Campo | Para que serve |
|---|---|
| `fonte` | `url`: a página lê o arquivo na mesma pasta de um site |
| `arquivo` | Nome do arquivo |
| `cadaSegundos` | De quanto em quanto tempo a página confere |
| `validadeMinutos` | Depois disso, os dados deixam de aparecer como ao vivo |

O arquivo tem o mesmo formato de `dados.json`, com `atualizadoEm` e `agentes` obrigatórios. Aberta direto da pasta, a página não busca nada sozinha: use **Carregar dados** e escolha o arquivo. Um pedido pronto para o seu agente está em **Ao vivo**, **Como ligar**.

## Pela pasta (back)

Tudo fica em `personas/`. Não é preciso mexer em mais nada.

| O que fazer | Onde |
|---|---|
| Trocar a imagem de uma persona | Substitua o arquivo em `personas/prontas/`, com o mesmo nome |
| Adicionar uma persona | Ponha a foto em `personas/novas/`. O nome do arquivo vira o nome dela |
| Dizer quem usa qual rosto | Edite `alocacao` em `personas/personas.json` |
| Mudar o nome mostrado de uma persona | Edite `nomes` em `personas/personas.json` |
| Esconder personagens sem agente | `"mostrarSemAgente": false` no mesmo arquivo |
| Levar o que você fez na página | Ponha `minhas-personas.json` dentro de `personas/` |
| Mudar nome ou função de um agente | Edite `dados.json` |

Em `alocacao`, à esquerda vai o nome do agente, igual ao de `dados.json`. À direita, o nome do arquivo da persona, sem a extensão, em minúsculas, sem acento e com hífen no lugar de espaço. Exemplo: `Nova Diretora.jpg` vira `nova-diretora`.

Depois de editar, com o Node 18 ou mais novo:

    node montar.mjs

O comando refaz o `escritorio.html` e avisa se algum nome não bater. Fotos de `novas/` perdem o fundo quando a página abre. Para abrir mais rápido, use PNG já recortado.

O que você trocou pela página vale mais que `personas.json` naquele navegador.

## Prompt para pedir a uma IA

> Nesta pasta, troque as personas do escritório. Mexa só em `personas/` e, se eu pedir, em `dados.json`. Ponha as imagens novas em `personas/novas/`, ajuste `alocacao` em `personas/personas.json` usando os nomes exatos dos agentes de `dados.json`, não repita persona entre agentes e rode `node montar.mjs`. Não mude nomes nem funções dos agentes sem eu pedir.

## Para quem programa

`fonte/` tem o código. `base.html` é a página pronta, sem dados e sem rostos; `cena.js` é a lógica, `leitura.tsx` lê os dados, `pagina.html` é o estilo e `junta.mjs` é a referência de como `base.html` foi gerada.
Licenças: three.js e ONNX Runtime (MIT), U2-Net (Apache 2.0).
