# Especificação do portfólio

Fonte da verdade do projeto. Quando uma decisão mudar, atualize este arquivo no mesmo PR que a implementa. As regras de execução (fluxo, paleta, proibições) ficam no [`AGENTS.md`](../AGENTS.md); aqui fica o porquê e o quê.

Protótipos visuais: https://claude.ai/artifact/DuqQSmsRouFqe2AR6y72KD. Referências atuais: **D3** (site) e **E2** (página secreta). As outras versões são histórico.

## Visão

Um portfólio rápido e direto, com **uma assinatura**: a ficha de personagem na linguagem visual de Persona. Substitui o portfólio antigo em PHP.

- **Público principal:** recrutadores e devs avaliando candidatos a estágio ou trainee.
- **Teste dos 30 segundos:** em 30 segundos, sem rolar muito, o visitante sabe quem é o João, o que ele faz, que está buscando estágio ou trainee, onde estão os projetos, como baixar o currículo e como entrar em contato.
- **Conceito:** o site funciona como um site normal. A identidade vem do hero, do menu, da tipografia e das animações, nunca de um jogo que o visitante precise jogar.
- **Assinatura:** a ficha de RPG (classe, nível, equipamento, missões, lore) e a página secreta do Jon.

## Identidade visual

Linguagem de Persona (diagonais, contraste, tipografia como gráfico) com cor e motivos próprios. Persona é referência, nunca fonte: nada de logo, fonte ou asset da Atlus.

| Token          | Valor     | Uso                                                  |
| -------------- | --------- | ---------------------------------------------------- |
| Fundo          | `#0A0F14` | Base escura; nunca branco puro                       |
| Azul-céu       | `#4FC3F7` | Cor principal, a do Arashi                           |
| Branco         | `#F4F7FA` | Texto e blocos de destaque                           |
| Vermelho       | `#B03A2E` | Um único detalhe gráfico por tela (a cor da jaqueta) |
| Cinza de apoio | `#8FA1B1` | Rótulos e texto secundário                           |

- **Contraste:** texto sobre azul-céu é sempre escuro. Vermelho nunca em texto.
- **Tipografia:** Jost em itálico pesado e inclinada nos títulos (parente livre do Futura), Archivo no corpo, IBM Plex Mono só em código e em dado do Git (data do último commit); rótulos em Archivo, nunca mono. Todas OFL, servidas localmente.
- **Títulos em blocos:** letras e palavras em blocos alternados com tamanhos e rotações diferentes. O caos fica no hero e no menu; o conteúdo longo fica calmo.
- **Lichtenberg:** raio ramificado gerado no build com seed fixa, do lado esquerdo, pálido em repouso; acende na transição de página e na porta secreta.
- **Sete segmentos:** a lâmina partida do Jon, usada como detalhe e como porta secreta.
- **Marca do site (favicon):** o brasão da fase 2 do Jon, o 鍔 mokkō, que ele mesmo fez. Contorno de quatro lobos, vão central em hexágono alongado com a ponta para cima, furo oval só do lado esquerdo. Uma cor, sem anel, nunca vermelho. O 釘抜 kuginuki (fase 1) nunca é usado. Detalhes na Issue #28.

## Estrutura do site

