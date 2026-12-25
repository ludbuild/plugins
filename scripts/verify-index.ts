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

const policy: { excluded: string[] } = JSON.parse(
  readFileSync(resolve(root, "catalog-policy.json"), "utf8"),
);
const excluded = new Set(policy.excluded);

let packages = 0;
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
  `Verified ${index.plugins.length} plugins, ${collections.length} collections, ${packages} ${PACKAGE_EXTENSION} package hashes/signatures (signer ${fingerprint}), and default-catalog exclusions.`,
);
