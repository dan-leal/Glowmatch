import { Module } from '@nestjs/common';
import { ProdutoService } from './produto.service';
import { ProdutoController } from './produto.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { GoogleDriveModule } from 'src/google-drive/google-drive.module';
import { GoogleDriveService } from 'src/google-drive/google-drive.service';

@Module({
  imports: [PrismaModule, GoogleDriveModule],
  controllers: [ProdutoController],
  providers: [ProdutoService, GoogleDriveService],
})
export class ProdutoModule {}
