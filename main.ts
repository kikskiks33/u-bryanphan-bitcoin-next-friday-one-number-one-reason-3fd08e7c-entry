// Fresh read on the morning of Dec 16, replacing my stale $50,412
// call from the 13th. Bitcoin has since flushed to $43,670 with
// daily RSI down at 26 and funding negative, so a bounce is the
// easy part. The hard part is $45,551, the last lower high: that
// is where longs trapped above $46,000 get their exit and sell.
// So Friday's print is the covering rally dying at that shelf.
import { mkdirSync, writeFileSync } from "node:fs";

const fridayCall =
  "Bitcoin $45,551 on Friday Dec 18: short covering lifts price to the last lower high, where trapped longs from $46,000-plus sell the exit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fridayCall + "\n");
