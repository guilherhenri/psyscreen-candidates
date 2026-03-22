import { Injectable } from '@nestjs/common'

import { type Either, right } from '@/core/either'
import { CandidateProfile } from '@/domain/enterprise/entities/candidate-profile'

import { CandidateProfilesRepository } from '../repositories/candidate-profiles-repository'
import { CandidateProfileExtractor } from '../services/candidate-profile-extractor'

interface BuildCandidateProfileRequest {
  candidateId: string
  rawText: string
  fileName: string
  vacancyId?: string | null
}

type BuildCandidateProfileResponse = Either<
  null,
  { candidateProfile: CandidateProfile }
>

@Injectable()
export class BuildCandidateProfile {
  constructor(
    private candidateProfilesRepository: CandidateProfilesRepository,
    private candidateProfileExtractor: CandidateProfileExtractor
  ) {}

  async execute({
    candidateId,
    rawText,
    fileName,
    vacancyId,
  }: BuildCandidateProfileRequest): Promise<BuildCandidateProfileResponse> {
    const candidateProfile =
      await this.candidateProfilesRepository.findByCandidateId(candidateId)

    const extracted = this.candidateProfileExtractor.extract(rawText, fileName)

    if (!candidateProfile) {
      const profile = CandidateProfile.create({
        candidateId,
        vacancyId,
        rawText,
        summary: extracted.summary,
        experiences: extracted.experiences,
        education: extracted.education,
        skills: extracted.skills,
        languages: extracted.languages,
        certifications: extracted.certifications,
      })

      await this.candidateProfilesRepository.create(profile)

      return right({ candidateProfile: profile })
    }

    candidateProfile.updateProfile({
      rawText,
      summary: extracted.summary,
      experiences: extracted.experiences,
      education: extracted.education,
      skills: extracted.skills,
      languages: extracted.languages,
      certifications: extracted.certifications,
      vacancyId,
    })

    await this.candidateProfilesRepository.save(candidateProfile)

    return right({ candidateProfile })
  }
}
