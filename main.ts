import fs from "fs";
const [name] = fs.readdirSync("/input");
const text = fs.readFileSync("/input/" + name, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped);
