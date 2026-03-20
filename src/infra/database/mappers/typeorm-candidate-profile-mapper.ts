import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { CandidateProfile } from '@/domain/enterprise/entities/candidate-profile'

import type { CandidateProfile as TypeOrmCandidateProfile } from '../entities/candidate-profile.entity'

export class TypeOrmCandidateProfileMapper {
  static toDomain(raw: TypeOrmCandidateProfile): CandidateProfile {
    return CandidateProfile.create(
      {
        candidateId: raw.candidateId,
        summary: raw.summary,
        experiences: raw.experiences ?? [],
        education: raw.education ?? [],
        skills: raw.skills ?? [],
        languages: raw.languages ?? [],
        certifications: raw.certifications ?? [],
        rawText: raw.rawText,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      new UniqueEntityID(raw.id)
    )
  }

  static toTypeOrm(profile: CandidateProfile): TypeOrmCandidateProfile {
    return {
      id: profile.id.toString(),
      candidateId: profile.candidateId,
      summary: profile.summary,
      experiences: profile.experiences,
      education: profile.education,
      skills: profile.skills,
      languages: profile.languages,
      certifications: profile.certifications,
      rawText: profile.rawText,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt ?? null,
    }
  }
}
