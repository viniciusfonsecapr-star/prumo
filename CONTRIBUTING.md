# Como ajudar

- **Problema ou ideia:** [escolha um formulário](https://github.com/viniciusfonsecapr-star/prumo/issues/new/choose). Não precisa saber programar.
- **Testou em uma IA da lista "Aguardando teste"?** Conte o resultado, mesmo que tenha dado certo.
- **Falha de segurança:** não publique os detalhes. Abra uma issue dizendo só que encontrou uma falha e peça um contato privado.

## Mudar o código

1. Faça um fork e crie uma branch.
2. Mude o que for preciso em `skills/prumo`. Os programas usam só o que já vem no Node.js, sem pacotes.
3. Rode `node testes/testar.cjs`. Se corrigiu um problema, acrescente um teste que falhava antes.
4. Rode `python empacotar.py` para refazer o `prumo.zip`.
5. Abra um pull request dizendo o que mudou e por quê.

`scripts/motor.js` também é usado pelo site. Mudanças nele passam por mais testes antes de entrar.
