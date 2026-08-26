# Padrão de Commits

Este projeto segue o padrão **Conventional Commits**, garantindo histórico legível, changelog automático e compatibilidade com versionamento semântico.

## Formato

```
<tipo>(<escopo opcional>): <descrição curta>

<corpo opcional>

<rodapé opcional>
```

## Tipos

| Tipo       | Quando usar                                                         |
|------------|----------------------------------------------------------------------|
| `feat`     | Nova funcionalidade                                                  |
| `fix`      | Correção de bug                                                     |
| `docs`     | Mudanças apenas de documentação                                     |
| `refactor` | Mudança de código que não corrige bug nem adiciona funcionalidade    |
| `test`     | Adição ou ajuste de testes                                          |
| `chore`    | Tarefas de manutenção (build, dependências, configs)                |
| `perf`     | Melhoria de performance                                             |
| `style`    | Formatação, espaços, sem mudança de lógica                          |

## Escopo

Indica o módulo ou camada afetada. Na arquitetura hexagonal do projeto, sugerimos usar o nome da camada ou módulo, por exemplo:

- `domain` — regras de negócio
- `api` — camada de entrada/rotas
- `adapter-db` — adaptadores de banco de dados
- `auth` — autenticação/autorização
- `tenant` — lógica relacionada a multitenancy

## Regras práticas

- Descrição curta no **imperativo**: "adiciona", "corrige", "remove" (não "adicionado", "adicionando")
- Primeira linha com no máximo ~50-72 caracteres
- Corpo explica o **porquê** da mudança, não o **o quê** (o diff já mostra o quê)
- Referenciar issue/ticket relacionado no rodapé, quando existir: `Refs: #123`
- Referenciar ADR relacionado, quando aplicável: `Refs: ADR-0004`

## Breaking changes

Usar `!` após o tipo/escopo, ou o rodapé `BREAKING CHANGE:` explicando o impacto:

```
feat(api)!: remove endpoint antigo de autenticação

BREAKING CHANGE: o endpoint /login foi removido em favor de /auth/token.
Clientes precisam migrar para o novo endpoint.
```

## Exemplos

```
feat(auth): adiciona autenticação via JWT por tenant

fix(adapter-db): corrige migração que falhava em schemas com nomes longos

docs(adr): adiciona ADR sobre multitenancy por schema

refactor(domain): extrai regra de validação de tenant para service próprio

chore(deps): atualiza fastapi para versão 0.115

test(tenant): adiciona testes de isolamento entre schemas
```

## O que evitar

- Commits genéricos sem contexto: `update`, `fix bug`, `ajustes`
- Misturar múltiplos tipos de mudança em um único commit (ex: feature + refactor + fix juntos)
- Mensagens no passado ou gerúndio: "corrigido bug", "adicionando feature"