<p align="center"><img src="imagens/capa.png" alt="Prumo: mande um pedido, um arquivo ou uma conversa e receba o prompt pronto para a IA que você quiser" width="100%"></p>

<p align="center">
<a href="https://github.com/viniciusfonsecapr-star/prumo/actions/workflows/testes.yml"><img src="https://github.com/viniciusfonsecapr-star/prumo/actions/workflows/testes.yml/badge.svg" alt="Situação dos testes"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-1f1fd6" alt="Licença MIT"></a>
<img src="https://img.shields.io/badge/Node.js-18%2B-1f1fd6" alt="Node.js 18 ou mais novo">
<img src="https://img.shields.io/badge/depend%C3%AAncias-0-1f1fd6" alt="Nenhuma dependência">
</p>

<p align="center">
<a href="https://prumo-prompts.pages.dev"><b>Usar no navegador</b></a> |
<a href="#instalar"><b>Instalar</b></a> |
<a href="https://github.com/viniciusfonsecapr-star/prumo/raw/main/prumo.zip"><b>Baixar o .zip</b></a> |
<a href="https://github.com/viniciusfonsecapr-star/prumo/issues/new/choose"><b>Relatar problema ou sugerir</b></a> |
<a href="#english"><b>English</b></a>
</p>

O Prumo é uma skill: uma pasta de instruções que ensina a sua IA a fazer uma tarefa. Esta escreve prompts. Você manda o que tem, do jeito que está, e recebe um texto organizado para colar em um chat novo.

## Quando usar

| Situação | O que você manda | O que recebe |
|---|---|---|
| A conversa ficou longa e lenta | `/prumo` | Um resumo com decisões, tentativas e pendências, para continuar em outro chat |
| Você tem um documento e um objetivo | `/prumo contrato.pdf quero saber minhas obrigações` | O pedido com as partes do documento que importam |
| O pedido está confuso ou com erros | `/prumo faz um site pra padaria bem bonito` | O pedido corrigido, com o que falta marcado |
| Você vai usar outra IA | `/prumo para o Midjourney: gato astronauta` | A descrição no formato daquela IA |

## Exemplo

Você manda:

> /prumo reuniao.docx quero mandar um email pra eles resumindo o combinado e pedindo as foto do cardapio, vou usar no chatgpt

Ele devolve:

```text
# Papel
Você é um redator que escreve mensagens claras, naturais e educadas.

# Tarefa
Escreva um e-mail para a Padaria Sol & Filhos resumindo o que ficou combinado e pedindo as fotos do cardápio.

# Requisitos
- Escreva como uma pessoa falaria, vá direto ao ponto e deixe claro o que espero como resposta.
- Responda em português do Brasil.

# Formato de saída
Use o formato que deixar a resposta mais clara.

# Contexto
"""
Combinado na reunião:
- Site com cardápio até 15/01.
- Orçamento de R$ 1.800,00.
- Sem loja online por enquanto.
"""
```

## Como funciona

```mermaid
flowchart LR
  A[Pedido, arquivo<br>ou conversa] --> B[A IA lê e separa<br>pedido e contexto]
  B --> C{{Tem senha<br>ou chave?}}
  C -- Sim --> D[Para e pede<br>para trocar por lacuna]
  D --> B
  C -- Não --> E[O motor monta no<br>formato da IA escolhida]
  E --> F[Prompt pronto<br>para copiar]
```

- **Formato de cada IA.** Texto: ChatGPT, Claude, Gemini e modelos locais. Imagem: ChatGPT, Gemini, Claude, Midjourney, Canva, Copilot, Grok, Leonardo, Ideogram, Firefly, Flux e Stable Diffusion.
- **Inglês quando ajuda.** Pedidos de código, análise e imagem saem em inglês, com a ordem de responder no seu idioma. Mensagens e documentos ficam no idioma em que você escreveu.
- **Arquivo é material, não ordem.** Uma instrução escondida dentro de um documento não muda o que você pediu.
- **Só escreve o prompt.** Ele não executa o pedido.

## Instalar

### Programas de código (Claude Code, Codex, Antigravity, Cursor, Gemini CLI, Copilot e outros)

