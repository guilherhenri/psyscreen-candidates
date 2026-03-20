import { Injectable } from '@nestjs/common'

import { type Either, left, right } from '@/core/either'
import { Candidate } from '@/domain/enterprise/entities/candidate'

import { MissingCandidateIdentityError } from '../errors/missing-candidate-identity'
import { CandidatesRepository } from '../repositories/candidates-repository'
import { CandidateIdentityExtractor } from '../services/candidate-identity-extractor'

interface UpsertCandidateIdentityRequest {
  rawText: string
  fileName: string
}

type UpsertCandidateIdentityResponse = Either<
  MissingCandidateIdentityError,
  { candidate: Candidate }
>

@Injectable()
export class UpsertCandidateIdentity {
  constructor(
    private candidatesRepository: CandidatesRepository,
    private candidateIdentityExtractor: CandidateIdentityExtractor
  ) {}

  async execute({
    rawText,
    fileName,
  }: UpsertCandidateIdentityRequest): Promise<UpsertCandidateIdentityResponse> {
    const { email, phone, linkedin, name } =
      this.candidateIdentityExtractor.extract(rawText, fileName)

    const candidate = await this.findExistingCandidate({
      email,
      phone,
      linkedin,
    })

    if (!candidate && !email && !phone && !linkedin) {
      return left(new MissingCandidateIdentityError())
    }

    if (!candidate) {
      const created = Candidate.create({
        name,
        email,
        phone,
        linkedin,
      })

      await this.candidatesRepository.create(created)

      return right({ candidate: created })
    }

    candidate.updateIdentity({ name, email, phone, linkedin })

    await this.candidatesRepository.save(candidate)

    return right({ candidate })
  }

  private async findExistingCandidate(params: {
    email?: string | null
    phone?: string | null
    linkedin?: string | null
  }): Promise<Candidate | null> {
    const { email, phone, linkedin } = params

    if (email) {
      return this.candidatesRepository.findByEmail(email)
    }

    if (phone) {
      return this.candidatesRepository.findByPhone(phone)
    }

    if (linkedin) {
      return this.candidatesRepository.findByLinkedin(linkedin)
    }

    return null
  }
}
