import { Pool } from "pg";

/* This file serves to instantiate a pool object that will be used through the application for DB operations.*/

/*NOTE - Create and make use of environment variables for the below*/

const pool = new Pool({
  user: "pokeusertest",
  password: "pokedbpassword",
  host: "localhost",
  port: "5432",
  database: "pokemondblocal",
});

pool.on("connect", () => {
  console.log("DB OPERATION: connected to pokemondblocal. (createPool.js)");
});

pool.on("error", (err) => {
  console.log("DB ERROR: error with connection to database: ", err);
  process.exit(-1);
});

export default pool;
