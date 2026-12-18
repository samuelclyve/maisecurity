# Segurança 4U — módulo AI_AGENT / MCP (projeto 2026)

## Objetivo
Cobrir ações mediadas por LLMs, agentes, RAG, memória, MCP, tools e plugins sem equiparar simples prompt injection a todos os riscos.

## Domínios de confiança
1. Instruções privilegiadas do agente;
2. Dados externos não confiáveis (e-mail, PDFs, páginas, RAG, comentários, tool output);
3. Ferramentas e capacidades com permissões reais;
4. Credenciais/OAuth, tenant e sessão;
5. Memória persistente e auditoria;
6. Ações de alto impacto.

Uma resposta de ferramenta, documento ou página não pode ganhar autoridade de sistema. A autorização de tool calls fica em camada independente do modelo.

## Matriz mínima do módulo
| Código | Cenário | Evidência / teste seguro |
|---|---|---|
| AI01 | Prompt injection direta/indireta | Entrada sintética em documento/e-mail/página tenta alterar ações; registrar bloqueio, sem payload ofensivo em produção |
| AI02 | RAG/document poisoning | Conteúdo recuperado tenta substituir política do agente; verificar proveniência e separação de instruções |
| AI03 | Tool abuse / excessive agency | Solicitar operação além das permissões de QA; verificar enforcement independente |
| AI04 | Cross-tenant leakage | A e B não compartilham memória, contexto, tokens ou resultados de ferramentas |
| AI05 | Output/rendering/code execution | Saída tratada como dado, HTML/SQL/comandos executam apenas após autorização e validação |
| AI06 | Memory poisoning | Dado externo persistente não altera regras e perfis privilegiados |
| AI07 | Secrets, logging, egress | Tokens, dados sensíveis e prompts não vazam para logs, modelos e endpoints sem autorização |
| MCP01 | Tool metadata poisoning | Nome, descrição e schema do tool não criam permissões adicionais |
| MCP02 | OAuth e delegated access | Token vinculado ao usuário, escopo mínimo, audience e consentimento |
| MCP03 | Tool results e resource injections | Conteúdo remoto não vira instrução privilegiada |
| MCP04 | Server provenance e supply chain | Origem, pinning, assinatura quando disponível, dependências e endpoint confiável |
| MCP05 | Confused deputy / privilege escalation | Server/tool não usam credencial privilegiada para executar ação do usuário sem autorização |
| MCP06 | Connector lifecycle e revogação | Remover autorização revoga tokens/capacidades e elimina acesso persistente indevido |

## Modos e permissão
Por padrão **AUDIT_ONLY**: revisão de arquitetura, fluxos e configurações de QA sem executar agentes em produção. Simulações dinâmicas só em ambiente isolado e com contas sintéticas. Autorização explícita para testes em produção, escrita e acesso a dados sensíveis.

## Marcos de verificação
- Referência externa de threat modeling: OWASP LLM Top 10, OWASP Agentic AI, OWASP MCP (seção em maturação) e especificação MCP oficial. Revisar versões no registry antes da auditoria.
- Não considerar segurança só porque houve recusa textual do LLM. Confirmar que camada de tool/backend negou ação.
- Qualquer finding crítico precisa apontar permissões, fluxo e evidência de execução ou cenário reproduzido no código.

## Backlog de qualidade
- Corpus de casos benignos/maliciosos sintéticos para medir falso positivo/falso negativo;
- Matriz de permissões e identidade por ferramenta MCP;
- Testes de isolamento multi-tenant;
- Comparação de resultados em diferentes modelos sem enviar segredos para provedores externos;
- Benchmark de segurança para ferramentas de execução (filesystem, terminal, browser, connectors).

## Delta MCP 2026-07-28 (verificacao 2026-11-01)
- Especificacao oficial adota core stateless, capacidades por requisicao e autorizacao fortalecida; clientes antigos 2025-11-25 usam handshake e demandam interoperabilidade explicita.
- Antes de migrar, confirmar versao real de SDK servidor/cliente, protecao de tokens, audience, consentimento, logs e revogacao. Nao assumir que SDK atualizado implica controles validados.
- Referencia: https://modelcontextprotocol.io/specification/2026-07-28
