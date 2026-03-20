import { Module } from '@nestjs/common'

import { CandidateIdentityExtractor } from '@/domain/application/services/candidate-identity-extractor'
import { ProcessExtractedDocument } from '@/domain/application/use-cases/process-extracted-document'
import { UpsertCandidateIdentity } from '@/domain/application/use-cases/upsert-candidate-identity'

import { DatabaseModule } from '../database/database.module'
import { RegexCandidateIdentityExtractor } from '../services/regex-candidate-identity-extractor'
import { DocumentExtractedEventHandler } from './document-extracted-event.handler'

@Module({
  imports: [DatabaseModule],
  controllers: [DocumentExtractedEventHandler],
  providers: [
    ProcessExtractedDocument,
    UpsertCandidateIdentity,
    {
      provide: CandidateIdentityExtractor,
      useClass: RegexCandidateIdentityExtractor,
    },
  ],
})
export class HandlersModule {}
