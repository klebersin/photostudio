// infrastructure/controllers/media.controller.ts
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateMediaUseCase } from '../../application/use-cases/create-media.usecase';

@Controller('media')
export class MediaController {
  constructor(private readonly createMedia: CreateMediaUseCase) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async upload(@UploadedFile() file) {
    return this.createMedia.execute({
      filename: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      buffer: file.buffer,
    });
  }
}
