// application/ports/media-storage.port.ts
export interface MediaStoragePort {
  upload(filename: string, buffer: Buffer): Promise<string>; // retorna URL
}
