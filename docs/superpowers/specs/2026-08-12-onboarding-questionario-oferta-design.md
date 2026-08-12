# Questionário de onboarding + oferta de fundador — Design

**Data:** 2026-08-12
**Status:** aprovado, não implementado

## Problema

O onboarding atual (`goals → level → preview → plus`) coleta duas informações,
personaliza pouco e termina num beco: o botão "DESBLOQUEAR TUDO" do `plus.tsx`
dispara `showAlert('Em breve!')`. Não existe preço, não existe cobrança, e o
`is_plus` só é ativado por um botão de demonstração no `profile.tsx`.

O objetivo é transformar esse fluxo num funil que qualifica o usuário, devolve
uma personalização real e termina numa oferta de fundador do plano Plus anual.

## Decisões

| Decisão | Escolha |
|---|---|
| Cobrança | Stripe Payment Link + webhook em Edge Function do Supabase |
| Preço âncora | R$ 14,90/mês (R$ 178,80/ano) |
| Oferta de fundador | R$ 89/ano — 50% off, R$ 7,42/mês equivalente |
| Escassez | 500 vagas de fundador, contador real lido do banco |
| Momento da oferta | Fim do onboarding, com reexibição única após o primeiro hábito concluído |
| Garantia | 7 dias (obrigação do CDC, anunciada como benefício) |

### Por que anual e não mensal

Habit tracker tem churn mensal alto. O plano anual pago à vista dá caixa
imediato e entrega ao usuário o compromisso que ele veio comprar. A ponte
argumentativa vem da pergunta 8: a pessoa declara uma meta de 90 dias, hábito
consolida em torno de 66 dias, plano mensal cobre 30. O anual não é "o caro", é
o único do tamanho do objetivo declarado.

### Por que vagas e não contador regressivo

O público é dev e reconhece urgência falsa imediatamente; o efeito de um
countdown fabricado é o oposto do pretendido. Vaga limitada é verificável,
acaba de verdade, e casa com a conquista `early_adopter` (primeiros 500
usuários) já semeada na migration 002.

## Bloqueio de lançamento

**A oferta não vai ao ar antes que os 6 sprites de setup Plus existam.**

Os 7 itens marcados `is_plus` no catálogo são exatamente os que não têm PNG:
Monitor Ultrawide, Teclado Custom RGB, Herman Miller, Mesa em Pé, Pro Lighting,
Stream Deck (setup) e Moletom Python (avatar, categoria que ainda não renderiza).
Hoje todos caem no fallback de caixa colorida do `SceneRenderer`.

Dos cinco benefícios anunciados em `PLUS_BENEFITS` (`app/(app)/profile.tsx`), só
o badge está pronto. Estatísticas detalhadas, temas exclusivos e personagem
animado não existem — o último depende da spec
`2026-08-09-personalizacao-e-animacao.md`, ainda em proposta.

Os 6 sprites de setup são a menor entrega que torna a cobrança defensável. O
item de avatar e os demais benefícios ficam declarados como roadmap na própria
tela de oferta.

## As 8 perguntas

Estrutura em quatro atos. A ordem é parte do design.

### Ato 1 — Momentum

1. **O que você quer melhorar?** (múltipla, já existe) → hábitos sugeridos
2. **Como você se descreve?** (única, já existe) → tom das sugestões

### Ato 2 — O problema

3. **Onde você trava?** (única) — largo em uma semana / esqueço na correria /
   fim de semana quebra tudo / faço mas não vejo progresso
   → estrutura dos hábitos sugeridos (diário vs semanal) e ênfase da home
4. **Há quanto tempo você tenta resolver isso?** (única) — semanas / meses /
   mais de um ano / desde sempre
5. **Quantos apps ou métodos você já largou?** (única) — nenhum / 1–2 / 3+ /
   perdi a conta

### Ato 3 — O custo

6. **O que essa inconsistência já te custou?** (múltipla) — vaga ou promoção /
   projeto parado / saúde / horas em scroll / confiança em mim mesmo

Sem essa pergunta, R$ 89 é comparado a uma assinatura de streaming. Com ela, é
comparado ao custo que a pessoa acabou de declarar.

### Ato 4 — O compromisso

7. **Quanto tempo por dia, de verdade?** (única) — 5 / 15 / 30 / 60+ min
   → quantidade e dificuldade dos hábitos iniciais
