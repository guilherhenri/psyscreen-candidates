import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { DataSource, type DataSourceOptions } from 'typeorm'

import { CandidatesRepository } from '@/domain/application/repositories/candidates-repository'
import { ProcessedDocumentsRepository } from '@/domain/application/repositories/processed-documents-repository'

import { getDataSourceOptions } from './data-source'
import { Candidate } from './entities/candidate.entity'
import { ProcessedDocument } from './entities/processed-document.entity'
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
    TypeOrmModule.forFeature([Candidate, ProcessedDocument]),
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
  ],
  exports: [TypeOrmService, ProcessedDocumentsRepository, CandidatesRepository],
})
export class DatabaseModule {}
