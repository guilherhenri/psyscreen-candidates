import type { Candidate } from '@/domain/enterprise/entities/candidate'

export abstract class CandidatesRepository {
  abstract findByEmail(email: string): Promise<Candidate | null>
  abstract findByPhone(phone: string): Promise<Candidate | null>
  abstract findByLinkedin(linkedin: string): Promise<Candidate | null>
  abstract create(candidate: Candidate): Promise<void>
  abstract save(candidate: Candidate): Promise<void>
}
