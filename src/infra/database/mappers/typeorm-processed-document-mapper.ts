import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { ProcessedDocument } from '@/domain/enterprise/entities/processed-document'

import type { ProcessedDocument as TypeOrmProcessedDocument } from '../entities/processed-document.entity'

export class TypeOrmProcessedDocumentMapper {
  static toDomain(raw: TypeOrmProcessedDocument): ProcessedDocument {
    return ProcessedDocument.create(
      {
        documentId: raw.documentId,
        fileName: raw.fileName,
        rawText: raw.rawText,
        status: raw.status,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      new UniqueEntityID(raw.id)
    )
  }

  static toTypeOrm(document: ProcessedDocument): TypeOrmProcessedDocument {
    return {
      id: document.id.toString(),
      documentId: document.documentId,
      fileName: document.fileName,
      rawText: document.rawText,
      status: document.status,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt ?? null,
    }
  }
}
