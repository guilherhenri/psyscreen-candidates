import { CandidatesRepository } from '@/domain/application/repositories/candidates-repository'
import { Candidate } from '@/domain/enterprise/entities/candidate'

export class InMemoryCandidatesRepository implements CandidatesRepository {
  public items: Candidate[] = []

  async findByEmail(email: string): Promise<Candidate | null> {
    return this.items.find((candidate) => candidate.email === email) ?? null
  }

  async findByPhone(phone: string): Promise<Candidate | null> {
    return this.items.find((candidate) => candidate.phone === phone) ?? null
  }

  async findByLinkedin(linkedin: string): Promise<Candidate | null> {
    return (
      this.items.find((candidate) => candidate.linkedin === linkedin) ?? null
    )
  }

  async create(candidate: Candidate): Promise<void> {
    this.items.push(candidate)
  }

  async save(candidate: Candidate): Promise<void> {
    const index = this.items.findIndex((item) => item.id.equals(candidate.id))

    if (index === -1) {
      this.items.push(candidate)
      return
    }

    this.items[index] = candidate
  }
}
