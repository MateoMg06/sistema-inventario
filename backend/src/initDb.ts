import fs from "fs";
import path from "path";
import { pool } from "./db";

// Ejecuta schema.sql y, con el argumento --seed, también seed.sql
async function main() {
  const dir = path.join(__dirname, "..", "..", "database");
  await pool.query(fs.readFileSync(path.join(dir, "schema.sql"), "utf8"));
  if (process.argv.includes("--seed")) {
    await pool.query(fs.readFileSync(path.join(dir, "seed.sql"), "utf8"));
  }
  console.log("Base de datos lista");
  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
