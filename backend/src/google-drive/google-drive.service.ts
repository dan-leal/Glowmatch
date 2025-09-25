import { Injectable, Logger } from '@nestjs/common';
import { google, drive_v3, Auth } from 'googleapis';
import * as stream from 'stream';

export interface GoogleDriveUploadResponse {
  id: string;
  name: string;
}

@Injectable()
export class GoogleDriveService {
  private auth: Auth.GoogleAuth;
  private drive: drive_v3.Drive;
  private readonly logger = new Logger(GoogleDriveService.name);

  constructor() {
    const scopes = process.env.GOOGLE_DRIVE_SCOPES?.split(',') || [
      'https://www.googleapis.com/auth/drive',
    ];
    this.auth = new Auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL!,
        private_key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, '\n'),
      },
      scopes,
    });

    this.drive = google.drive({
      version: 'v3',
      auth: this.auth,
    });
  }

  async uploadFile(
    file: Express.Multer.File,
  ): Promise<GoogleDriveUploadResponse> {
    const bufferStream = new stream.PassThrough();
    bufferStream.end(file.buffer);

    const folderId = '1SSaJrqTvJtAYBh6Bdd3x2BedN9oTmrrZ';
    const response = await this.drive.files.create({
      media: {
        mimeType: file.mimetype,
        body: bufferStream,
      },
      requestBody: {
        name: file.originalname,
        parents: [folderId],
      },
      fields: 'id,name',
    });

    const fileData = response.data;

    this.logger.log(`Uploaded file ${fileData.name} ${fileData.id}`);
    return { id: fileData.id!, name: fileData.name! };
  }
}
