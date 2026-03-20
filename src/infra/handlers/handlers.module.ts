import { Module } from '@nestjs/common'

import { BuildCandidateProfile } from '@/domain/application/use-cases/build-candidate-profile'
import { ProcessExtractedDocument } from '@/domain/application/use-cases/process-extracted-document'
import { UpdateProcessedDocumentStatus } from '@/domain/application/use-cases/update-processed-document-status'
import { UpsertCandidateIdentity } from '@/domain/application/use-cases/upsert-candidate-identity'

import { DatabaseModule } from '../database/database.module'
import { MessagingModule } from '../messaging/messaging.module'
import { ServicesModule } from '../services/services.module'
import { DocumentExtractedEventHandler } from './document-extracted-event.handler'

@Module({
  imports: [DatabaseModule, MessagingModule, ServicesModule],
  controllers: [DocumentExtractedEventHandler],
  providers: [
    ProcessExtractedDocument,
    UpsertCandidateIdentity,
    BuildCandidateProfile,
    UpdateProcessedDocumentStatus,
  ],
})
export class HandlersModule {}
