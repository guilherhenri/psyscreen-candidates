import { Injectable } from '@nestjs/common'

import { type Either, right } from '@/core/either'
import { ProcessedDocumentStatus } from '@/domain/enterprise/entities/processed-document'

import { ProcessedDocumentsRepository } from '../repositories/processed-documents-repository'

interface UpdateProcessedDocumentStatusRequest {
  documentId: string
  status: ProcessedDocumentStatus
}

type UpdateProcessedDocumentStatusResponse = Either<null, null>

@Injectable()
export class UpdateProcessedDocumentStatus {
  constructor(
    private processedDocumentsRepository: ProcessedDocumentsRepository
  ) {}

  async execute({
    documentId,
    status,
  }: UpdateProcessedDocumentStatusRequest): Promise<UpdateProcessedDocumentStatusResponse> {
    const document =
      await this.processedDocumentsRepository.findByDocumentId(documentId)

    if (!document) {
      return right(null)
    }

    document.status = status

    await this.processedDocumentsRepository.save(document)

    return right(null)
  }
}
