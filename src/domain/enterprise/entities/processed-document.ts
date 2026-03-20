import { Entity } from '@/core/entities/entity'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import type { Optional } from '@/core/types/optional'

export enum ProcessedDocumentStatus {
  RECEIVED = 'received',
  PROCESSED = 'processed',
  FAILED = 'failed',
}

interface ProcessedDocumentProps {
  documentId: string
  fileName: string
  rawText: string
  status: ProcessedDocumentStatus
  createdAt: Date
  updatedAt?: Date | null
}

export class ProcessedDocument extends Entity<ProcessedDocumentProps> {
  get documentId() {
    return this.props.documentId
  }

  get fileName() {
    return this.props.fileName
  }

  get rawText() {
    return this.props.rawText
  }

  get status() {
    return this.props.status
  }

  set status(status: ProcessedDocumentStatus) {
    this.props.status = status
    this.touch()
  }

  get createdAt() {
    return this.props.createdAt
  }

  get updatedAt() {
    return this.props.updatedAt
  }

  private touch() {
    this.props.updatedAt = new Date()
  }

  static create(
    props: Optional<ProcessedDocumentProps, 'createdAt'>,
    id?: UniqueEntityID
  ): ProcessedDocument {
    return new ProcessedDocument(
      {
        ...props,
        createdAt: props.createdAt ?? new Date(),
      },
      id
    )
  }
}