8. **Daqui a 90 dias, o que você quer poder dizer?** (única) — virei consistente /
   terminei o projeto / estou pronto pra vaga / cuidei de mim sem culpa
   → headline do diagnóstico e da oferta; base do argumento do plano anual

Todas de um toque, sem digitação. Perguntas 1, 2, 3 e 7 alteram o
comportamento do app; 4, 5, 6 e 8 alimentam diagnóstico e oferta.

**O desconto não é anunciado antes ou durante as perguntas.** Prometer o prêmio
na entrada transforma as respostas em cliques apressados e destrói a
personalização que dá argumento à oferta.

## Restrição de conteúdo (não negociável)

A tela de oferta devolve a dor declarada pelo usuário. **Nenhuma variante de
copy pode afirmar ou sugerir retorno financeiro** ("assine e conquiste a vaga",
ganhos estimados, comparação com salário). Isso é promessa de renda, com
exposição no CDC e nas políticas das lojas de aplicativo. Coberto por teste
automatizado em `offer.ts`.

## Tela de diagnóstico

Estética de terminal, montada a partir das respostas:

```
$ habit.exe analyze --profile

> padrão identificado ................ ABANDONO NA SEGUNDA SEMANA
> tentando resolver isso há .......... MAIS DE UM ANO
> métodos abandonados ................ 3+
> tempo real disponível .............. 15 min/dia

> diagnóstico:
  você não tem problema de disciplina.
  você tem problema de retorno visível.
  listas de tarefas não devolvem nada — por isso
  as três anteriores não sobreviveram.

> plano gerado: 3 hábitos · 15 min · progresso visível
```

Cada trava da pergunta 3 tem seu próprio texto de diagnóstico. Nenhuma
combinação de respostas pode cair num parágrafo genérico.

## Tela de oferta — ordem dos elementos

1. A resposta da pergunta 8, devolvida como frase de abertura
2. A ponte para o anual (90 dias declarados vs 30 dias de um plano mensal)
3. O mecanismo: os apps anteriores eram listas que apagam o que você fez; aqui o
   progresso vira uma cena que permanece e que se perde ao parar
4. Duas colunas honestas: `disponível agora` e `em desenvolvimento`, com roadmap
5. Preço: ~~R$ 178,80/ano~~ → **R$ 89/ano** · R$ 7,42/mês · 50% off mantido
   enquanto a assinatura estiver ativa
6. Contador real: "fundador N de 500"
7. Garantia de 7 dias
8. Duas saídas de mesmo peso visual: `GARANTIR VAGA DE FUNDADOR` e
   `COMEÇAR GRÁTIS`. Sem link de recusa apagado ou minúsculo — dark pattern com
   esse público reduz retenção em vez de aumentar conversão

Recusar não encerra a oferta: as vagas seguem visíveis no perfil e a tela
reaparece uma única vez após a primeira conclusão de hábito.

## Arquitetura

### Telas dirigidas por configuração

`goals.tsx` e `level.tsx` são hoje 85 e 76 linhas de marcação praticamente
idêntica. Replicar isso oito vezes tornaria reordenar perguntas um refactor — e
reordenar é a operação rotineira de um funil de vendas.

```
lib/onboarding/
  questions.ts    # QUESTIONS[] — id, tipo, enunciado, opções, efeito
  store.ts        # estendido + persistência por passo
  diagnosis.ts    # respostas → diagnóstico (pura)
  offer.ts        # respostas → copy da oferta (pura)
  suggest.ts      # respostas → hábitos e dificuldade (pura)

app/(auth)/onboarding/
  [step].tsx      # uma tela, dirigida por QUESTIONS
  diagnosis.tsx
  offer.tsx
```

As quatro funções puras não importam React nem Supabase e rodam no
`jest.game.config.js`.

Componentes novos em `components/ui`: `ChoiceList` (única/múltipla),
`StepHeader` (`$ habit.exe init --step n/8`), `FounderCounter`. Reaproveitam
`HoloFrame`, `Screen`, `Button`, `PixelText`, `MonoText` e os tokens de
`lib/ui/theme.ts`.

### Persistência por passo

O `store.ts` atual é memória pura e só grava na última tela. Com 8 perguntas,
um refresh no meio perde o lead inteiro e não deixa rastro.

Cada resposta é gravada assim que escolhida, junto de `onboarding_step`. Isso
dá **em qual pergunta as pessoas desistem** — sem essa medição não há como
otimizar o funil.

