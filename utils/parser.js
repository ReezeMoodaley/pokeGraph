/* 
 - Create a readable stream to a desired csv file.
 - instantiate csv
 - pipe the stream to csv
*/

import csv from "csv-parser";
import fs from "fs";
const structuredData = [];

export default async function parsePokeCSV(filepath) {
  return new Promise((resolve, reject) => {
    const structuredData = [];

    const stream = fs
      .createReadStream(filepath, { encoding: "utf16le" })
      .pipe(csv({ separator: "\t" }));

    stream.on("data", (data) => {
      structuredData.push(data);
    });

    stream.on("end", () => {
      console.log(
        `Data Written from CSV to Array: ${structuredData.length} records inserted`
      );
      resolve(structuredData);
    });

    stream.on("error", (error) => {
      console.log("PARSING ERROR: trying to stream data from CSV");
      reject(new Error(`PARSING ERROR: ${error}`));
    });
  });
}
