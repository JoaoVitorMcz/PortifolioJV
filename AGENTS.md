# AGENTS.md

Instruções para qualquer agente (de qualquer modelo) e para qualquer pessoa que trabalhe neste repositório. Leia inteiro antes de mudar algo.

Especificação completa (fonte da verdade): [`docs/SPEC.md`](docs/SPEC.md). Se uma decisão mudar, atualize o SPEC no mesmo PR.
Protótipos visuais (direção D3 e página secreta E2): https://claude.ai/artifact/DuqQSmsRouFqe2AR6y72KD

## O projeto

Portfólio de João Vitor Menezes Cortez, dev full stack buscando estágio ou trainee. Site estático em Astro + TypeScript, com identidade de "ficha de personagem" na linguagem visual de Persona.

Regra de ouro: **o site funciona como um site normal**. Um recrutador acha quem é o João, os projetos, o currículo e o contato em 30 segundos. A identidade fica no hero, no menu, na tipografia e nas animações, nunca no caminho do conteúdo.

## Comandos

```sh
npm install
npm run dev      # servidor local
npm run lint     # Biome
npm run format   # Biome com correção
npm run check    # astro check (tipos)
npm run build    # build estático em dist/
npm run ci       # o mesmo que o CI roda
npm run test:e2e # Playwright no build (rode o build antes; usa o Chrome instalado)
```

## Como o site roda

- **Local:** Node 24 (`.nvmrc`) e `npm run dev`. Sem Docker: não há servidor, banco ou serviço para empacotar.
- **Produção:** site 100% estático. O `astro build` gera HTML, CSS e o mínimo de JS em `dist/`, e a Vercel serve esses arquivos pela CDN dela.
- **Deploy:** automático. Cada PR ganha um preview, e o merge na `main` publica em produção.
- **Dados externos:** só no build (por exemplo, a data do último commit dos projetos via API do GitHub). Nada é buscado no navegador do visitante.

## Fluxo de trabalho

1. **Toda tarefa tem uma Issue** com um rótulo: `nova função`, `melhoria`, `correção` ou `conteúdo`, e o marco correspondente.
2. **Branch a partir da `main`**, nomeada `tipo/<número-da-issue>-descricao-curta`. Tipos: `feat`, `fix`, `chore`, `docs`, `refactor`. Exemplo: `feat/8-home-conteudo-real`.
3. **Commits em Conventional Commits**: `feat: ...`, `fix: ...`, `chore: ...`, `docs: ...`, `refactor: ...`, em português.
4. **Pull Request para a `main`** com `Closes #<número>` na descrição. A Vercel gera um preview por PR.
5. **O CI precisa passar** (`npm run ci`) antes do merge. Não desligue regras do Biome nem use `@ts-ignore` para passar no CI.
6. Não há branch `develop`: em projeto solo com preview por PR, ela só adiciona passos. Use mais branches só se for realmente útil.

## Stack e estrutura

- Astro em modo estático, TypeScript estrito, sem framework de UI. JavaScript no cliente só onde for necessário.
- Conteúdo dos projetos em content collections (MDX com schema Zod) em `src/content/missoes/`.
- i18n nativo do Astro: português em `/`, inglês em `/en/`. Rótulos da interface em `src/i18n/ui.ts`; nunca escreva texto de interface direto no componente.
- Animação: GSAP só onde há sequência coreografada (entrada do hero, menu, transições de página). O resto em CSS.
- Sem backend e sem formulário: o contato é por links. O site não coleta dado pessoal.
- Analytics só sem cookies, então sem banner de cookies.

## Identidade visual

| Token          | Valor     | Uso                                                       |
| -------------- | --------- | --------------------------------------------------------- |
| Fundo          | `#0A0F14` | Base. Nunca fundo branco puro.                            |
| Azul-céu       | `#4FC3F7` | Cor principal (a do Arashi, fragmento do personagem Jon). |
| Branco         | `#F4F7FA` | Texto e blocos de destaque.                               |
| Vermelho       | `#B03A2E` | Um único detalhe por tela.                                |
| Cinza de apoio | `#8FA1B1` | Rótulos e texto secundário.                               |

