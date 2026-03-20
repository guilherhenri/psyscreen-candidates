import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

import { ProcessedDocumentStatus } from '@/domain/enterprise/entities/processed-document'

@Entity('processed_documents')
@Index(['documentId'], { unique: true })
export class ProcessedDocument {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ name: 'document_id', type: 'varchar' })
  documentId: string

  @Column({ name: 'file_name', type: 'varchar' })
  fileName: string

  @Column({ name: 'raw_text', type: 'text' })
  rawText: string

  @Column({ type: 'varchar' })
  status: ProcessedDocumentStatus

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt: Date | null
}
