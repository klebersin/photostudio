import { MediaStoragePort } from '../../application/ports/media-storage.port';
import * as fs from 'fs/promises';
import * as path from 'path';

export class LocalMediaStorage implements MediaStoragePort {
  async upload(filename: string, buffer: Buffer): Promise<string> {
    const filePath = path.join(process.cwd(), 'uploads', filename);
    await fs.writeFile(filePath, buffer);
    return `/uploads/${filename}`;
  }
}
