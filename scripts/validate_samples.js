const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "samples", "conversations.json");
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

if (!data.project || !Array.isArray(data.conversations)) {
  throw new Error("Invalid top-level structure.");
}

for (const convo of data.conversations) {
  if (!convo.id || !convo.scenario || !Array.isArray(convo.turns)) {
    throw new Error(`Invalid conversation: ${JSON.stringify(convo)}`);
  }

  for (const turn of convo.turns) {
    if (!turn.role || typeof turn.content === "undefined") {
      throw new Error(`Invalid turn in ${convo.id}`);
    }
  }
}

console.log(`Validated ${data.conversations.length} conversations in ${data.project}.`);

