import type { INestApplication } from '@nestjs/common'
import type { ClientKafka } from '@nestjs/microservices'
import { Test } from '@nestjs/testing'
import type { ResumeTextExtractedEvent } from '@psyscreen/contracts'
import { ResumeTopics } from '@psyscreen/contracts'
import { createCandidatesTestClient } from '@test/config/clients.config'
import { getMicroserviceConfig } from '@test/config/microservice.config'
import { kafkaSetup } from '@test/helpers/kafka-setup'
import type { StartedRedpandaContainer } from '@testcontainers/redpanda'
import { firstValueFrom } from 'rxjs'
import type { Repository } from 'typeorm'

import { ProcessedDocumentStatus } from '@/domain/enterprise/entities/processed-document'
import { AppModule } from '@/infra/app.module'
import { DatabaseModule } from '@/infra/database/database.module'
import { Candidate } from '@/infra/database/entities/candidate.entity'
import { CandidateProfile } from '@/infra/database/entities/candidate-profile.entity'
import { ProcessedDocument } from '@/infra/database/entities/processed-document.entity'
import { TypeOrmService } from '@/infra/database/typeorm.service'

describe('DocumentExtractedEventHandler (Integration)', () => {
  let app: INestApplication
  let client: ClientKafka
  let typeorm: TypeOrmService
  let processedDocumentsRepository: Repository<ProcessedDocument>
  let candidatesRepository: Repository<Candidate>
  let candidateProfilesRepository: Repository<CandidateProfile>
  let kafkaContainer: StartedRedpandaContainer

  beforeAll(async () => {
    const { container, brokers } = await kafkaSetup()
    kafkaContainer = container

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseModule],
    })
      .overrideProvider('CANDIDATES_SERVICE')
      .useFactory({
        factory: () => createCandidatesTestClient(brokers),
      })
      .compile()

    app = moduleRef.createNestApplication()

    app.connectMicroservice(getMicroserviceConfig(brokers))

    typeorm = moduleRef.get(TypeOrmService)
    client = moduleRef.get('CANDIDATES_SERVICE')

    processedDocumentsRepository = typeorm.getRepository(ProcessedDocument)
    candidatesRepository = typeorm.getRepository(Candidate)
    candidateProfilesRepository = typeorm.getRepository(CandidateProfile)

    await client.connect()

    await app.startAllMicroservices()
    await app.init()
  })

  afterAll(async () => {
    await Promise.all([client.close(), typeorm.destroy()])
    await app.close()

    if (kafkaContainer) {
      await kafkaContainer.stop()
    }
  })

  afterEach(async () => {
    await Promise.all([
      processedDocumentsRepository.clear(),
      candidatesRepository.clear(),
      candidateProfilesRepository.clear(),
    ])
  })

  it('should persist a processed document record', async () => {
    const event: ResumeTextExtractedEvent = {
      documentId: 'doc-1',
      rawText: 'John Doe\njohn@example.com',
      fileName: 'resume.pdf',
    }

    await firstValueFrom(client.emit(ResumeTopics.RESUME_TEXT_EXTRACTED, event))

    const record = await waitForRecord(
      processedDocumentsRepository,
      'doc-1',
      ProcessedDocumentStatus.PROCESSED
    )

    expect(record).toBeDefined()
    expect(record?.fileName).toBe('resume.pdf')
    expect(record?.rawText).toBe('John Doe\njohn@example.com')
    expect(record?.status).toBe('processed')

    const candidate = await candidatesRepository.findOne({
      where: { email: 'john@example.com' },
    })

    expect(candidate).toBeDefined()
    expect(candidate?.name).toBe('John Doe')

    const profile = await waitForProfile(
      candidateProfilesRepository,
      candidate!.id
    )

    expect(profile).toBeDefined()
  })

  it('should not create duplicate records', async () => {
    const event: ResumeTextExtractedEvent = {
      documentId: 'doc-2',
      rawText: 'resume text',
      fileName: 'resume.pdf',
    }

    await firstValueFrom(client.emit(ResumeTopics.RESUME_TEXT_EXTRACTED, event))
    await firstValueFrom(client.emit(ResumeTopics.RESUME_TEXT_EXTRACTED, event))

    await waitForRecord(processedDocumentsRepository, 'doc-2')

    const records = await processedDocumentsRepository.find({
      where: { documentId: 'doc-2' },
    })

    expect(records).toHaveLength(1)
  })
})

async function waitForRecord(
  repository: Repository<ProcessedDocument>,
  documentId: string,
  status?: ProcessedDocument['status']
): Promise<ProcessedDocument | null> {
  const deadline = Date.now() + 5000

  while (Date.now() < deadline) {
    const record = await repository.findOne({ where: { documentId } })

    if (record && (!status || record.status === status)) {
      return record
    }

    await new Promise((resolve) => setTimeout(resolve, 100))
  }

  return null
}

async function waitForProfile(
  repository: Repository<CandidateProfile>,
  candidateId: string
): Promise<CandidateProfile | null> {
  const deadline = Date.now() + 5000

  while (Date.now() < deadline) {
    const record = await repository.findOne({ where: { candidateId } })

    if (record) {
      return record
    }

    await new Promise((resolve) => setTimeout(resolve, 100))
  }

  return null
}
