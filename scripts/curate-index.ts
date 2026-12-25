// Run after `plugin-publish` index rebuilds, before committing a catalog release.
// Applies catalog-policy.json exclusions and re-signs lud-plugin-index.json while
// preserving historical packages on disk.
import { createHash, createPrivateKey, createPublicKey, sign, verify } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";

const EXPECTED_FINGERPRINT = "18a1aecf37b595eb";
const INDEX_SCHEMA = "lud-plugin-index/2";
const SIGNATURE_SCHEMA = "lud-plugin-signature/1";
const PACKAGE_EXTENSION = ".ludplugin";

const { values } = parseArgs({ options: { key: { type: "string" } } });
if (!values.key) {
  throw new Error("Usage: bun scripts/curate-index.ts --key <signing-key.pem>");
}

const root = resolve(import.meta.dir, "..");
const indexPath = resolve(root, "lud-plugin-index.json");
const bytes = readFileSync(indexPath);
const previous = JSON.parse(readFileSync(`${indexPath}.sig`, "utf8"));

const key = createPrivateKey(readFileSync(values.key));
const publicKey = createPublicKey(key);
const der = publicKey.export({ type: "spki", format: "der" });
const publicRaw = der.subarray(-32);
const publicHex = publicRaw.toString("hex");
const fingerprint = createHash("sha256").update(publicRaw).digest("hex").slice(0, 16);

if (fingerprint !== EXPECTED_FINGERPRINT) {
  throw new Error(
    `Signing key fingerprint ${fingerprint} does not match expected publisher fingerprint ${EXPECTED_FINGERPRINT}.`,
  );
}

if (
  previous.schema !== SIGNATURE_SCHEMA ||
  previous.public_key !== publicHex ||
  !verify(null, bytes, publicKey, Buffer.from(previous.value, "hex"))
) {
  throw new Error("Existing index signature or signer does not match; index left unchanged.");
}

const policy: { excluded: string[] } = JSON.parse(
  readFileSync(resolve(root, "catalog-policy.json"), "utf8"),
);
const index = JSON.parse(bytes.toString("utf8"));
if (index.schema !== INDEX_SCHEMA) {
  throw new Error(`Unexpected index schema: ${String(index.schema)} (expected ${INDEX_SCHEMA}).`);
}

for (const entry of index.plugins) {
  for (const version of entry.versions ?? []) {
    if (typeof version.url !== "string" || !version.url.endsWith(PACKAGE_EXTENSION)) {
      throw new Error(`Non-${PACKAGE_EXTENSION} package URL in index: ${String(version.url)}`);
    }
  }
}

const excluded = new Set(policy.excluded);
const removed = index.plugins.filter((entry: { name: string }) => excluded.has(entry.name));
index.plugins = index.plugins.filter((entry: { name: string }) => !excluded.has(entry.name));
if (Array.isArray(index.collections)) {
  index.collections = index.collections
    .map((collection: { plugins?: string[] }) => ({
      ...collection,
      plugins: (collection.plugins ?? []).filter((name: string) => !excluded.has(name)),
    }))
    .filter((collection: { plugins: string[] }) => collection.plugins.length > 0);
}

const output = Buffer.from(JSON.stringify(index));
const signature = {
  schema: SIGNATURE_SCHEMA,
  public_key: publicHex,
  value: sign(null, output, key).toString("hex"),
};
if (!verify(null, output, publicKey, Buffer.from(signature.value, "hex"))) {
  throw new Error("Signature verification failed");
}

writeFileSync(indexPath, output);
writeFileSync(`${indexPath}.sig`, JSON.stringify(signature));
console.log(
  `Catalog: ${index.plugins.length} plugins (signer ${fingerprint}); excluded: ${removed.map((entry: { name: string }) => entry.name).join(", ") || "already curated"}. Historical packages preserved.`,
);
