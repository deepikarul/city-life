import { readFile } from "node:fs/promises";
import mongoDB from "./mongoDB.js";

/**
 * npm run seed
 * Loads data/events.json into the Events collection, but only when that
 * collection is empty, so it never touches events that are already there.
 */
const file = new URL("../data/events.json", import.meta.url);
const events = JSON.parse(await readFile(file, "utf8"));

try {
  const inserted = await mongoDB.seedEvents(events);
  console.log(
    inserted > 0
      ? `Seeded ${inserted} events.`
      : "The Events collection already has data, so nothing was added.",
  );
} finally {
  await mongoDB.close();
}
