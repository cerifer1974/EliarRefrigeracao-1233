# App template

Runable copies this Bun and Turborepo project into each new sandbox.

The root package commands are the external contract:

- `bun run dev` starts the web app.
- `bun run dev:desktop` and `bun run dev:mobile` start platform clients.
- `bun run build` builds every package.
- `bun run start` starts or restarts the production server.
- `bun run stop` stops the production server.
- `bun run lint` and `bun run typecheck` validate the project.
- The `db:generate`, `db:migrate`, and `db:push` commands manage the database.

Deployment tools depend on these command names. Their implementations may change, but the names must remain stable.

The web package owns the API, database, and shared web interface. The mobile package is an Expo client. The desktop package is an Electron shell around the web app. Services use the fixed ports defined in `__ports.cjs`, and the web health endpoint is `/api/health`.

Secrets belong in the root `.env` file. Browser values must use the `VITE_` prefix. Commands prefixed with `internal:` are for template maintenance.

## Demonstração Eliar Refrigeração

- Prévia comercial não oficial da Cliqx Agência. Não publicar antes da autorização da empresa. A página traz `noindex, nofollow`; isso não é controle de acesso.
- Os CTAs principais usam ligação telefônica. O acesso opcional a `wa.me` não confirma a existência de uma conta WhatsApp para o número.
- Os quatro slots em `packages/web/src/web/content.ts` permanecem vazios até a validação do portfólio. A nota, a contagem e os depoimentos vieram do briefing, sem sincronização com o Google.
- As capturas fornecidas serviram só como referência para o foco em refrigeração de transporte. O site usa imagens provisórias e identificadas como ilustrativas, a substituir por fotos oficiais quando autorizadas. O Instagram incorreto foi removido, inclusive dos metadados.
