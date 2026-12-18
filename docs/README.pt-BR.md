# MaiSecurity — português (Brasil)

**Metodologia modular de auditoria de segurança para aplicações, agentes de IA e integrações MCP.**

O MaiSecurity organiza uma revisão de segurança por **escopo, controles, ameaças e evidências**. Não é um scanner automático e não garante que uma aplicação esteja segura.

## O que existe

- 21 controles de segurança (C01–C21).
- 8 cenários de ataque (A1–A8).
- 18 módulos escolhidos conforme a tecnologia do projeto.
- Modelo JSON de relatório e verificação de estrutura.
- Ferramenta local que lista módulos, monta planos, cria relatórios iniciais com verificações pendentes e faz validação estrutural básica sem realizar escaneamento.
- [Agent Skill](../skills/maisecurity-review/SKILL.md) para revisões assistidas por agentes, com revisão humana.
- Demonstração interativa de seleção de módulos, sem enviar arquivos do seu sistema.

## Comece

É necessário Node.js 20 ou superior:

```bash
npm test
node bin/maisecurity.mjs modules
node bin/maisecurity.mjs plan --stack web,api,ai,mcp
node bin/maisecurity.mjs validate examples/audit-example.json
node bin/maisecurity.mjs init --project demo --stack web,api,ai,mcp --out reports/demo.json
```

## Regras

A auditoria começa no modo `AUDIT_ONLY` (somente leitura). Acesso a serviços externos, testes dinâmicos, coleta de dados, correções e execução em produção dependem de autorização separada. `PASS` exige evidência; encontrar um indício por expressão regular não comprova vulnerabilidade. Nunca publique credenciais ou dados pessoais.

Leia [a documentação em inglês](../README.md), [metodologia](METHODOLOGY.md), [fontes](STANDARDS.md), [política de segurança](../SECURITY.md) e [contribuição](../CONTRIBUTING.md).

**Projeto independente, não afiliado ou certificado por OWASP, NIST, OpenSSF ou pelos responsáveis pelo protocolo MCP.**
