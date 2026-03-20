import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { DataSource, type DataSourceOptions } from 'typeorm'

import { ProcessedDocumentsRepository } from '@/domain/application/repositories/processed-documents-repository'

import { getDataSourceOptions } from './data-source'
import { ProcessedDocument } from './entities/processed-document.entity'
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
    TypeOrmModule.forFeature([ProcessedDocument]),
  ],
  providers: [
    TypeOrmService,
    {
      provide: ProcessedDocumentsRepository,
      useClass: TypeOrmProcessedDocumentsRepository,
    },
  ],
  exports: [TypeOrmService, ProcessedDocumentsRepository],
})
export class DatabaseModule {}
