// application/dto/create-media.dto.ts
export interface CreateMediaDTO {
  filename: string;
  mimeType: string;
  size: number;
  buffer: Buffer;
}
