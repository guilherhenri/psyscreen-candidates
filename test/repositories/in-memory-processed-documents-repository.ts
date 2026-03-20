import { ProcessedDocumentsRepository } from '@/domain/application/repositories/processed-documents-repository'
import { ProcessedDocument } from '@/domain/enterprise/entities/processed-document'

export class InMemoryProcessedDocumentsRepository implements ProcessedDocumentsRepository {
  public items: ProcessedDocument[] = []

  async findByDocumentId(
    documentId: string
  ): Promise<ProcessedDocument | null> {
    const item = this.items.find(
      (document) => document.documentId === documentId
    )

    return item ?? null
  }

  async create(document: ProcessedDocument): Promise<void> {
    this.items.push(document)
  }
}
