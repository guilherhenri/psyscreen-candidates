import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { DataSource, type DataSourceOptions } from 'typeorm'

import { getDataSourceOptions } from './data-source'

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: (): DataSourceOptions => getDataSourceOptions(),
      dataSourceFactory: async (options: DataSourceOptions) => {
        const dataSource = new DataSource(options)

        return await dataSource.initialize()
      },
    }),
    TypeOrmModule.forFeature([]),
  ],
})
export class DatabaseModule {}
