import { InMemoryProcessedDocumentsRepository } from '@test/repositories/in-memory-processed-documents-repository'

import { ProcessedDocumentStatus } from '@/domain/enterprise/entities/processed-document'

import { ProcessExtractedDocument } from './process-extracted-document'
import { UpdateProcessedDocumentStatus } from './update-processed-document-status'

let inMemoryProcessedDocumentsRepository: InMemoryProcessedDocumentsRepository
let createProcessedDocument: ProcessExtractedDocument
let sut: UpdateProcessedDocumentStatus

describe('Update Processed Document Status Use-case', () => {
  beforeEach(() => {
    inMemoryProcessedDocumentsRepository =
      new InMemoryProcessedDocumentsRepository()
    createProcessedDocument = new ProcessExtractedDocument(
      inMemoryProcessedDocumentsRepository
    )
    sut = new UpdateProcessedDocumentStatus(
      inMemoryProcessedDocumentsRepository
    )
  })

  it('should update the processed document status when it exists', async () => {
    await createProcessedDocument.execute({
      documentId: 'doc-1',
      rawText: 'sample text',
      fileName: 'resume.pdf',
    })

    const response = await sut.execute({
      documentId: 'doc-1',
      status: ProcessedDocumentStatus.PROCESSED,
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryProcessedDocumentsRepository.items[0]).toMatchObject({
      props: {
        status: ProcessedDocumentStatus.PROCESSED,
      },
    })
  })

  it('should ignore update when the processed document does not exist', async () => {
    const response = await sut.execute({
      documentId: 'doc-missing',
      status: ProcessedDocumentStatus.FAILED,
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryProcessedDocumentsRepository.items).toHaveLength(0)
  })
})
