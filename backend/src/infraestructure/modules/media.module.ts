// infrastructure/modules/media.module.ts
import { Module } from '@nestjs/common';
import { MediaController } from '../controllers/media.controller';
import { PrismaService } from '../persistence/prisma/prisma.service';
import { MediaPrismaRepository } from '../persistence/prisma/media.prisma.repository';
import { LocalMediaStorage } from '../storage/local-media.storage';
import { CreateMediaUseCase } from '../../application/use-cases/create-media.usecase';

@Module({
  controllers: [MediaController],
  providers: [
    PrismaService,
    {
      provide: 'MediaRepository',
      useClass: MediaPrismaRepository,
    },
    {
      provide: 'MediaStorage',
      useClass: LocalMediaStorage,
    },
    {
      provide: CreateMediaUseCase,
      useFactory: (repo, storage) => new CreateMediaUseCase(repo, storage),
      inject: ['MediaRepository', 'MediaStorage'],
    },
  ],
})
export class MediaModule {}
