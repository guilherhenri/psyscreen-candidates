import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Candidate } from '@/domain/enterprise/entities/candidate'

import type { Candidate as TypeOrmCandidate } from '../entities/candidate.entity'

export class TypeOrmCandidateMapper {
  static toDomain(raw: TypeOrmCandidate): Candidate {
    return Candidate.create(
      {
        name: raw.name,
        email: raw.email,
        phone: raw.phone,
        linkedin: raw.linkedin,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      new UniqueEntityID(raw.id)
    )
  }

  static toTypeOrm(candidate: Candidate): TypeOrmCandidate {
    return {
      id: candidate.id.toString(),
      name: candidate.name ?? null,
      email: candidate.email ?? null,
      phone: candidate.phone ?? null,
      linkedin: candidate.linkedin ?? null,
      createdAt: candidate.createdAt,
      updatedAt: candidate.updatedAt ?? null,
    }
  }
}
