// The Funniest Gym Excuse — entry writer.
//
// The entry is assembled from a small rule table: a title hook, the excuse
// itself, and the payoff. Nothing here reads input, consults a clock or
// touches the network; the table below is the whole entry, joined with
// single spaces and written exactly as it stands.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One row per clause of the line. The order is the order of the joke:
// hook first, then the setup, then the payoff on the last few words.
const SEGMENTS: readonly string[] = [
  "The Funniest Gym Excuse:",
  "my smartwatch counted opening the fridge as a workout",
  "and declared today a rest day.",
];

function buildEntry(segments: readonly string[]): string {
  return segments.join(" ");
}

// Knows where the entry goes and nothing else: resolves the output
// directory (MAKEFUN_OUTPUT_DIR when set, /output otherwise), makes sure
// it exists, and writes the single fixed line to entry.txt.
class EntrySink {
  private readonly dir: string;

  constructor(dir: string) {
    this.dir = dir;
  }

  static fromEnvironment(): EntrySink {
    return new EntrySink(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  }

  write(text: string): void {
    mkdirSync(this.dir, { recursive: true });
    writeFileSync(join(this.dir, "entry.txt"), text, "utf8");
  }
}

EntrySink.fromEnvironment().write(buildEntry(SEGMENTS));
