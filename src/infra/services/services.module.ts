import { Module } from '@nestjs/common'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { Partitioners } from 'kafkajs'

import { CandidateIdentityExtractor } from '@/domain/application/services/candidate-identity-extractor'
import { CandidateProfileExtractor } from '@/domain/application/services/candidate-profile-extractor'

import { EnvService } from '../env/env.service'
import { KafkaService } from './kafka.service'
import { RegexCandidateIdentityExtractorService } from './regex-candidate-identity-extractor.service'
import { RegexCandidateProfileExtractorService } from './regex-candidate-profile-extractor.service'

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'CANDIDATES_SERVICE',
        inject: [EnvService],
        useFactory: (envService: EnvService) => ({
          transport: Transport.KAFKA,
          options: {
            client: {
              clientId: envService.get('KAFKA_CLIENT_ID') ?? 'candidates',
              brokers: [envService.get('KAFKA_BROKER') ?? 'localhost:9092'],
            },
            producer: {
              allowAutoTopicCreation: false,
              idempotent: true,
              maxInFlightRequests: 5,
              createPartitioner: Partitioners.DefaultPartitioner,
            },
            producerOnlyMode: true,
          },
        }),
      },
    ]),
  ],
  providers: [
    KafkaService,
    {
      provide: CandidateIdentityExtractor,
      useClass: RegexCandidateIdentityExtractorService,
    },
    {
      provide: CandidateProfileExtractor,
      useClass: RegexCandidateProfileExtractorService,
    },
  ],
  exports: [
    KafkaService,
    CandidateIdentityExtractor,
    CandidateProfileExtractor,
  ],
})
export class ServicesModule {}
