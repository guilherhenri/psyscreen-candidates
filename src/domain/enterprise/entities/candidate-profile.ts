import { AggregateRoot } from '@/core/entities/aggregate-root'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import type { Optional } from '@/core/types/optional'

import { CandidateProfileCreatedEvent } from '../events/candidate-profile-created'
import { CandidateProfileUpdatedEvent } from '../events/candidate-profile-updated'

interface CandidateProfileProps {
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
}

export class CandidateProfile extends AggregateRoot<CandidateProfileProps> {
  get candidateId() {
    return this.props.candidateId
  }

  get vacancyId() {
    return this.props.vacancyId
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
      'candidateId' | 'rawText' | 'createdAt' | 'updatedAt' | 'vacancyId'
    > & {
      rawText: string
      vacancyId?: string | null
    }
  ) {
    this.props.summary = data.summary
    this.props.experiences = data.experiences
    this.props.education = data.education
    this.props.skills = data.skills
    this.props.languages = data.languages
    this.props.certifications = data.certifications
    this.props.rawText = data.rawText

    if (data.vacancyId !== undefined) {
      this.props.vacancyId = data.vacancyId
    }
    this.touch()

    this.addDomainEvent(new CandidateProfileUpdatedEvent(this))
  }

  static create(
    props: Optional<CandidateProfileProps, 'createdAt'>,
    id?: UniqueEntityID
  ) {
    const profile = new CandidateProfile(
      {
        ...props,
        createdAt: props.createdAt ?? new Date(),
      },
      id
    )

    const isNewProfile = !id

    if (isNewProfile) {
      profile.addDomainEvent(new CandidateProfileCreatedEvent(profile))
    }

    return profile
  }
}
