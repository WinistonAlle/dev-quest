# habit.exe

> Antes de escrever código Expo, leia https://docs.expo.dev/versions/v56.0.0/
>
> "Dev Quest" é o nome antigo e só sobrevive no caminho da pasta (`dev-quest`) e nos docs de `docs/superpowers` (histórico da versão em sprites 2D, não descreve o código atual).

## O que é
Jogo de hábitos para devs. Cumprir um hábito dá moedas e XP e acerta um golpe no chefe da semana. Moedas viram móveis e roupas num quarto **3D de verdade**. Web primeiro; o pacote iOS é gerado, mas nunca foi aberto num aparelho e ainda não tem o 3D (`components/game/Stage.tsx` é só um fundo).

## Comandos
```bash
npm run web          # app em dev (a raiz manda para /landing.html)
npm run check        # tipos + testes
npm run build        # gera dist/: landing em /, app em /app.html (vercel.json faz o rewrite)
node tools/build-room.mjs   # refaz public/room.js, o motor 3D que a LANDING usa. Rodar ao mexer em lib/room
```

## Como está montado
| Onde | O quê |
|---|---|
| `lib/core/game.ts` | Todas as regras, puras: `(save, agora) => { save, events }`. Sem tela, sem rede |
| `lib/core/catalog.ts` | Itens, preços, níveis, chefes, classes, conquistas, missões |
| `lib/core/dates.ts` | "Hoje" e "semana" no fuso do aparelho. Nunca usar `toISOString()` para o dia |
| `lib/core/store.ts` | O save vivo em `localStorage` (`habitexe.save`), eventos e desfazer |
| `lib/room/` | Motor 3D em three.js puro: `engine` (cena, câmera, golpes), `items`, `character`, `bosses` |
| `components/game/Stage.web.tsx` | Um único canvas que nunca desmonta. As telas só pedem câmera e prévia com `useStage()` |
| `components/game/` | HUD, painel, avisos, tour com máscara |
| `lib/cloud.ts` + `lib/supabase.ts` | Conta opcional. Sem Supabase configurado, tudo de conta some da interface |
| `public/landing.html` | Landing estática, com o mesmo motor 3D |

## Regras que não podem quebrar
- **Item novo:** entra em `catalog.ts` e em `lib/room/items.ts` com a mesma chave.
- **Desfazer** só vale para a última jogada (`undoTo`); voltar um save antigo apagaria as seguintes.
- **Perder a sequência** nunca tira moedas, XP ou itens.
- **Nada inventado na landing:** sem depoimento, número de usuários ou uptime falsos.
- **Plus e pagamento** saíram da interface: a ativação era de mentira. Só voltam com cobrança real.
- Texto para o usuário sem travessão. Fonte de pixel (`Px`) só em múltiplos de 8.
- Feature nova ganha passo no `Tour.tsx`.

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
