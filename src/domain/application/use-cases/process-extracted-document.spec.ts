import { InMemoryProcessedDocumentsRepository } from '@test/repositories/in-memory-processed-documents-repository'

import { ProcessExtractedDocument } from './process-extracted-document'

let inMemoryProcessedDocumentsRepository: InMemoryProcessedDocumentsRepository
let sut: ProcessExtractedDocument

describe('Process Extracted Document Use-case', () => {
  beforeEach(() => {
    inMemoryProcessedDocumentsRepository =
      new InMemoryProcessedDocumentsRepository()
    sut = new ProcessExtractedDocument(inMemoryProcessedDocumentsRepository)
  })

  it('should create a processed document record', async () => {
    const response = await sut.execute({
      documentId: 'doc-1',
      rawText: 'sample text',
      fileName: 'resume.pdf',
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryProcessedDocumentsRepository.items).toHaveLength(1)
    expect(inMemoryProcessedDocumentsRepository.items[0]).toMatchObject({
      props: {
        documentId: 'doc-1',
        fileName: 'resume.pdf',
        rawText: 'sample text',
        status: 'received',
      },
    })
  })

  it('should not create a duplicate processed document record', async () => {
    await sut.execute({
      documentId: 'doc-1',
      rawText: 'sample text',
      fileName: 'resume.pdf',
    })

    const response = await sut.execute({
      documentId: 'doc-1',
      rawText: 'sample text',
      fileName: 'resume.pdf',
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryProcessedDocumentsRepository.items).toHaveLength(1)
  })
})
