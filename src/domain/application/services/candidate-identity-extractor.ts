export interface CandidateIdentityExtraction {
  name: string | null
  email: string | null
  phone: string | null
  linkedin: string | null
}

export abstract class CandidateIdentityExtractor {
  abstract extract(
    rawText: string,
    fileName: string
  ): CandidateIdentityExtraction
}
