# habit.exe

> Antes de escrever código Expo, leia https://docs.expo.dev/versions/v56.0.0/
>
> "Dev Quest" é o nome antigo e só sobrevive no caminho da pasta (`dev-quest`) e nos docs de `docs/superpowers` (histórico da versão em sprites 2D, não descreve o código atual).

## O que é
Rastreador de hábitos e lista de tarefas com recompensa de jogo, **para todo mundo** (não só devs: texto novo sem jargão). Por dentro parece um jogo; **na landing e em qualquer divulgação, é hábito e tarefa primeiro** (correção do dono, 31/12/2026). Cumprir um hábito dá moedas e XP e acerta um golpe no chefe da semana. Moedas viram móveis e roupas num quarto **3D de verdade**. Web primeiro; o pacote iOS é gerado, mas nunca foi aberto num aparelho e ainda não tem o 3D (`components/game/Stage.tsx` é só um fundo).

## Comandos
```bash
npm run web          # app em dev (a raiz manda para /landing.html)
npm run check        # tipos + testes
npm run build        # gera dist/: landing em /, app em /app.html (vercel.json faz o rewrite)
node tools/build-landing.mjs   # refaz public/landing.js. Rodar ao mexer em landing/
PW=<playwright> node tools/build-thumbs.mjs   # refaz public/itens/*.webp. Rodar ao criar ou mudar item, classe, cabelo ou chefe
PW=<playwright> node tools/build-telas.mjs   # refaz public/telas (fotos do app e do quarto na landing), com dist/ servido em BASE
```

## Como está montado
| Onde | O quê |
|---|---|
| `lib/core/game.ts` | Todas as regras, puras: `(save, agora) => { save, events }`. Sem tela, sem rede |
| `lib/core/catalog.ts` | Itens, preços, níveis, chefes, classes, conquistas, missões |
| `lib/core/home.ts` | Os 4 cômodos (quarto nv 1, sala 3, cozinha 5, terraço 8), os cantos de cada um e uns 140 itens. Raridade sai do preço (`rarityOf`); 3 ofertas por dia (`dealsOf`) |
| `lib/game/sky.ts` + `lib/weather.ts` | Luz contínua pela hora do aparelho (`skyAt`), nascer e pôr do sol reais se a pessoa liberar a localização, rotina do herói (`routineAt`). `?hora=21:30` na URL finge outro horário |
| `lib/core/hero.ts` | Corpo do herói (raça, pele, cabelo, altura, peso...) e as 8 classes com promoção nos níveis 5 e 12 |
| `lib/core/dates.ts` | "Hoje" e "semana" no fuso do aparelho. Nunca usar `toISOString()` para o dia |
| `lib/core/store.ts` | O save vivo em `localStorage` (`habitexe.save`), eventos e desfazer |
| `lib/room/` | Motor 3D em three.js puro: `engine` (cena, câmera, golpes), `places` (onde cada canto fica e a casca de cada cômodo), `items` + `items-quarto` + `items-casa` (modelos), `bits` (peças de montar), `character` (corpo e movimento), `look` (rosto, cabelo, roupa, arma), `bosses`, `arena` (palco do chefe) |
| `components/game/Stage.web.tsx` | Um único canvas que nunca desmonta. As telas só pedem câmera e prévia com `useStage()` |
| `components/game/` | HUD, painel, avisos, tour com máscara |
| `lib/cloud.ts` + `lib/supabase.ts` | Conta opcional. Sem Supabase configurado, tudo de conta some da interface |
| `landing/main.ts` + `public/landing.html` + `landing.css` | Landing: vende um **rastreador de hábitos e lista de tarefas**. A página é uma lista que se risca; o jogo só aparece na seção de recompensa. **Sem motor 3D nem Lenis na landing** (travavam): o quarto são 16 fotos em `public/telas/q0..q15` |
| `lib/core/draft.ts` | O que a pessoa escreve na lista da landing vai para o cadastro (`habitexe.rascunho`) |
| `docs/IDEIAS-RPG.md` | Pesquisa de RPGs: o que entrou e o que vem depois |

## Regras que não podem quebrar
- **Nada demoníaco nem do oculto:** o dono é cristão e pediu para tirar (31/12/2026). Sem inferno, demônio, chifre, caveira, fantasma, bruxaria ou ritual, em raça, item, chefe, ícone ou texto. A raça Infernal virou Anjo (`reviveBody` converte saves antigos).
- **Classes:** mundo neon/geek, nada medieval (o dono não gostou de mago, paladino etc.): Hacker, Gamer, Ronin Neon, Astronauta, Cientista Maluco, Skatista, Caçador de Recompensas, DJ. As **chaves internas são antigas** (`security`, `frontend`, `backend`, `devops`, `data`, `mobile`, `qa`, `indie`) e não mudam, porque estão nos saves.
- **Item novo:** entra em `catalog.ts` e em `lib/room/items-quarto.ts` ou `items-casa.ts` (casa) ou `lib/room/look.ts` (roupa) com a mesma chave, e ganha miniatura.
- **Desfazer** só vale para a última jogada (`undoTo`); voltar um save antigo apagaria as seguintes.
- **Perder a sequência** nunca tira moedas, XP ou itens.
- **Nada inventado na landing:** sem depoimento, número de usuários ou uptime falsos.
- **Plus e pagamento** saíram da interface: a ativação era de mentira. Só voltam com cobrança real.
- Texto para o usuário sem travessão. Fonte de pixel (`Px`) só em múltiplos de 8.
- Feature nova ganha passo no `Tour.tsx`.

- **Hora real:** nada de luz fixa. Item que depende da hora lê `ambient.hour`/`ambient.night` (`kit.ts`). De dia o quarto tem que parecer dia (pedido do dono).
- **Toque:** todo item da casa tem `say` e reage (`tap`). Cômodo só é montado na primeira visita (`fill`), e o corte espera os shaders (`visit`).
- **Motor 3D:** mudança de cena passa pela fila `safe()` até os shaders compilarem. Antisserrilhado só na `ScenePass`: no composer inteiro dobra o custo por quadro.
- **Aparência e troca de classe** são sempre grátis.

## Visual
Fonte de verdade: `lib/ui/theme.ts`. Verde é ação, dourado é recompensa. Press Start 2P nos títulos, JetBrains Mono no resto. Cantos em degrau (`notch`). Movimento: 120, 240 e 520 ms.

## Nuvem (falta ligar)
O projeto no Supabase ainda não existe. Para ligar: aplicar `supabase/migrations/001_saves.sql` e definir `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY` (em `.env.local` e na Vercel). Nunca testado contra um banco real.

## Publicação
No ar em https://habit-exe-three.vercel.app (Vercel, conta gmggdev). O deploy é manual, o push não publica: `npx vercel deploy --prod --yes --scope team_0wt8UutoP1HLaj11SUUObVAa`

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
