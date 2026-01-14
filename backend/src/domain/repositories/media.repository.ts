// domain/repositories/media.repository.ts
import { Media } from '../entities/media.entity';

export interface MediaRepository {
  save(media: Media): Promise<void>;
  findById(id: string): Promise<Media | null>;
}
