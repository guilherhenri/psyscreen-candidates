import {
  CandidateProfileExtraction,
  CandidateProfileExtractor,
} from '@/domain/application/services/candidate-profile-extractor'

const sectionHeaders: ReadonlyArray<string> = [
  'experience',
  'education',
  'skills',
  'languages',
  'certifications',
]

export class RegexCandidateProfileExtractorService implements CandidateProfileExtractor {
  extract(rawText: string, _fileName: string): CandidateProfileExtraction {
    void _fileName
    const lines = rawText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)

    const summary = lines.slice(0, 3).join(' ')

    return {
      summary: summary.length > 0 ? summary : null,
      experiences: this.extractSection(lines, 'experience'),
      education: this.extractSection(lines, 'education'),
      skills: this.extractSkills(lines),
      languages: this.extractSection(lines, 'languages'),
      certifications: this.extractSection(lines, 'certifications'),
    }
  }

  private extractSection(lines: string[], section: string): string[] {
    const startIndex = lines.findIndex((line) => line.toLowerCase() === section)

    if (startIndex === -1) {
      return []
    }

    const sectionLines: string[] = []

    for (let i = startIndex + 1; i < lines.length; i += 1) {
      const line = lines[i]
      if (
        sectionHeaders.some((header: string) => header === line.toLowerCase())
      ) {
        break
      }
      sectionLines.push(line)
    }

    return sectionLines
  }

  private extractSkills(lines: string[]): string[] {
    const skillsSection = this.extractSection(lines, 'skills')

    if (skillsSection.length > 0) {
      return skillsSection
        .join(' ')
        .split(/[,;|]/)
        .map((skill) => skill.trim())
        .filter(Boolean)
    }

    const keywordLine = lines.find((line) =>
      line.toLowerCase().includes('skills')
    )

    if (!keywordLine) {
      return []
    }

    return keywordLine
      .split(/[:,]/)
      .slice(1)
      .join(' ')
      .split(/[,;|]/)
      .map((skill) => skill.trim())
      .filter(Boolean)
  }
}
