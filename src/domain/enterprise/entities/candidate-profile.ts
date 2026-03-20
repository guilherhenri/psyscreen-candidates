import { Entity } from '@/core/entities/entity'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import type { Optional } from '@/core/types/optional'

interface CandidateProfileProps {
  candidateId: string
  summary: string | null
  experiences: string[]
  education: string[]
  skills: string[]
  languages: string[]
  certifications: string[]
  rawText: string
  createdAt: Date
  updatedAt?: Date | null
}

export class CandidateProfile extends Entity<CandidateProfileProps> {
  get candidateId() {
    return this.props.candidateId
  }

  get summary() {
    return this.props.summary
  }

  get experiences() {
    return this.props.experiences
  }

  get education() {
    return this.props.education
  }

  get skills() {
    return this.props.skills
  }

  get languages() {
    return this.props.languages
  }

  get certifications() {
    return this.props.certifications
  }

  get rawText() {
    return this.props.rawText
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

  updateProfile(
    data: Omit<
      CandidateProfileProps,
      'candidateId' | 'rawText' | 'createdAt'
    > & {
      rawText: string
    }
  ) {
    this.props.summary = data.summary
    this.props.experiences = data.experiences
    this.props.education = data.education
    this.props.skills = data.skills
    this.props.languages = data.languages
    this.props.certifications = data.certifications
    this.props.rawText = data.rawText
    this.touch()
  }

  static create(
    props: Optional<CandidateProfileProps, 'createdAt'>,
    id?: UniqueEntityID
  ) {
    return new CandidateProfile(
      {
        ...props,
        createdAt: props.createdAt ?? new Date(),
      },
      id
    )
  }
}
