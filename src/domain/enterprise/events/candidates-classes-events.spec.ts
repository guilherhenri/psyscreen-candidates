import { makeCandidateProfile } from '@test/factories/make-candidate-profile'

import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import type { DomainEvent } from '@/core/events/domain-event'

import { CandidateProfileCreatedEvent } from './candidate-profile-created'
import { CandidateProfileUpdatedEvent } from './candidate-profile-updated'

const eventClasses: Array<{ name: string; instance: () => DomainEvent }> = [
  {
    name: CandidateProfileCreatedEvent.name,
    instance: () => new CandidateProfileCreatedEvent(makeCandidateProfile()),
  },
  {
    name: CandidateProfileUpdatedEvent.name,
    instance: () => new CandidateProfileUpdatedEvent(makeCandidateProfile()),
  },
]

describe('Candidate Profile Domain Events', () => {
  eventClasses.forEach(({ name, instance }) => {
    it(`should implement getAggregateId correctly for ${name}`, () => {
      const event = instance()
      expect(event.getAggregateId()).toBeInstanceOf(UniqueEntityID)
    })
  })
})
