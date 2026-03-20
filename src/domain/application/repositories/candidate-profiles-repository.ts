import type { CandidateProfile } from '@/domain/enterprise/entities/candidate-profile'

export abstract class CandidateProfilesRepository {
  abstract findByCandidateId(
    candidateId: string
  ): Promise<CandidateProfile | null>
  abstract create(profile: CandidateProfile): Promise<void>
  abstract save(profile: CandidateProfile): Promise<void>
}
