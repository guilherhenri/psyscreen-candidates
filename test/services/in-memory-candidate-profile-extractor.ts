import {
  CandidateProfileExtraction,
  CandidateProfileExtractor,
} from '@/domain/application/services/candidate-profile-extractor'

export class InMemoryCandidateProfileExtractor implements CandidateProfileExtractor {
  private extraction: CandidateProfileExtraction = {
    summary: null,
    experiences: [],
    education: [],
    skills: [],
    languages: [],
    certifications: [],
  }

  extract(): CandidateProfileExtraction {
    return this.extraction
  }

  setExtraction(extraction: CandidateProfileExtraction) {
    this.extraction = extraction
  }
}
