const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const inputFile = path.join(__dirname, "input_countries.csv");
const canadaFile = path.join(__dirname, "canada.txt");
const usaFile = path.join(__dirname, "usa.txt");

// a) Delete canada.txt and usa.txt if they already exist
for (const file of [canadaFile, usaFile]) {
  if (fs.existsSync(file)) {
    fs.unlinkSync(file);
  }
}


const canadaStream = fs.createWriteStream(canadaFile, { flags: "a" });
const usaStream = fs.createWriteStream(usaFile, { flags: "a" });


const header = "country,year,population\n";
canadaStream.write(header);
usaStream.write(header);

let canadaCount = 0;
let usaCount = 0;


fs.createReadStream(inputFile)
  .pipe(csv())
  .on("data", (row) => {
    const country = (row.country || "").trim().toLowerCase();
    const year = (row.year || "").trim();
    const population = (row.population || "").trim();

    // b) Filter Canada -> canada.txt
    if (country === "canada") {
      canadaStream.write(`${row.country},${year},${population}\n`);
      canadaCount++;
    }

    // c) Filter United States -> usa.txt
    if (
      country === "united states" ||
      country === "usa" ||
      country === "united states of america"
    ) {
      usaStream.write(`${row.country},${year},${population}\n`);
      usaCount++;
    }
  })
  .on("end", () => {
    canadaStream.end();
    usaStream.end();

    console.log("✅ Done!");
    console.log(`Canada rows written: ${canadaCount}`);
    console.log(`USA rows written: ${usaCount}`);
    console.log("Files created: canada.txt and usa.txt");
  })
  .on("error", (err) => {
    console.error("❌ Error:", err.message);
  });
