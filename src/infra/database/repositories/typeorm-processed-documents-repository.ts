import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { ProcessedDocumentsRepository } from '@/domain/application/repositories/processed-documents-repository'
import type { ProcessedDocument } from '@/domain/enterprise/entities/processed-document'

import { ProcessedDocument as TypeOrmProcessedDocument } from '../entities/processed-document.entity'
import { TypeOrmProcessedDocumentMapper } from '../mappers/typeorm-processed-document-mapper'

@Injectable()
export class TypeOrmProcessedDocumentsRepository implements ProcessedDocumentsRepository {
  constructor(
    @InjectRepository(TypeOrmProcessedDocument)
    private readonly processedDocumentRepository: Repository<TypeOrmProcessedDocument>
  ) {}

  async findByDocumentId(
    documentId: string
  ): Promise<ProcessedDocument | null> {
    const processedDocument = await this.processedDocumentRepository.findOne({
      where: { documentId },
    })

    if (!processedDocument) {
      return null
    }

    return TypeOrmProcessedDocumentMapper.toDomain(processedDocument)
  }

  async create(document: ProcessedDocument): Promise<void> {
    await this.processedDocumentRepository.save(
      TypeOrmProcessedDocumentMapper.toTypeOrm(document)
    )
  }

  async save(document: ProcessedDocument): Promise<void> {
    await this.processedDocumentRepository.save(
      TypeOrmProcessedDocumentMapper.toTypeOrm(document)
    )
  }
}
