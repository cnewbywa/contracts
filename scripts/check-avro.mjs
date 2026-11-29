// Fails on any Avro schema that does not parse.
import { readdir, readFile } from "node:fs/promises";
import avro from "avsc";

for (const name of (await readdir("avro")).filter((file) => file.endsWith(".avsc"))) {
  avro.Type.forSchema(JSON.parse(await readFile(`avro/${name}`, "utf8")));
  console.log(`avro/${name}: valid`);
}
