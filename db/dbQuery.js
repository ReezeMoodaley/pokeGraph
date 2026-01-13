import pool from "../db/createPool.js";

/* This file serves to instantiate a pool object that will be used through the application for DB operations.*/

/*NOTE - Create and make use of environment variables for the below*/

const dbQuery = async (text, params) => {
  try {
    const queryResult = await pool.query(text, params);

    return queryResult;
  } catch (e) {
    console.log("error making db query: ", e);
    throw new Error("error with db action: ", e.message);
  }
};

export default dbQuery;
