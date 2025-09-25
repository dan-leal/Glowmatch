import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFiles,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import {
  GoogleDriveService,
  GoogleDriveUploadResponse,
} from './google-drive.service';
import { ApiConsumes, ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';

@ApiTags('Google Drive')
@Controller()
export class GoogleDriveController {
  constructor(private readonly googleDriveService: GoogleDriveService) {}

  @Post('upload')
  @ApiOperation({
    summary:
      'Rota para testar o input de envio de arquivos (essa rota não é para ser usada no front)',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Upload files',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
      required: ['file'],
    },
  })
  @UseInterceptors(FilesInterceptor('file'))
  async uploadFiles(@UploadedFiles() files: Express.Multer.File[]) {
    if (!files || files.length === 0) {
      throw new HttpException('No files provided', HttpStatus.BAD_REQUEST);
    }
    const uploadedFiles: GoogleDriveUploadResponse[] = [];
    for (const file of files) {
      const result = await this.googleDriveService.uploadFile(file);
      uploadedFiles.push(result);
    }
    return { data: uploadedFiles };
  }
}
