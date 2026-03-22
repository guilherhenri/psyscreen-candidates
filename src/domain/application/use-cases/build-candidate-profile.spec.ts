import { InMemoryCandidateProfilesRepository } from '@test/repositories/in-memory-candidate-profiles-repository'
import { InMemoryCandidateProfileExtractor } from '@test/services/in-memory-candidate-profile-extractor'

import { BuildCandidateProfile } from './build-candidate-profile'

let inMemoryCandidateProfilesRepository: InMemoryCandidateProfilesRepository
let candidateProfileExtractor: InMemoryCandidateProfileExtractor
let sut: BuildCandidateProfile

describe('Build Candidate Profile Use-case', () => {
  beforeEach(() => {
    inMemoryCandidateProfilesRepository =
      new InMemoryCandidateProfilesRepository()
    candidateProfileExtractor = new InMemoryCandidateProfileExtractor()
    candidateProfileExtractor.setExtraction({
      summary: 'Short summary',
      experiences: ['Experience A'],
      education: ['Education A'],
      skills: ['Skill A'],
      languages: ['English'],
      certifications: [],
    })

    sut = new BuildCandidateProfile(
      inMemoryCandidateProfilesRepository,
      candidateProfileExtractor
    )
  })

  it('should create a candidate profile', async () => {
    const response = await sut.execute({
      candidateId: 'candidate-1',
      rawText: 'resume text',
      fileName: 'resume.pdf',
      vacancyId: 'vacancy-1',
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryCandidateProfilesRepository.items).toHaveLength(1)
    expect(inMemoryCandidateProfilesRepository.items[0]).toMatchObject({
      props: {
        candidateId: 'candidate-1',
        vacancyId: 'vacancy-1',
        summary: 'Short summary',
        experiences: ['Experience A'],
        education: ['Education A'],
        skills: ['Skill A'],
        languages: ['English'],
      },
    })
  })

  it('should update vacancyId when provided', async () => {
    await sut.execute({
      candidateId: 'candidate-1',
      rawText: 'resume text',
      fileName: 'resume.pdf',
    })

    const response = await sut.execute({
      candidateId: 'candidate-1',
      rawText: 'resume text updated',
      fileName: 'resume.pdf',
      vacancyId: 'vacancy-2',
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryCandidateProfilesRepository.items).toHaveLength(1)
    expect(inMemoryCandidateProfilesRepository.items[0]).toMatchObject({
      props: {
        vacancyId: 'vacancy-2',
      },
    })
  })

  it('should update existing candidate profile', async () => {
    await sut.execute({
      candidateId: 'candidate-1',
      rawText: 'resume text',
      fileName: 'resume.pdf',
    })

    candidateProfileExtractor.setExtraction({
      summary: 'Updated summary',
      experiences: ['Experience B'],
      education: ['Education B'],
      skills: ['Skill B'],
      languages: ['Portuguese'],
      certifications: ['Cert A'],
    })

    const response = await sut.execute({
      candidateId: 'candidate-1',
      rawText: 'resume text updated',
      fileName: 'resume.pdf',
    })

    expect(response.isRight()).toBeTruthy()
    expect(inMemoryCandidateProfilesRepository.items).toHaveLength(1)
    expect(inMemoryCandidateProfilesRepository.items[0]).toMatchObject({
      props: {
        summary: 'Updated summary',
        experiences: ['Experience B'],
        education: ['Education B'],
        skills: ['Skill B'],
        languages: ['Portuguese'],
        certifications: ['Cert A'],
      },
    })
  })
})
