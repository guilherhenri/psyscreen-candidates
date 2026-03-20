import { Controller } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import type { ResumeTextExtractedEvent } from '@psyscreen/contracts'
import { ResumeTopics } from '@psyscreen/contracts'

import { ProcessExtractedDocument } from '@/domain/application/use-cases/process-extracted-document'

@Controller()
export class DocumentExtractedEventHandler {
  constructor(
    private readonly processExtractedDocument: ProcessExtractedDocument
  ) {}

  @MessagePattern(ResumeTopics.RESUME_TEXT_EXTRACTED)
  async handle(@Payload() event: ResumeTextExtractedEvent): Promise<void> {
    const { documentId, rawText, fileName } = event

    await this.processExtractedDocument.execute({
      documentId,
      rawText,
      fileName,
    })
  }
}
