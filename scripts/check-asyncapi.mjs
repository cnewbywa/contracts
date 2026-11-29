// Fails on any AsyncAPI document with errors.
import { readdir, readFile } from "node:fs/promises";
import { Parser } from "@asyncapi/parser";

const parser = new Parser();
let failed = false;
for (const name of (await readdir("asyncapi")).filter((file) => file.endsWith(".yaml"))) {
  const { diagnostics } = await parser.parse(await readFile(`asyncapi/${name}`, "utf8"));
  const errors = diagnostics.filter((diagnostic) => diagnostic.severity === 0);
  for (const error of errors) {
    console.error(`asyncapi/${name}: ${error.path.join(".")}: ${error.message}`);
  }
  console.log(`asyncapi/${name}: ${errors.length === 0 ? "valid" : "invalid"}`);
  failed ||= errors.length > 0;
}
process.exitCode = failed ? 1 : 0;
