import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { DataSource, type DataSourceOptions } from 'typeorm'

import { CandidateProfilesRepository } from '@/domain/application/repositories/candidate-profiles-repository'
import { CandidatesRepository } from '@/domain/application/repositories/candidates-repository'
import { ProcessedDocumentsRepository } from '@/domain/application/repositories/processed-documents-repository'

import { getDataSourceOptions } from './data-source'
import { Candidate } from './entities/candidate.entity'
import { CandidateProfile } from './entities/candidate-profile.entity'
import { ProcessedDocument } from './entities/processed-document.entity'
import { TypeOrmCandidateProfilesRepository } from './repositories/typeorm-candidate-profiles-repository'
import { TypeOrmCandidatesRepository } from './repositories/typeorm-candidates-repository'
import { TypeOrmProcessedDocumentsRepository } from './repositories/typeorm-processed-documents-repository'
import { TypeOrmService } from './typeorm.service'

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: (): DataSourceOptions => getDataSourceOptions(),
      dataSourceFactory: async (options: DataSourceOptions) => {
        const dataSource = new DataSource(options)

        return await dataSource.initialize()
      },
    }),
    TypeOrmModule.forFeature([Candidate, CandidateProfile, ProcessedDocument]),
  ],
  providers: [
    TypeOrmService,
    {
      provide: ProcessedDocumentsRepository,
      useClass: TypeOrmProcessedDocumentsRepository,
    },
    {
      provide: CandidatesRepository,
      useClass: TypeOrmCandidatesRepository,
    },
    {
      provide: CandidateProfilesRepository,
      useClass: TypeOrmCandidateProfilesRepository,
    },
  ],
  exports: [
    TypeOrmService,
    ProcessedDocumentsRepository,
    CandidatesRepository,
    CandidateProfilesRepository,
  ],
})
export class DatabaseModule {}
