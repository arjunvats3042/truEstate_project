import pkg from "pg";
const {Pool} = pkg;

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://truestate:truestatepass@localhost:5432/truestate_db";

export const pool = new Pool({
  connectionString,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on("error", (err) => {
  console.error("Unexpected PG client error", err);
});
