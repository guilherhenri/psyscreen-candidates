import {
  CandidateIdentityExtraction,
  CandidateIdentityExtractor,
} from '@/domain/application/services/candidate-identity-extractor'

export class RegexCandidateIdentityExtractorService implements CandidateIdentityExtractor {
  private static emailRegex = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
  private static phoneRegex = /(\+?\d[\d\s().-]{7,}\d)/
  private static linkedinRegex =
    /(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9-_%.]+/i

  extract(rawText: string, fileName: string): CandidateIdentityExtraction {
    return {
      email: this.extractEmail(rawText),
      phone: this.extractPhone(rawText),
      linkedin: this.extractLinkedin(rawText),
      name: this.extractName(rawText, fileName),
    }
  }

  private extractEmail(text: string): string | null {
    const match = text.match(RegexCandidateIdentityExtractorService.emailRegex)

    return match ? match[0].toLowerCase() : null
  }

  private extractPhone(text: string): string | null {
    const match = text.match(RegexCandidateIdentityExtractorService.phoneRegex)

    return match ? match[0].trim() : null
  }

  private extractLinkedin(text: string): string | null {
    const match = text.match(
      RegexCandidateIdentityExtractorService.linkedinRegex
    )

    return match ? match[0] : null
  }

  private extractName(text: string, fileName: string): string | null {
    const firstLine = text.split('\n')[0]?.trim()

    if (firstLine && firstLine.length <= 80) {
      return firstLine
    }

    const baseName = fileName.replace(/\.[^/.]+$/, '')

    if (!baseName) {
      return null
    }

    return baseName.replace(/[-_]+/g, ' ').trim()
  }
}