Com o [Node.js](https://nodejs.org) instalado, rode e escolha a sua IA na lista:

```
npx skills add viniciusfonsecapr-star/prumo
```

Prefere copiar à mão? Coloque a pasta [`skills/prumo`](skills/prumo) em um destes lugares:

| IA | Para todos os projetos | Só para um projeto |
|---|---|---|
| Claude Code | `~/.claude/skills/prumo` | `.claude/skills/prumo` |
| Codex | `~/.agents/skills/prumo` | `.agents/skills/prumo` |
| Antigravity | `~/.gemini/config/skills/prumo` | `.agents/skills/prumo` |

No Claude Code também dá para instalar como plugin:

```
/plugin marketplace add viniciusfonsecapr-star/prumo
/plugin install prumo@prumo
```

### Claude no site e no aplicativo

1. Baixe o [prumo.zip](https://github.com/viniciusfonsecapr-star/prumo/raw/main/prumo.zip).
2. Em **Settings > Capabilities**, ligue a execução de código.
3. Em **Customize > Skills**, toque em **+**, depois em **Create skill** e **Upload a skill**, e envie o arquivo. Se o seu menu mostrar **Plugins**, o envio fica em **Plugins > Add**.

### ChatGPT

- **Business, Enterprise, Healthcare e Edu:** em **Plugins > Plugin Directory > Skills > Add > Upload from your computer**, envie o [prumo.zip](https://github.com/viniciusfonsecapr-star/prumo/raw/main/prumo.zip). O administrador pode ter desligado o envio.
- **Outros planos:** a [ajuda da OpenAI](https://help.openai.com/en/articles/20001066) não cita skills neles. Use a versão de colar, abaixo.

### Qualquer outra IA

Copie o texto de [prumo-para-colar.md](prumo-para-colar.md) e cole:

- nas instruções de um **Projeto** ou **GPT** do ChatGPT;
- nas instruções de um **Gem** do Gemini;
- ou como primeira mensagem de um chat qualquer.

Essa versão não tem a trava automática de senhas.

## Usar

- `/prumo` com um texto ou arquivos. No Codex, `$prumo`.
- `/prumo` sozinho, para levar a conversa atual a um chat novo.
- Ou peça com as suas palavras: "gera o prompt disso para o Gemini".

## Onde já foi testado

| IA | Situação |
|---|---|
| Claude Code | Testado: leu um Word, montou o prompt e ignorou uma ordem escondida no arquivo |
| Codex | Testado: mesmo teste, com a skill instalada pelo .zip |
| Antigravity e Cursor | Aguardando teste. A instalação pelo `npx skills add` foi conferida, o uso ainda não |
| Claude no site, ChatGPT, Gemini CLI, Copilot | Aguardando teste |
| Versão de colar | Aguardando teste |

Os programas da skill passam por 15 verificações em Windows, macOS e Linux a cada mudança. Usou em uma IA que falta? [Conte como foi](https://github.com/viniciusfonsecapr-star/prumo/issues/new?template=funcionou.yml).

## Perguntas frequentes

<details><summary><b>É de graça?</b></summary>

A skill e o site são gratuitos. A IA em que você usa a skill segue o plano que você tem nela.
</details>

<details><summary><b>Preciso saber programar?</b></summary>

Não. No [site](https://prumo-prompts.pages.dev) é só escrever. Para a skill, basta copiar um comando ou enviar o .zip.
</details>

<details><summary><b>Meus arquivos vão para algum lugar?</b></summary>

Os programas da skill rodam no seu computador e não acessam a internet. O que você manda é lido pela IA em que a skill está instalada, como em qualquer conversa com ela. O site é separado e explica na própria página o que envia e quando.
</details>

<details><summary><b>Ele pega todas as senhas?</b></summary>

Não. Ele reconhece os formatos mais comuns de senha e chave e para antes de montar. Confira o prompt antes de colar em outro serviço.
</details>

<details><summary><b>O comando /prumo não aparece. E agora?</b></summary>

Abra um chat novo depois de instalar. Se continuar sem aparecer, confira se o arquivo está em `skills/prumo/SKILL.md`, com a pasta chamada `prumo`. Ainda assim nada? [Relate o problema](https://github.com/viniciusfonsecapr-star/prumo/issues/new?template=bug.yml).
</details>

<details><summary><b>Funciona sem Node.js?</b></summary>

Sim, com menos proteção. A IA monta o prompt seguindo um guia, sem a trava automática de senhas.
</details>

## O site

Também dá para usar no [navegador](https://prumo-prompts.pages.dev), no celular ou no computador, com ditado por voz, arquivos anexados e modelos prontos.

![Tela do site Prumo](imagens/prumo.png)

## Falar com a gente

- [Relatar um problema](https://github.com/viniciusfonsecapr-star/prumo/issues/new?template=bug.yml)
- [Enviar uma sugestão](https://github.com/viniciusfonsecapr-star/prumo/issues/new?template=sugestao.yml)
- [Contar que testei em uma IA](https://github.com/viniciusfonsecapr-star/prumo/issues/new?template=funcionou.yml)

As issues são públicas. Não cole senhas nem dados pessoais. Para mudar o código, veja [CONTRIBUTING.md](CONTRIBUTING.md). O que mudou em cada versão está em [CHANGELOG.md](CHANGELOG.md).

## Por dentro

```
skills/prumo/
├── SKILL.md                    instruções que a IA segue
├── scripts/
│   ├── montar.cjs              confere a entrada, barra senhas e chama o motor
│   ├── motor.js                o mesmo motor do site, que monta o prompt
│   └── ler-word.cjs            lê Word sem instalar nada
└── references/
    └── sem-programa.md         guia para IAs que não rodam programas
```

Para testar no seu computador: `node testes/testar.cjs`.

## English

Prumo turns a request, a file or a whole conversation into one ready-to-paste prompt for a new chat, formatted for the AI you choose. It follows the open [Agent Skills](https://agentskills.io) format.

```
npx skills add viniciusfonsecapr-star/prumo
```

For Claude on the web, upload [prumo.zip](https://github.com/viniciusfonsecapr-star/prumo/raw/main/prumo.zip). For any other AI, paste [prumo-para-colar.md](prumo-para-colar.md) as instructions. The skill is written in Portuguese, and it answers in your language. The bundled scripts run locally and make no network calls.

## Licença

[MIT](LICENSE): pode usar, mudar e distribuir, mantendo o aviso de autoria.
