import { Module } from '@nestjs/common'

import { CandidateIdentityExtractor } from '@/domain/application/services/candidate-identity-extractor'
import { CandidateProfileExtractor } from '@/domain/application/services/candidate-profile-extractor'
import { BuildCandidateProfile } from '@/domain/application/use-cases/build-candidate-profile'
import { ProcessExtractedDocument } from '@/domain/application/use-cases/process-extracted-document'
import { UpsertCandidateIdentity } from '@/domain/application/use-cases/upsert-candidate-identity'

import { DatabaseModule } from '../database/database.module'
import { RegexCandidateIdentityExtractor } from '../services/regex-candidate-identity-extractor'
import { RegexCandidateProfileExtractor } from '../services/regex-candidate-profile-extractor'
import { DocumentExtractedEventHandler } from './document-extracted-event.handler'

@Module({
  imports: [DatabaseModule],
  controllers: [DocumentExtractedEventHandler],
  providers: [
    ProcessExtractedDocument,
    UpsertCandidateIdentity,
    BuildCandidateProfile,
    {
      provide: CandidateIdentityExtractor,
      useClass: RegexCandidateIdentityExtractor,
    },
    {
      provide: CandidateProfileExtractor,
      useClass: RegexCandidateProfileExtractor,
    },
  ],
})
export class HandlersModule {}
