const path = require('node:path');
const { readFile, rename, writeFile } = require('node:fs/promises');

const metadataPath = path.join(__dirname, '..', '..', 'storage', 'metadata.json');
const temporaryMetadataPath = `${metadataPath}.tmp`;

async function readMetadata() {
  return JSON.parse(await readFile(metadataPath, 'utf8'));
}

async function saveMetadata(metadata) {
  const serializedMetadata = `${JSON.stringify(metadata, null, 2)}\n`;

  await writeFile(temporaryMetadataPath, serializedMetadata, 'utf8');
  await rename(temporaryMetadataPath, metadataPath);
}

module.exports = { readMetadata, saveMetadata };
