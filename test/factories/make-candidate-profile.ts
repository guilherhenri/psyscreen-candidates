import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { CandidateProfile } from '@/domain/enterprise/entities/candidate-profile'

export function makeCandidateProfile(
  override?: Partial<{
    candidateId: string
    vacancyId?: string | null
    summary: string | null
    experiences: string[]
    education: string[]
    skills: string[]
    languages: string[]
    certifications: string[]
    rawText: string
    createdAt: Date
    updatedAt?: Date | null
  }>,
  id?: UniqueEntityID
) {
  return CandidateProfile.create(
    {
      candidateId: 'candidate-1',
      summary: 'Software developer with 5 years of experience',
      experiences: ['Senior Developer at Tech Company'],
      education: ['Computer Science Degree'],
      skills: ['TypeScript', 'Node.js', 'React'],
      languages: ['English', 'Portuguese'],
      certifications: ['AWS Certified Developer'],
      rawText: 'Resume raw text content here...',
      createdAt: new Date(),
      ...override,
    },
    id
  )
}
