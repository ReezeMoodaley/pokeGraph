import pool from "../db/createPool.js";

function buildBulkInsertQuery(pokemonToCommit, tableName) {
  /* Filtering out any rows that do not have a national number */

  /* const validPokemonData = pokemonToCommit.filter((p) => {
    (p && p.national_number) || p["national_number"] || p[Object.keys(p)[0]];
  }); */

  if (pokemonToCommit.length === 0) {
    return { queryText: "", values: [] };
  }

  /* Get all column names */
  const columns = Object.keys(pokemonToCommit[0]).map((col) => {
    let cleanCol = col.trim().replace(/[^\x20-\x7E]/g, "");

    if (cleanCol === "captture_rate") return "capture_rate";

    return cleanCol;
  });

  const columnNames = columns.join(",");

  /* Flattening the values and positional placeholders to get them ready to insert into the DB */
  const flatValues = [];
  const valuePlaceHolders = [];
  let placeholderCounter = 1;

  pokemonToCommit.forEach((pokemonProperty) => {
    const rowPlaceHolders = [];

    columns.forEach((columnName) => {
      let value = pokemonProperty[columnName];

      if (value === "") {
        value = null;
      } else if (columnName.startsWith("is_") && value) {
        value = parseInt(value, 10);
      }

      flatValues.push(value);
      rowPlaceHolders.push(`$${placeholderCounter}`);
      placeholderCounter++;
    });

    /* This is a value placeholder for the query */
    valuePlaceHolders.push(`(${rowPlaceHolders.join(", ")})`);
  });

  const queryText = `
    INSERT INTO ${tableName} (${columnNames})
    VALUES ${valuePlaceHolders.join(", ")}
    ON CONFLICT (national_number) DO NOTHING;
  `;

  return { queryText, values: flatValues };
}

async function seedDB(pokemonToCommit) {
  const client = await pool.connect();
  let totalInserted = 0;
  const tablename = "pokemon";

  try {
    await client.query("BEGIN");
    console.log(`BULK INSERT TRANSACTION STARTING: (seedDB)`);

    /* console.log("POKEMON TO COMMIT: ", pokemonToCommit[0]);
    console.log("TABLE NAME:", tablename); */

    /* BUILDS THE QUERY */
    const { queryText, values } = buildBulkInsertQuery(
      pokemonToCommit,
      tablename
    );

    /* console.log("THIS IS THE QUERY TEXT: ", queryText);
     */
    if (queryText === "") {
      console.log("DB OPERATION: No data to commit.");
      return 0;
    }

    const result = await client.query(queryText, values);
    totalInserted += result.rowCount;
    console.log(`... Inserted ${result.rowCount} rows`);

    await client.query("COMMIT");
    console.log("SEEDING SUCCESFUL: TOTAL COMMITED ROWS: ", totalInserted);
  } catch (e) {
    if (client) {
      await client.query("ROLLBACK");
    }
    console.log("ERROR WITH DB SEEDING: ", e);
    throw new Error(`Error Seeding Pokemon to PokemonDB: ${e.message}`);
  } finally {
    if (client) {
      client.release();
    }
  }
}

export default seedDB;
