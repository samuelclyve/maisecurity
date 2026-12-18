# Pré-publicação — 21 controles obrigatórios 4U

Este checklist complementa os 8 ataques. A versão estruturada é `../methodology/controls.json`, com C01–C21, e os relacionamentos estão em `../methodology/attacks.json`. Não executar duas vezes o mesmo teste por constar em ambas as listas. Os 8 ataques são o núcleo ofensivo; estes 21 controles verificam arquitetura, configuração e operação.

## 1. Protege chaves de API
- segredos privilegiados ficam apenas no servidor;
- frontend recebe somente chaves explicitamente públicas;
- nenhuma resposta/log devolve segredo.

## 2. Arquivos .env não são expostos
- `.env`, backups e exports sensíveis não são versionados;
- servidor web não serve arquivos de ambiente;
- permissões do arquivo são adequadas.

## 3. Sem senha/segredo hardcoded
- código-fonte, exemplos, fixtures e scripts são revisados;
- histórico do Git também é verificado;
- segredo já commitado deve ser rotacionado/revogado — apagar o arquivo não basta.

## 4. Autenticação real
- cadastro/login/logout/reset/OAuth/sessão são revisados;
- o backend exige autenticação;
- evitar enumeração de contas;
- sessão/token tem expiração e renovação coerentes.

## 5. Permissões verificadas no servidor
- autorização não depende da UI;
- RBAC/ownership é validado em cada ação sensível.

## 6. Não confiar em user/tenant ID vindo do cliente
- identidade/autorização deriva da sessão/token confiável;
- IDs enviados pelo frontend são tratados como dados não confiáveis.

## 7. Isolamento entre usuários/empresas
- usuário A não lê/altera/exclui/baixa recurso de B;
- testar BOLA/IDOR e property-level authorization.

## 8. Banco travado
- grants, roles, funções e views são revisados;
- conexão administrativa não é exposta ao cliente.

## 9. Firebase/Supabase/storage protegidos
- Supabase: RLS/policies, buckets, RPC/views e service role;
- Firebase: Firestore/Realtime/Storage Rules;
- outro provider: aplicar controle equivalente.

## 10. Admin protegido
- inventariar páginas, APIs, server actions e funções administrativas;
- checar permissão no backend;
- usuário comum não aciona função privilegiada alterando request.

## 11. Debug desligado em produção
- debug/dev mode, inspector, playground e endpoints internos desativados;
- source maps públicos avaliados conforme risco.

## 12. Erros não vazam detalhes
- usuário recebe mensagem segura;
- sem stack trace, SQL, caminho interno, token, credencial ou detalhes excessivos;
- log interno preserva correlação suficiente sem vazar segredo.

## 13. Validação server-side
- body/query/path/header/file são validados;
- schema, tamanho, formato, enum e limites de negócio;
- frontend não é fronteira de confiança.

## 14. Sanitização/encoding contextual
- XSS/HTML/Markdown/template são tratados conforme o contexto de saída;
- sanitização não substitui autorização nem validação.

## 15. Upload protegido
- limite de tamanho;
- allowlist de tipo;
- não confiar só em extensão/MIME do navegador;
- quando aplicável conferir assinatura/magic bytes;
- nome/path gerado com segurança;
- autorização de leitura/download;
- antivírus/sandbox quando o risco justificar.

## 16. SQL/NoSQL/template/command injection
- queries parametrizadas;
- identificadores dinâmicos por allowlist;
- NoSQL operators controlados;
- template/command/path traversal revisados.

## 17. Limites de tentativa e consumo
- login, cadastro, reset, OTP;
- upload;
- endpoints caros;
- IA;
- mensagens;
- pagamentos e fluxos sensíveis;
- rate limit/backoff/lock temporário conforme contexto.

## 18. Histórico do Git
- procurar segredos em commits anteriores;
- revisar arquivos removidos;
- se segredo foi versionado, rotacionar e registrar incidente.

## 19. Headers e CORS
- HTTPS;
- CORS allowlist;
- CSP quando aplicável;
- anti-clickjacking/frame policy;
- HSTS quando aplicável;
- cookies Secure/HttpOnly/SameSite conforme arquitetura;
- headers de conteúdo adequados.

## 20. Teste como estranho
Executar pelo menos três personas:
- A: usuário sem login;
- B: usuário comum autenticado;
- C: usuário mal-intencionado tentando acessar dados/funções de outro usuário/tenant.

Para cada persona listar ações sensíveis tentadas e resultado observado.

## 21. Auditoria completa antes de publicar
- executar Central de Segurança 4U em AUDIT_ONLY;
- preencher matriz dos 8 ataques;
- gerar relatório;
- revisar manualmente;
- corrigir P0/P1 um a um após aprovação;
- executar teste de verificação de cada correção;
- reauditar antes da promoção da release.

## Complementos obrigatórios 4U

Além dos 21 pontos acima, a Central sempre verifica:
- dependências e supply-chain;
- CI/CD e uso de secrets;
- logs e monitoramento;
- ambientes dev/staging/prod;
- webhooks/OAuth;
- backup/restore;
- IA, RAG, Policy Engine e tool calls;
- incident readiness.
