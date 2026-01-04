import { join } from 'node:path';
import { attachmentDir } from '../index.js';
import { writeFile } from 'node:fs/promises';

export const downloadFile = async (url, outname) => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Request failed with ${res.status}`);
  }
  try {
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    await writeFile(join(attachmentDir, outname), buffer);
  } catch (e) {
    throw new Error(e);
  }
};
