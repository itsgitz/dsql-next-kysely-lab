import { JSONStorage, Umzug } from "umzug";
import { basename, dirname, join } from "path";
import { readFileSync } from "fs";
import { db } from "./database";
import { sql } from "kysely";

export const migrator = new Umzug({
  storage: new JSONStorage({
    path: join(process.cwd(), "database", "migrations.json"),
  }),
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
  // create: {
  //   folder: "database/migrations",
  // },
});

export type Migration = typeof migrator._types.migration;
