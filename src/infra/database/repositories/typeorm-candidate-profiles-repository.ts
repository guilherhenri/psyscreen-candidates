import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { DomainEvents } from '@/core/events/domain-events'
import { CandidateProfilesRepository } from '@/domain/application/repositories/candidate-profiles-repository'
import type { CandidateProfile } from '@/domain/enterprise/entities/candidate-profile'

import { CandidateProfile as TypeOrmCandidateProfile } from '../entities/candidate-profile.entity'
import { TypeOrmCandidateProfileMapper } from '../mappers/typeorm-candidate-profile-mapper'

@Injectable()
export class TypeOrmCandidateProfilesRepository implements CandidateProfilesRepository {
  constructor(
    @InjectRepository(TypeOrmCandidateProfile)
    private readonly repository: Repository<TypeOrmCandidateProfile>
  ) {}

  async findByCandidateId(
    candidateId: string
  ): Promise<CandidateProfile | null> {
    const candidateProfile = await this.repository.findOne({
      where: { candidateId },
    })

    if (!candidateProfile) {
      return null
    }

    return TypeOrmCandidateProfileMapper.toDomain(candidateProfile)
  }

  async create(profile: CandidateProfile): Promise<void> {
    await this.repository.save(TypeOrmCandidateProfileMapper.toTypeOrm(profile))

    await DomainEvents.dispatchEventsForAggregate(profile.id)
  }

  async save(profile: CandidateProfile): Promise<void> {
    await this.repository.save(TypeOrmCandidateProfileMapper.toTypeOrm(profile))

    await DomainEvents.dispatchEventsForAggregate(profile.id)
  }
}