| Rota              | Conteúdo                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`               | Hero, menu, missões concluídas, missões em curso, equipamento, lore curta, recrutar                                                        |
| `/missoes/[slug]` | Estudo de caso: resultado em uma frase no topo, problema, decisões, stack, o que deu errado, o que aprendi, repositório, GIF ou vídeo real |
| `/sobre`          | Lore completa, trajetória, vínculos (hackathon) e currículo em PDF                                                                         |
| `/privacidade`    | Política curta: analytics sem cookies, nenhum dado pessoal coletado                                                                        |
| `404`             | No tom do site, com uma fala de NPC escrita pelo João                                                                                      |
| `/02` (oculta)    | Página secreta do Jon. Fora do sitemap, com `noindex`; `/persona` redireciona para ela                                                     |
| `/en/...`         | As mesmas rotas em inglês                                                                                                                  |

### Hero

- Nome em blocos, "Dev Full Stack" e "Buscando estágio ou trainee".
- "Último ano de ADS · Campo Mourão (PR) · Formatura jul/2027".
- Botões "Ver projetos" e "Baixar currículo (PDF)".
- Funciona sem foto. Uma foto em duotone azul pode entrar depois, como melhoria; nunca silhueta ou placeholder.

### Mapeamento da ficha

Todo termo de RPG vem com o termo comum.

- **Classe e nível:** Dev Full Stack · último ano de ADS.
- **Equipamento / stack:** lista de itens por categoria (linguagens, back-end, front-end, banco, infra) e um grupo "Em treino" (Java, Spring Boot). Nunca porcentagem.
- **Missões / projetos:** ver abaixo.
- **Lore / sobre mim:** trajetória em primeira pessoa. Texto do João; até lá, placeholder.
- **Recrutar / contato:** e-mail (joaovitormcz16@gmail.com), LinkedIn e GitHub.

### Missões

Seguem o currículo.

- **Concluídas, em destaque:** PC Forge (o projeto principal) e Task Manager API.
- **Em curso, no máximo duas, menores e sem GIF:** DiskDoctor e BattleForge. Rótulo "Em curso", marcador de segmento aceso pela metade, etapas concretas ("Feito · Agora · Próximo") e sempre o link do repositório.
- **Missão em curso só entra pronta:** com qualquer texto `[entre colchetes]` no resumo ou nas etapas, ela não é publicada. Sem nenhuma pronta, a seção "Em curso" some da home.
- Quando o BattleForge ficar pronto, ele sobe para as concluídas.
- A data do último commit vem da API do GitHub no build, com rebuild diário. Missão sem commit há mais de 60 dias continua na lista, com o rótulo "Pausada" e o segmento apagado, para não contradizer o currículo.

### Página secreta

Os sete segmentos cinza do rodapé levam a `/02` ("Personagem · 02", depois do "Personagem · 01" do hero, que também é uma porta: no hover ou foco o 01 vira 02; a rota antiga `/persona` redireciona, para não pôr a marca da Atlus na URL). Em repouso os segmentos ficam desalinhados (o Coro) e montam no hover ou no foco. Lá: o resumo do Jon, os sete fragmentos com suas cores canônicas, o Original e, no fim, a revelação de que o azul do site é o do Arashi. Só a camada pública da lore. Uma pista no console, na voz do Meikō (responde ao que ninguém perguntou), aponta para a porta sem dar a instrução.

## Arquitetura e stack

Site estático em **Astro + TypeScript**, quase sem JavaScript no cliente, sem backend.

| Camada         | Escolha                                           | Por quê                                               |
| -------------- | ------------------------------------------------- | ----------------------------------------------------- |
| Framework      | Astro (estático)                                  | Zero JS por padrão, SEO e performance, sitemap pronto |
| Linguagem      | TypeScript estrito                                | Stack principal do João                               |
| Conteúdo       | Content collections em MDX com schema Zod         | Uma missão nova é um arquivo novo                     |
| Interatividade | Scripts pequenos em TS                            | O resto é HTML e CSS                                  |
| Animação       | GSAP onde há sequência coreografada; CSS no resto | Hero, menu e transições são o coração da estética     |
| Estilo         | CSS com custom properties                         | Sem framework de UI, para não herdar cara de template |
| Contato        | Só links                                          | O site não coleta dado pessoal                        |
| Idiomas        | i18n nativo do Astro: `pt` em `/`, `en` em `/en/` | Sem biblioteca extra; rótulos em `src/i18n/ui.ts`     |
| Deploy         | Vercel, subdomínio gratuito até o lançamento      | Preview por PR, produção no merge da `main`           |

Sem Docker: não há servidor para empacotar. Local é `npm run dev`.

## Animação, responsividade e acessibilidade

- **Animação:** entrada do nome em sequência; menu que "salta" no hover, foco e clique; cortina diagonal azul-céu entre páginas; missões entrando ao rolar. Com `prefers-reduced-motion: reduce`, troca instantânea ou fade curto. Nenhuma informação depende de animação.
- **Responsividade:** mobile first, testado em 375, 768, 1280 e 1440px. Diagonais menores no celular; os blocos do nome quebram sem sair da tela.
- **Acessibilidade:** WCAG 2.2 AA, teclado completo, foco visível, `aria-label` no nome em blocos, decoração com `aria-hidden`, alt text em toda imagem.

## SEO, privacidade e qualidade

- **SEO:** title, description e canônica por página; Open Graph; `hreflang`; `Person` na home; sitemap; `robots.txt`; `llms.txt`.
- **Privacidade:** analytics sem cookies, sem banner; nenhum telefone ou endereço publicado, nem no currículo em PDF; nenhuma credencial no repositório.
- **Qualidade:** Biome, `astro check`, build no CI; Playwright para navegação, menu por teclado, troca de idioma e porta secreta; Lighthouse CI com meta de 95+.

## Fluxo de trabalho

- Toda mudança nasce numa Issue (rótulos `nova função`, `melhoria`, `correção`, `conteúdo`) dentro de um marco.
- Branch `tipo/<número>-descricao` a partir da `main`; sem `develop`. O Git Flow completo fica demonstrado em outros projetos.
- Conventional Commits em português; PR para a `main` com `Closes #<número>`; CI verde antes do merge; o João faz o merge.
- **LinkedIn:** um post por marco (a decisão de identidade com os protótipos, o primeiro deploy, a página secreta, o lançamento), mostrando processo e decisões reais.

## Fora do escopo

Termos de Uso, banner de cookies, formulário, CTA fixo no mobile, skeleton loaders, Datadog, New Relic, Codecov, Stryker, rotinas de exportar e apagar dados, Three.js, fontes de fã ou da Atlus, preços e depoimentos.

## Marcos

1. **Fundação:** repositório, Astro + TS, Biome, `AGENTS.md`, CI, deploy de preview.
2. **Esqueleto:** tokens, layout com SEO, todas as rotas com conteúdo real e sem animação, responsivo e acessível.
3. **Identidade:** hero em blocos, menu Persona, Lichtenberg, favicon mokkō, visual da D3.
4. **Movimento:** GSAP, transições de página, movimento reduzido.
5. **Lançamento:** página secreta, inglês, analytics, Lighthouse 95+, última atividade das missões, domínio próprio e post de lançamento.

## Pendências do João

- Frase da lore e fala da 404.
- Currículo em PDF sem telefone.
- GIF ou vídeo curto do PC Forge e do Task Manager API.