### Schema

Em `profiles`, seguindo o padrão dos 3 campos de onboarding existentes:

```
onboarding_blocker          text
onboarding_duration         text
onboarding_abandoned        text
onboarding_costs            text[]
onboarding_daily_minutes    int
onboarding_goal_90d         text
onboarding_step             int
```

Tabela nova, com ciclo de vida próprio:

```
founder_offers
  user_id            uuid pk → profiles(id)
  status             'seen' | 'dismissed' | 'converted'
  slot_number        int unique null
  stripe_session_id  text null
  seen_at            timestamptz
  converted_at       timestamptz null
```

`slot_number` só é atribuído na confirmação do pagamento — o contador precisa
refletir vagas **vendidas**, não visualizadas. As vagas restantes vêm de um RPC
`founder_slots_remaining()` para não expor a tabela inteira à leitura.

RLS a definir com a skill `supabase-postgres-best-practices` carregada antes de
escrever o SQL: é a tabela que determina quem é pagante.

### Stripe

Payment Link com `?client_reference_id=<user.id>`, o que amarra o pagamento ao
usuário sem SDK de pagamento no app. Edge Function do Supabase recebendo o
webhook:

1. valida assinatura (`STRIPE_WEBHOOK_SECRET` em secrets, nunca no repositório)
2. em `checkout.session.completed`, resolve o usuário por `client_reference_id`
3. grava `is_plus = true`, `status = 'converted'`, atribui `slot_number`
4. idempotente por `stripe_event_id` — o Stripe reenvia eventos

**Riscos aceitos:**
- Pequeno overselling é possível se vários pagamentos ocorrerem simultaneamente
  perto do limite de 500. A resposta correta é honrar as vagas e fechar o link,
  nunca estornar.
- O retorno do Stripe cai numa tela de "processando" com polling, porque o
  webhook é assíncrono e pode chegar depois do usuário.

## Testes

Funções puras (`jest.game.config.js`):

- `diagnosis.ts` — cada trava produz seu texto específico; nenhuma combinação
  cai em texto genérico
- `suggest.ts` — 5 min/dia nunca gera mais de um hábito fácil; "fim de semana
  quebra tudo" gera hábito semanal
- `offer.ts` — a copy sempre cita a resposta da pergunta 8; nenhuma variante
  afirma retorno financeiro
- `questions.ts` — ids únicos, toda opção com chave, ordem sem buraco

Com Supabase mockado (padrão de `useShop`/`useEquipped`): gravação por passo
atualiza `onboarding_step`; o contador lê do RPC.

Webhook: assinatura inválida é rejeitada; evento repetido não atribui vaga duas
vezes; ausência de `client_reference_id` falha alto. Fechamento com passada
manual em modo de teste do Stripe.

## Ordem de implantação

1. Os 6 sprites de setup Plus (bloqueio de lançamento)
2. Migration + `questions.ts` + `[step].tsx` com gravação por passo
3. `diagnosis` + `suggest` — personalização real
4. Stripe em modo de teste: Payment Link, Edge Function, webhook, tela de
   processando
5. `offer.tsx` + reexibição após a primeira conclusão de hábito
6. Modo live

Os passos 2 e 3 entregam valor mesmo que a venda seja adiada. Só o passo 6 é
irreversível.

## Efeitos colaterais assumidos

- `preview.tsx` é hoje um placeholder literal (`[PIXEL ART] SETUP BASICO`).
  Com o `SceneRenderer` pronto, passa a mostrar a cena real — é a melhor prova
  visual disponível. Entra no passo 3.
- `plus.tsx` é substituído por `offer.tsx` e sai do repositório, em vez de
  permanecer como código morto.

## Fora de escopo

- Assinatura mensal (só o anual de fundador é vendido nesta fase)
- Portal de gestão de assinatura, upgrade/downgrade, cancelamento in-app
- Renovação automática ao fim dos 12 meses. Atenção: a tela promete que o
  preço de fundador se mantém enquanto a assinatura estiver ativa, e essa
  promessa vale a partir da primeira venda. A implementação da renovação com
  preço travado precisa existir **antes do primeiro vencimento** — 12 meses
  depois do passo 6, e não pode ser esquecida.
- Testes A/B de copy — a config em `questions.ts` deixa o caminho aberto, mas
  a infraestrutura de experimento não faz parte desta entrega
