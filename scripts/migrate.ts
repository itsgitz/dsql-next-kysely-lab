import { migrator } from "@/libs/umzug";

async function main() {
  await migrator.runAsCLI();
}

main();
