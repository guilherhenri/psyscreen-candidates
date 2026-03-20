import {
  type CandidateIdentityExtraction,
  type CandidateIdentityExtractor,
} from '@/domain/application/services/candidate-identity-extractor'

export class InMemoryCandidateIdentityExtractor implements CandidateIdentityExtractor {
  private extraction: CandidateIdentityExtraction = {
    name: null,
    email: null,
    phone: null,
    linkedin: null,
  }

  extract(_rawText: string, _fileName: string): CandidateIdentityExtraction {
    void _rawText
    void _fileName

    return this.extraction
  }

  setExtraction(extraction: CandidateIdentityExtraction): void {
    this.extraction = extraction
  }
}
