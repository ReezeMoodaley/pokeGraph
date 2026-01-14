import dbQuery from "./dbQuery.js";

const createPokemonTable = `CREATE TABLE IF NOT EXISTS pokemon (
national_number INT PRIMARY KEY,
gen TEXT,
english_name TEXT,
japanese_name TEXT,
primary_type TEXT,
secondary_type TEXT,
classification TEXT,
percent_male REAL,
percent_female REAL,
height_m REAL,
weight_kg REAL,
capture_rate INT,
base_egg_steps INT,
hp INT,
attack INT,
defense INT,
sp_attack INT,
sp_defense INT,
speed INT,
abilities_0 TEXT,
abilities_1 TEXT,
abilities_2 TEXT,
abilities_hidden TEXT,
against_normal REAL,
against_fire REAL,
against_water REAL,
against_electric REAL,
against_grass REAL,
against_ice REAL,
against_fighting REAL,
against_poison REAL,
against_ground REAL,
against_flying REAL,
against_psychic REAL,
against_bug REAL,
against_rock REAL,
against_ghost REAL,
against_dragon REAL,
against_dark REAL,
against_steel REAL,
against_fairy REAL,
is_sublegendary INT, 
is_legendary INT,
is_mythical INT,
evochain_0 TEXT,
evochain_1 TEXT,
evochain_2 TEXT,
evochain_3 TEXT,
evochain_4 TEXT,
evochain_5 TEXT,
evochain_6 TEXT,
gigantamax TEXT,
mega_evolution TEXT,
mega_evolution_alt TEXT,
description TEXT);`;

export default async function runTableCreation() {
  try {
    // dropping the table before creating it again
    console.log(
      "DB OPERATION: Cleaning up old table schema. (tableCreation.js)"
    );
    await dbQuery("DROP TABLE IF EXISTS pokemon;");

    const result = await dbQuery(createPokemonTable);

    if (result.command === "CREATE") {
      console.log(
        "DB OPERATION: pokemon table created succesfully. (tableCreation.js)"
      );
    } else {
      console.log(
        "DB OPERATION: pokemon table already exists. (tableCreation.js)"
      );
    }
  } catch (e) {
    console.log("DB SEEDING ERROR: ", e);
  }
}
