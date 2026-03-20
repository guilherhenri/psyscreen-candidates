export interface CandidateProfileExtraction {
  summary: string | null
  experiences: string[]
  education: string[]
  skills: string[]
  languages: string[]
  certifications: string[]
}

export abstract class CandidateProfileExtractor {
  abstract extract(
    rawText: string,
    fileName: string
  ): CandidateProfileExtraction
}
