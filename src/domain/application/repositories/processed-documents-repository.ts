import type { ProcessedDocument } from '@/domain/enterprise/entities/processed-document'

export abstract class ProcessedDocumentsRepository {
  abstract findByDocumentId(
    documentId: string
  ): Promise<ProcessedDocument | null>
  abstract create(document: ProcessedDocument): Promise<void>
  abstract save(document: ProcessedDocument): Promise<void>
}
