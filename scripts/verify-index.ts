// Read-only verification of the signed LudBuild plugin catalog and all indexed packages.
import { createHash, createPublicKey, verify } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const EXPECTED_FINGERPRINT = "18a1aecf37b595eb";
const INDEX_SCHEMA = "lud-plugin-index/2";
const SIGNATURE_SCHEMA = "lud-plugin-signature/1";
const PACKAGE_EXTENSION = ".ludplugin";

const root = resolve(import.meta.dir, "..");
const bytes = readFileSync(resolve(root, "lud-plugin-index.json"));
const signature = JSON.parse(readFileSync(resolve(root, "lud-plugin-index.json.sig"), "utf8"));

const publicRaw = Buffer.from(signature.public_key, "hex");
const fingerprint = createHash("sha256").update(publicRaw).digest("hex").slice(0, 16);
if (fingerprint !== EXPECTED_FINGERPRINT) {
  throw new Error(
    `Index signer fingerprint ${fingerprint} does not match expected ${EXPECTED_FINGERPRINT}`,
  );
}

const key = createPublicKey({
  key: Buffer.from(`302a300506032b6570032100${signature.public_key}`, "hex"),
  format: "der",
  type: "spki",
});

if (
  signature.schema !== SIGNATURE_SCHEMA ||
  !verify(null, bytes, key, Buffer.from(signature.value, "hex"))
) {
  throw new Error("Invalid index signature");
}

const index = JSON.parse(bytes.toString("utf8"));
if (index.schema !== INDEX_SCHEMA) {
  throw new Error(`Invalid index schema: ${String(index.schema)} (expected ${INDEX_SCHEMA})`);
}

const signed = JSON.parse(readFileSync(resolve(root, "lud-plugin-templates.json"), "utf8"));
if (
  signed.signature.schema !== SIGNATURE_SCHEMA ||
  signed.signature.public_key !== signature.public_key ||
  !verify(null, Buffer.from(signed.manifest), key, Buffer.from(signed.signature.value, "hex"))
) {
  throw new Error("Invalid template index signature");
}
const templates = JSON.parse(signed.manifest);
if (templates.name !== index.name || templates.schema !== "lud-plugin-templates/2") {
  throw new Error("Expected a signed template index with gameplay groups for this source");
}

const policy: { excluded: string[] } = JSON.parse(
  readFileSync(resolve(root, "catalog-policy.json"), "utf8"),
);
const excluded = new Set(policy.excluded);

let packages = 0;
let games = 0;
const indexedNames = new Set<string>();
for (const entry of index.plugins) {
  if (excluded.has(entry.name)) {
    throw new Error(`Excluded plugin is listed: ${entry.name}`);
  }
  indexedNames.add(entry.name);
  for (const version of entry.versions) {
    const path = resolve(root, version.url);
    if (
      !path.startsWith(`${root}/`) ||
      !version.url.startsWith("packages/") ||
      !version.url.endsWith(PACKAGE_EXTENSION)
    ) {
      throw new Error(`Invalid package path in catalog: ${version.url}`);
    }
    if (version.signer !== EXPECTED_FINGERPRINT) {
      throw new Error(
        `Package ${version.url} signer ${String(version.signer)} does not match ${EXPECTED_FINGERPRINT}`,
      );
    }
    const data = readFileSync(path);
    const hash = createHash("sha256").update(data).digest();
    const sig = JSON.parse(readFileSync(`${path}.sig`, "utf8"));
    if (
      data.length !== version.size ||
      hash.toString("hex") !== version.sha256 ||
      sig.public_key !== signature.public_key ||
      sig.schema !== SIGNATURE_SCHEMA ||
      !verify(null, hash, key, Buffer.from(sig.value, "hex"))
    ) {
      throw new Error(`Invalid package: ${version.url}`);
    }
    if (version.protocols?.includes("lud.template/1")) {
      const engines = templates.packages[version.sha256];
      const ops = new Set(version.ops.map(({ op }: { op: string }) => op));
      if (!engines || !Object.keys(engines).length || Object.keys(engines).some(op => !ops.has(op))) {
        throw new Error(`Missing or mismatched template operations for ${version.url}`);
      }
      // The publisher orders versions from oldest to newest. Historical releases may lack groups.
      if (version === entry.versions.at(-1)) {
        const remaining = new Set(Object.keys(engines));
        for (const group of templates.groups[version.sha256] ?? []) {
          const choices = new Set<string>();
          for (const op of group.ops) {
            if (!remaining.delete(op)) throw new Error(`Invalid group member ${op} in ${version.url}`);
            choices.add(engines[op].split("@")[0]);
          }
          if (!choices.size || choices.size !== group.ops.length) {
            throw new Error(`Missing or ambiguous engine choice in ${version.url}`);
          }
          games++;
        }
      }
    }
    packages++;
  }
}

const collections = Array.isArray(index.collections) ? index.collections : [];
const collectionIds = new Set<string>();
for (const collection of collections) {
  if (!collection.id || collectionIds.has(collection.id)) {
    throw new Error(`Invalid or duplicate collection id: ${String(collection.id)}`);
  }
  collectionIds.add(collection.id);
  if (!Array.isArray(collection.plugins) || collection.plugins.length === 0) {
    throw new Error(`Collection ${collection.id} has no plugins`);
  }
  for (const name of collection.plugins) {
    if (excluded.has(name) || !indexedNames.has(name)) {
      throw new Error(`Collection ${collection.id} references unknown or excluded plugin: ${name}`);
    }
  }
  if (collection.icon) {
    const iconPath = resolve(root, "icons", `${collection.icon.sha256}.png`);
    const iconBytes = readFileSync(iconPath);
    const iconHash = createHash("sha256").update(iconBytes).digest("hex");
    if (iconBytes.length !== collection.icon.size || iconHash !== collection.icon.sha256) {
      throw new Error(`Invalid collection icon for ${collection.id}: ${collection.icon.sha256}`);
    }
  }
}

console.log(
  `Verified ${index.plugins.length} plugins, ${collections.length} collections, ${games} game groups, ${packages} ${PACKAGE_EXTENSION} package hashes/signatures (signer ${fingerprint}), and default-catalog exclusions.`,
);
