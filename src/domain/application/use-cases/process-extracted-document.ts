import { Injectable } from '@nestjs/common'

import { type Either, right } from '@/core/either'

import {
  ProcessedDocument,
  ProcessedDocumentStatus,
} from '../../enterprise/entities/processed-document'
import { ProcessedDocumentsRepository } from '../repositories/processed-documents-repository'

interface ProcessExtractedDocumentRequest {
  documentId: string
  rawText: string
  fileName: string
}

type ProcessExtractedDocumentResponse = Either<null, null>

@Injectable()
export class ProcessExtractedDocument {
  constructor(
    private processedDocumentsRepository: ProcessedDocumentsRepository
  ) {}

  async execute({
    documentId,
    rawText,
    fileName,
  }: ProcessExtractedDocumentRequest): Promise<ProcessExtractedDocumentResponse> {
    const documentAlreadyExists =
      await this.processedDocumentsRepository.findByDocumentId(documentId)

    if (documentAlreadyExists) {
      return right(null)
    }

    const processedDocument = ProcessedDocument.create({
      documentId,
      fileName,
      rawText,
      status: ProcessedDocumentStatus.RECEIVED,
    })

    await this.processedDocumentsRepository.create(processedDocument)

    return right(null)
  }
}
