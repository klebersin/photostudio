// domain/entities/media.entity.ts
import { MediaType } from '../value-objects/media-type.vo';

export class Media {
  constructor(
    public readonly id: string,
    public readonly filename: string,
    public readonly mimeType: string,
    public readonly size: number,
    public readonly type: MediaType,
    public readonly url: string,
  ) {}
}
