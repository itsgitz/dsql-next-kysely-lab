import { Umzug } from "umzug";
import { basename, dirname, join } from "path";
import { readFileSync } from "fs";
import { db, schemaName } from "./database";
import { sql } from "kysely";

export const migrator = new Umzug({
  storage: {
    async executed({ context: client }) {
      // create schema
      await sql`CREATE SCHEMA IF NOT EXISTS ${sql.raw(schemaName)}`.execute(
        client,
      );

      // create migrations table
      await sql`
        CREATE TABLE IF NOT EXISTS ${sql.raw(schemaName)}.migrations (
          name TEXT PRIMARY KEY,
          executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `.execute(client);

      const results = (await client
        .withSchema(schemaName)
        .selectFrom("migrations")
        .select("name")
        .execute()) as { name: string }[];

      return results.map((r) => r.name);
    },
    async logMigration({ name, context: client }) {
      await client
        .withSchema(schemaName)
        .insertInto("migrations")
        .values({ name })
        .execute();
    },
    async unlogMigration({ name, context: client }) {
      await client
        .withSchema(schemaName)
        .deleteFrom("migrations")
        .where("name", "=", name)
        .execute();
    },
  },
  migrations: {
    glob: ["database/migrations/*.sql", { cwd: join(__dirname, "..") }],
    resolve(params) {
      const downPath = join(
        dirname(params.path!),
        "down",
        basename(params.path!),
      );
      return {
        name: params.name,
        path: params.path,
        up: async () => {
          await sql
            .raw(readFileSync(params.path!).toString())
            .execute(params.context);
        },
        down: async () => {
          await sql
            .raw(readFileSync(downPath).toString())
            .execute(params.context);
        },
      };
    },
  },
  context: db,
  logger: console,
});

export type Migration = typeof migrator._types.migration;
