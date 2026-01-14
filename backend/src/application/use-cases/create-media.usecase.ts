// application/use-cases/create-media.usecase.ts
import { Media } from '../../domain/entities/media.entity';
import { MediaRepository } from '../../domain/repositories/media.repository';
import { CreateMediaDTO } from '../dto/create-media.dto';
import { MediaStoragePort } from '../ports/media-storage.port';

export class CreateMediaUseCase {
  constructor(
    private readonly mediaRepo: MediaRepository,
    private readonly storage: MediaStoragePort,
  ) {}

  async execute(dto: CreateMediaDTO): Promise<Media> {
    const url = await this.storage.upload(dto.filename, dto.buffer);

    const media = new Media(
      crypto.randomUUID(),
      dto.filename,
      dto.mimeType,
      dto.size,
      this.resolveType(dto.mimeType),
      url,
    );

    await this.mediaRepo.save(media);
    return media;
  }

  private resolveType(mime: string) {
    if (mime.startsWith('image')) return 'image';
    if (mime.startsWith('video')) return 'video';
    return 'video';
  }
}
