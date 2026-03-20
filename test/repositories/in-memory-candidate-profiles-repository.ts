import { CandidateProfilesRepository } from '@/domain/application/repositories/candidate-profiles-repository'
import { CandidateProfile } from '@/domain/enterprise/entities/candidate-profile'

export class InMemoryCandidateProfilesRepository implements CandidateProfilesRepository {
  public items: CandidateProfile[] = []

  async findByCandidateId(
    candidateId: string
  ): Promise<CandidateProfile | null> {
    return (
      this.items.find((profile) => profile.candidateId === candidateId) ?? null
    )
  }

  async create(profile: CandidateProfile): Promise<void> {
    this.items.push(profile)
  }

  async save(profile: CandidateProfile): Promise<void> {
    const index = this.items.findIndex((item) => item.id.equals(profile.id))

    if (index === -1) {
      this.items.push(profile)
      return
    }

    this.items[index] = profile
  }
}