- **Contraste:** texto sobre azul-céu é **sempre escuro** (`#0A0F14`, ~9,6:1). Texto branco sobre o azul reprova (~1,9:1). Texto comum precisa de 4,5:1 no mínimo.
- **Regra do vermelho:** um detalhe vermelho por tela, nunca do mesmo jeito, e nunca em texto pequeno (~3,2:1 sobre o fundo). A regra vem da lore do Jon: o vermelho da jaqueta da velha está sempre presente em alguma peça dele, nunca igual.
- **Tipografia:** Jost em itálico pesado e inclinada nos títulos; Archivo no corpo; IBM Plex Mono só em código e em dado do Git (data do último commit); rótulos em Archivo, nunca mono. Todas OFL, servidas localmente.
- **Títulos em blocos:** letras e palavras em blocos alternados (branco, azul, contorno) com tamanhos e rotações diferentes. O caos fica no hero e no menu; texto longo fica calmo.
- **Figura de Lichtenberg:** gerada no build com seed fixa, em SVG, do lado esquerdo, pálida em repouso; acende só na transição de página e na porta secreta.
- **Termos duplos:** todo termo de RPG vem com o termo comum (Missões / projetos, Equipamento / stack, Lore / sobre mim, Recrutar / contato).

### Proibido (lista anti-vibecoded)

Gradientes, roxo com preto, cores neon ou pastel genéricas, emojis, travessões no texto (use vírgula ou dois-pontos), ícones genéricos de biblioteca, bento grid, três cards iguais em fileira, pílulas genéricas ("New", "AI-Powered"), depoimentos falsos, porcentagem de habilidade, orbes, grades de pontinhos, "não é X, é Y", fonte ou asset da Atlus (Persona é referência, não fonte).

**Exceção:** a página secreta `/02` usa as cores canônicas dos fragmentos do Jon, incluindo roxos (Kuroto `#B388FF`, Shidenrei `#A855F7`). Ela é a única exceção.

## Animação e movimento

- Toda animação tem alternativa com `prefers-reduced-motion: reduce`: troca de estado instantânea ou fade curto.
- Nenhuma informação depende de animação.
- Hover, foco e clique têm o mesmo tratamento visual (foco de teclado nunca fica invisível).

## Responsividade e acessibilidade

- Mobile first. Testar em 375px, 768px, 1280px e 1440px. Nada de largura fixa em px nos containers; fontes com `clamp()`.
- WCAG 2.2 AA: navegação completa por teclado, foco visível, HTML semântico (`<a>`, `<button>`, `<nav>`, `<main>`).
- Nome em blocos tem `aria-label` com o nome completo e os blocos ficam `aria-hidden`.
- Decoração (raio, segmentos) com `aria-hidden`. Alt text em toda imagem e GIF.

## SEO e privacidade

- Title, description e canônica por página; Open Graph por página; `Person` na home; `hreflang` entre pt e en.
- A página secreta `/02` tem `noindex` e fica fora do sitemap; `/persona` só redireciona para ela.
- Nunca publicar telefone, endereço ou qualquer dado pessoal além de e-mail, LinkedIn e GitHub.
- Nenhuma chave ou credencial no repositório; segredos só em variáveis de ambiente.

## Conteúdo

- Missões concluídas em destaque; no máximo duas missões "em curso", menores, sem GIF, com etapas concretas ("Feito · Agora · Próximo") e link do repositório. Nunca porcentagem.
- Não inventar fatos, números ou depoimentos. Texto que só o João pode escrever fica como placeholder `[entre colchetes]` com uma Issue de `conteúdo`.
- Da lore do Jon, usar só a camada pública (resumo, os sete fragmentos, as regras básicas). Ganchos em aberto, a marca no peito, o oitavo, a velha e termos mortos ("sete rachaduras", "fissuras") ficam fora.
