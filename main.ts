import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const file = readdirSync("/input")[0];
const text = readFileSync("/input/" + file, "utf8");
const answer = text
  .split("\n")
  .map((line) => line.replace(/(.)(.)/gsu, "$2$1"))
  .join("\n");

writeFileSync("/output/" + file.replace(/\.in$/, ".out"), answer);
