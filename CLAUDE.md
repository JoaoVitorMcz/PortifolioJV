@AGENTS.md

## Notas para o Claude Code

As regras do projeto estão no `AGENTS.md`, importado acima. Estas notas só complementam com o que ajuda a trabalhar a partir do terminal.

### Onde está o contexto

- Especificação (visão, identidade, estrutura, decisões): `docs/SPEC.md`. Leia antes de trabalhar numa Issue de interface ou conteúdo.
- Protótipos visuais: https://claude.ai/artifact/DuqQSmsRouFqe2AR6y72KD. A referência do site é a **D3**; a da página secreta é a **E2**. As versões anteriores (A, B, C, D, D2, E) são histórico.
- O trabalho está organizado em marcos no GitHub. Não confie numa lista fixa aqui: consulte o estado atual.

```sh
gh issue list --state open                         # tudo o que falta
gh issue list --milestone "Marco 2 · Esqueleto"    # um marco
gh issue view <número>                             # detalhes e checklist
```

### Como trabalhar numa Issue

1. Leia a Issue inteira, incluindo o checklist. Ela é o critério de pronto.
2. Crie a branch a partir da `main` atualizada: `git switch main && git pull && git switch -c feat/<número>-descricao`.
3. Faça a mudança em commits pequenos, em Conventional Commits e em português.
4. Antes de abrir o PR, rode `npm run ci` e confira a página em 375px e em desktop (`npm run dev`).
5. Abra o PR para a `main` com `Closes #<número>` na descrição: `gh pr create --base main`.
6. Não faça merge sozinho: o João revisa e faz o merge.

### Cuidados

- Issues com o rótulo `conteúdo` dependem do João (textos pessoais, currículo, GIFs, contas). Não invente esse conteúdo: deixe um placeholder `[entre colchetes]` e siga em frente.
- Não adicione dependência sem necessidade clara. Antes, veja se o Astro, o CSS ou a plataforma já resolvem.
- Para trabalho de interface, use a skill `frontend-design`, se estiver instalada, junto com as regras de identidade do `AGENTS.md`. Quando as duas divergirem, vale o `AGENTS.md`.
