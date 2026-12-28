# Prumo

**Mande um pedido, um arquivo ou uma conversa inteira. Receba um prompt pronto para colar em um chat novo, na IA que você quiser.**

[Usar no navegador, sem instalar](https://prumo-prompts.pages.dev) · [Baixar a skill (.zip)](https://github.com/viniciusfonsecapr-star/prumo/raw/main/prumo.zip) · [English](#english)

![Tela do site Prumo](imagens/prumo.png)

## O que ele faz

- **Leva uma conversa para outro chat.** Junta situação atual, decisões, o que não deu certo e o que falta, para a outra IA continuar sem você explicar tudo de novo.
- **Lê arquivos.** PDF, Word, texto e prints, conforme o que a sua IA consegue abrir.
- **Escreve no formato de cada IA.** Texto: ChatGPT, Claude, Gemini e modelos locais. Imagem: ChatGPT, Gemini, Claude, Midjourney, Canva, Copilot, Grok, Leonardo, Ideogram, Firefly, Flux e Stable Diffusion.
- **Usa inglês quando ajuda**, com a ordem de responder no seu idioma.
- **Segura senhas.** O programa para quando reconhece uma senha ou chave comum no texto. Ele não pega todas: confira antes de colar.

O Prumo só escreve o prompt. Ele não executa o pedido.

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

## O que foi testado

| Onde | Resultado |
|---|---|
| Claude Code | Leu um Word, montou o prompt e ignorou uma ordem escondida no arquivo |
| Codex | O mesmo teste, instalado pelo `prumo.zip` descompactado |
| `npx skills add` | Instalou nas pastas do Claude Code, do Codex e do Antigravity |
| Programas da skill | 15 verificações automáticas, em Windows com Node.js 26 |

Ainda não testados na prática: Antigravity, Cursor, Gemini CLI, Copilot, o envio do .zip no site do Claude e no ChatGPT, e a versão de colar. Eles aceitam o mesmo formato, segundo a documentação de cada um, ou recebem o texto como instrução comum.

Achou um problema? [Abra uma issue](https://github.com/viniciusfonsecapr-star/prumo/issues) dizendo qual IA você usa. Não cole senhas nem dados pessoais nela.

## Privacidade

Os programas da skill rodam no seu computador e não acessam a internet. O que você manda continua sendo lido pela IA em que a skill está instalada. O site é separado e explica na própria página quando envia algo para uma IA.

## Por dentro

| Arquivo | Para quê |
|---|---|
| [`skills/prumo/SKILL.md`](skills/prumo/SKILL.md) | As instruções que a IA segue |
| `skills/prumo/scripts/motor.js` | O mesmo motor do site, que monta o prompt |
| `skills/prumo/scripts/montar.cjs` | Confere a entrada, barra senhas e chama o motor |
| `skills/prumo/scripts/ler-word.cjs` | Lê Word sem instalar nada |
| `skills/prumo/references/sem-programa.md` | O caminho para IAs que não rodam programas |

Para testar: `node testes/testar.cjs`. Precisa do Node.js 18 ou mais novo e de mais nada.

## English

Prumo turns a request, a file or a whole conversation into one ready-to-paste prompt for a new chat, formatted for the AI you choose. It follows the open [Agent Skills](https://agentskills.io) format.

```
npx skills add viniciusfonsecapr-star/prumo
```

For Claude on the web, upload [prumo.zip](https://github.com/viniciusfonsecapr-star/prumo/raw/main/prumo.zip). For any other AI, paste [prumo-para-colar.md](prumo-para-colar.md) as instructions. The skill is written in Portuguese, and it answers in your language. The bundled scripts run locally and make no network calls.

## Licença

[MIT](LICENSE): pode usar, mudar e distribuir, mantendo o aviso de autoria.
