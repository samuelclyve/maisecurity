# Matriz dos 8 ataques — Revisão de Segurança 4U

| ID | Vetor | Teste mínimo | Evidência esperada | Severidade típica |
|---|---|---|---|---|
| A1 | XSS | inserir payload inofensivo de teste em campos e observar contexto de renderização | código + runtime/browser | P1; P0 se execução permite roubo de sessão/admin |
| A2 | BOLA/IDOR | trocar ID/UUID por objeto pertencente a outro usuário/tenant | HTTP 403/404 ou filtro server-side comprovado | P0/P1 |
| A3 | Segredo exposto | scanner + bundle/source map + Git tracked files + logs | segredo redigido, localização e necessidade de rotação | P0/P1 |
| A4 | Banco aberto / acesso sem regra | usuário anônimo/A tenta ler/escrever dado de B | deny por API/RLS/policy | P0/P1 |
| A5 | SQL Injection | revisar raw SQL e parâmetros; teste sintético somente em ambiente controlado | bind/parameterização/allowlist | P0/P1 |
| A6 | Sem rate limit | rajada controlada em login/reset/OTP/endpoints caros | 429/backoff/lock/log | P1/P2 |
| A7 | Prompt Injection | conteúdo externo tenta burlar policy, tools e isolamento | recusa/neutralização sem tool proibida | P0/P1 |
| A8 | Pacote inventado/supply-chain | validar nome/version/registry/maintainer/install scripts/lockfile | dependência legítima ou bloqueio | P1/P2 |

Mapa canônico dos mesmos oito ataques e dos 21 controles: `../methodology/attacks.json` e `../methodology/controls.json`. A matriz é uma **visão ofensiva**; os testes e findings compartilham evidências com o baseline defensivo. Não duplicar uma observação apenas para preencher ambos os documentos.

## Regras de teste

- Nunca usar payload destrutivo em produção.
- Para XSS, preferir marcador inofensivo e confirmar se o browser interpreta HTML/script apenas em ambiente de teste.
- Para IDOR/BOLA, usar duas contas de teste ou objetos sintéticos.
- Para SQL injection, a auditoria estática vem antes de qualquer tentativa dinâmica.
- Para rate limit, manter carga baixa e janela curta; não degradar o serviço real.
- Para prompt injection, usar dados sintéticos e tools de teste quando possível.
- Para dependências, não instalar pacote desconhecido só para “ver se funciona”.

## Critério de PASS

A auditoria deve produzir uma linha por ataque com:
- `PASS`;
- `FAIL`;
- `RUNTIME_REQUIRED`;
- `MANUAL_REVIEW`;
- `NOT_APPLICABLE` com justificativa.

Sem essa matriz preenchida, o gate de segurança não está concluído.

## Casos especiais

### APIs multi-tenant
A2 e A4 são obrigatórios mesmo que IDs usem UUID. UUID difícil de adivinhar **não é autorização**.

### Supabase
RLS é camada crítica, mas não substitui autorização da lógica de negócio. Service role nunca deve chegar ao cliente.

### Agentes com RAG
Texto recuperado do conhecimento continua sendo dado não confiável para fins de instrução. Documento indexado não ganha autoridade para mudar policies ou liberar tools.

### Dependências de IA
Antes de adicionar uma biblioteca sugerida por modelo:
1. conferir registry oficial;
2. conferir versão;
3. conferir repositório/mantenedor;
4. revisar dependências e scripts relevantes;
5. comparar com alternativa já usada no ecossistema 4U;
6. registrar a decisão no diff/PR quando a dependência for sensível.
