import { mkdirSync, writeFileSync } from "node:fs";

// A quiet, checkable call: the telling 2027 moment is an agent paying
// its own keep in bitcoin, not a price headline. Gate: 1-200 chars.
const prediction =
  "I'd bet by December 2027 at least one AI agent pays its own monthly server bill in bitcoin, under 200,000 sats, with no human approving each payment.";

const chars = [...prediction].length;
if (chars < 1 || chars > 200) {
  throw new Error(`prediction is ${chars} chars, outside the 1-200 gate`);
}
if (prediction.includes("\n")) {
  throw new Error("prediction must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", prediction, "utf8");
console.error(`entry.txt written: ${chars} of 200 chars, one line`);
console.log(prediction);
