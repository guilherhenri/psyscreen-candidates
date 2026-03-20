import { InMemoryCandidatesRepository } from '@test/repositories/in-memory-candidates-repository'

import { MissingCandidateIdentityError } from '../errors/missing-candidate-identity'
import {
  CandidateIdentityExtraction,
  CandidateIdentityExtractor,
} from '../services/candidate-identity-extractor'
import { UpsertCandidateIdentity } from './upsert-candidate-identity'

let inMemoryCandidatesRepository: InMemoryCandidatesRepository
let sut: UpsertCandidateIdentity
let candidateIdentityExtractor: CandidateIdentityExtractor

describe('Upsert Candidate Identity Use-case', () => {
  beforeEach(() => {
    inMemoryCandidatesRepository = new InMemoryCandidatesRepository()
    candidateIdentityExtractor = {
      extract: jest.fn(),
    } as unknown as CandidateIdentityExtractor

    sut = new UpsertCandidateIdentity(
      inMemoryCandidatesRepository,
      candidateIdentityExtractor
    )
  })

  it('should create a candidate when identity is found', async () => {
    jest.spyOn(candidateIdentityExtractor, 'extract').mockReturnValue({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 (555) 123-4567',
      linkedin: null,
    })

    const response = await sut.execute({
      rawText: 'John Doe\njohn@example.com\n+1 (555) 123-4567',
      fileName: 'john-doe.pdf',
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryCandidatesRepository.items).toHaveLength(1)
    expect(inMemoryCandidatesRepository.items[0]).toMatchObject({
      props: {
        email: 'john@example.com',
        phone: '+1 (555) 123-4567',
        name: 'John Doe',
      },
    })
  })

  it('should update existing candidate when identity matches', async () => {
    jest
      .spyOn(candidateIdentityExtractor, 'extract')
      .mockReturnValueOnce({
        name: 'John Doe',
        email: 'john@example.com',
        phone: null,
        linkedin: null,
      })
      .mockReturnValueOnce({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1 222 333 4444',
        linkedin: null,
      })

    await sut.execute({
      rawText: 'John Doe\njohn@example.com',
      fileName: 'john-doe.pdf',
    })

    const response = await sut.execute({
      rawText: 'John Doe\njohn@example.com\n+1 222 333 4444',
      fileName: 'john-doe.pdf',
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryCandidatesRepository.items).toHaveLength(1)
    expect(inMemoryCandidatesRepository.items[0].phone).toBe('+1 222 333 4444')
  })

  it('should reject payload when no identity is found', async () => {
    jest.spyOn(candidateIdentityExtractor, 'extract').mockReturnValue({
      name: null,
      email: null,
      phone: null,
      linkedin: null,
    } as CandidateIdentityExtraction)

    const response = await sut.execute({
      rawText: 'Resume without contact details',
      fileName: 'resume.pdf',
    })

    expect(response.isLeft()).toBeTruthy()
    expect(response.value).toBeInstanceOf(MissingCandidateIdentityError)
  })
})
