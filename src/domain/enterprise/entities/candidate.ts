import { Entity } from '@/core/entities/entity'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import type { Optional } from '@/core/types/optional'

interface CandidateProps {
  name?: string | null
  email?: string | null
  phone?: string | null
  linkedin?: string | null
  createdAt: Date
  updatedAt?: Date | null
}

export class Candidate extends Entity<CandidateProps> {
  get name() {
    return this.props.name
  }

  get email() {
    return this.props.email
  }

  get phone() {
    return this.props.phone
  }

  get linkedin() {
    return this.props.linkedin
  }

  get createdAt() {
    return this.props.createdAt
  }

  get updatedAt() {
    return this.props.updatedAt
  }

  updateIdentity(data: {
    name?: string | null
    email?: string | null
    phone?: string | null
    linkedin?: string | null
  }) {
    this.props.name = data.name ?? this.props.name
    this.props.email = data.email ?? this.props.email
    this.props.phone = data.phone ?? this.props.phone
    this.props.linkedin = data.linkedin ?? this.props.linkedin
  }

  static create(
    props: Optional<CandidateProps, 'createdAt'>,
    id?: UniqueEntityID
  ): Candidate {
    return new Candidate(
      {
        ...props,
        createdAt: props.createdAt ?? new Date(),
      },
      id
    )
  }
}
