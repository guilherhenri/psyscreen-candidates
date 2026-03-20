import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { DomainEvent } from '@/core/events/domain-event'

import type { CandidateProfile } from '../entities/candidate-profile'

export class CandidateProfileUpdatedEvent implements DomainEvent {
  public occurredAt: Date
  public readonly candidateProfile: CandidateProfile

  constructor(candidateProfile: CandidateProfile) {
    this.candidateProfile = candidateProfile
    this.occurredAt = new Date()
  }

  getAggregateId(): UniqueEntityID {
    return this.candidateProfile.id
  }
}
