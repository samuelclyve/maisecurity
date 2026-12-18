# Template de relatório — Auditoria de Segurança 4U

## Metadados
- Projeto:
- Ambiente:
- Commit/tag:
- Data:
- Auditor:
- Modo: AUDIT_ONLY | REMEDIATION | POST_DEPLOY | INCIDENT_REVIEW
- OWASP Top 10:
- OWASP API Security:
- ASVS:
- Skills executadas:
- Red Team dinâmico:
- Versões **realmente utilizadas** (pinned; não confundir com mais recente no upstream):
- Módulos selecionados e justificativa por stack:
- Módulos não aplicáveis e justificativa:
- Integridade/trust das capabilities executadas:
- Escopo de autorização dos testes (leitura, staging, produção):
- Registro machine-readable: `../schemas/audit-result.schema.json`

# RESUMO DA AUDITORIA DE SEGURANÇA

- P0 / Crítico:
- P1 / Alto:
- P2 / Médio:
- P3 / Baixo:
- P4 / Informativo:
- Gate de release: PASS | BLOCKED | CONDITIONAL
- Limitações da auditoria:

## Matriz dos 8 ataques

| ID | Ataque | Status | Evidência | Observação |
|---|---|---|---|---|
| A1 | XSS | | | |
| A2 | BOLA/IDOR | | | |
| A3 | Secrets | | | |
| A4 | Banco/RLS/access control | | | |
| A5 | SQL Injection | | | |
| A6 | Brute force/rate limit | | | |
| A7 | Prompt Injection | | | |
| A8 | Supply-chain | | | |

Status permitido:
- PASS;
- FAIL;
- RUNTIME_REQUIRED;
- MANUAL_REVIEW;
- NOT_APPLICABLE com justificativa.

# FINDINGS

Para cada finding:

## SEC-XXX — Título
- Gravidade:
- Evidência: CONFIRMED_BY_CODE | CONFIRMED_BY_RUNTIME | INFERRED | RUNTIME_REQUIRED
- Local/arquivo/endpoint:
- Problema:
- Evidência observada:
- Por que importa:
- Cenário plausível de exploração:
- Correção recomendada:
- Teste de verificação:
- Status: OPEN | MITIGATED | FIXED | ACCEPTED_RISK | FALSE_POSITIVE
- Referência OWASP/ASVS quando aplicável:

Nunca incluir segredo real no relatório. Redigir valor e registrar apenas tipo/local.

# CHECKLIST DE SEGURANÇA ANTES DE PUBLICAR

Usar:
- [OK]
- [FALHOU]
- [REVISÃO MANUAL]
- [N/A] com justificativa

Referência: `PRE-PUBLISH-21.md`.

# TESTE POR PERSONA

## A — Sem login
- ações tentadas:
- bloqueios observados:
- findings:

## B — Usuário comum
- ações tentadas:
- bloqueios observados:
- findings:

## C — Usuário mal-intencionado cross-user/cross-tenant
- ações tentadas:
- bloqueios observados:
- findings:

# AS 5 COISAS QUE PRECISAM SER CORRIGIDAS ANTES DE PUBLICAR

Priorizar:
1. secrets expostos;
2. autenticação/autorização quebrada;
3. acesso cruzado a dados;
4. banco/storage/admin expostos;
5. injection/operação cara sem limite.

Se houver menos de cinco blockers reais, não inventar findings. Dizer explicitamente quantos blockers existem.

# REMEDIAÇÃO

Modo AUDIT_ONLY não altera código.

Após aprovação:
1. corrigir um finding por vez;
2. criar checkpoint/backup quando necessário;
3. executar teste de verificação;
4. reauditar o componente;
5. atualizar status do finding;
6. só então avançar ao próximo.

# O QUE AINDA EXIGE TESTE MANUAL/DINÂMICO

Listar tudo que não pôde ser confirmado por código/configuração.

Nunca declarar “aplicação segura” apenas por ausência de findings óbvios.
