import { Controller } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import type { ResumeTextExtractedEvent } from '@psyscreen/contracts'
import { ResumeTopics } from '@psyscreen/contracts'

import { BuildCandidateProfile } from '@/domain/application/use-cases/build-candidate-profile'
import { ProcessExtractedDocument } from '@/domain/application/use-cases/process-extracted-document'
import { UpdateProcessedDocumentStatus } from '@/domain/application/use-cases/update-processed-document-status'
import { UpsertCandidateIdentity } from '@/domain/application/use-cases/upsert-candidate-identity'
import { ProcessedDocumentStatus } from '@/domain/enterprise/entities/processed-document'

@Controller()
export class DocumentExtractedEventHandler {
  constructor(
    private readonly processExtractedDocument: ProcessExtractedDocument,
    private readonly upsertCandidateIdentity: UpsertCandidateIdentity,
    private readonly buildCandidateProfile: BuildCandidateProfile,
    private readonly updateProcessedDocumentStatus: UpdateProcessedDocumentStatus
  ) {}

  @MessagePattern(ResumeTopics.RESUME_TEXT_EXTRACTED)
  async handle(@Payload() event: ResumeTextExtractedEvent): Promise<void> {
    const { documentId, rawText, fileName } = event

    await this.processExtractedDocument.execute({
      documentId,
      rawText,
      fileName,
    })

    try {
      const upsertResult = await this.upsertCandidateIdentity.execute({
        rawText,
        fileName,
      })

      if (upsertResult.isLeft()) {
        await this.updateProcessedDocumentStatus.execute({
          documentId,
          status: ProcessedDocumentStatus.FAILED,
        })

        return
      }

      await this.buildCandidateProfile.execute({
        candidateId: upsertResult.value.candidate.id.toString(),
        rawText,
        fileName,
      })

      await this.updateProcessedDocumentStatus.execute({
        documentId,
        status: ProcessedDocumentStatus.PROCESSED,
      })
    } catch {
      await this.updateProcessedDocumentStatus.execute({
        documentId,
        status: ProcessedDocumentStatus.FAILED,
      })
    }
  }
}
