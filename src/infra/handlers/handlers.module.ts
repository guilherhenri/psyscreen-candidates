import { Module } from '@nestjs/common'

import { ProcessExtractedDocument } from '@/domain/application/use-cases/process-extracted-document'

import { DatabaseModule } from '../database/database.module'
import { DocumentExtractedEventHandler } from './document-extracted-event.handler'

@Module({
  imports: [DatabaseModule],
  controllers: [DocumentExtractedEventHandler],
  providers: [ProcessExtractedDocument],
})
export class HandlersModule {}
