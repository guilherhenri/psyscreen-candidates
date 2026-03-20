import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { CandidatesRepository } from '@/domain/application/repositories/candidates-repository'
import type { Candidate } from '@/domain/enterprise/entities/candidate'

import { Candidate as TypeOrmCandidate } from '../entities/candidate.entity'
import { TypeOrmCandidateMapper } from '../mappers/typeorm-candidate-mapper'

@Injectable()
export class TypeOrmCandidatesRepository implements CandidatesRepository {
  constructor(
    @InjectRepository(TypeOrmCandidate)
    private readonly repository: Repository<TypeOrmCandidate>
  ) {}

  async findByEmail(email: string): Promise<Candidate | null> {
    const candidate = await this.repository.findOne({ where: { email } })

    if (!candidate) {
      return null
    }

    return TypeOrmCandidateMapper.toDomain(candidate)
  }

  async findByPhone(phone: string): Promise<Candidate | null> {
    const candidate = await this.repository.findOne({ where: { phone } })

    if (!candidate) {
      return null
    }

    return TypeOrmCandidateMapper.toDomain(candidate)
  }

  async findByLinkedin(linkedin: string): Promise<Candidate | null> {
    const candidate = await this.repository.findOne({ where: { linkedin } })

    if (!candidate) {
      return null
    }

    return TypeOrmCandidateMapper.toDomain(candidate)
  }

  async create(candidate: Candidate): Promise<void> {
    await this.repository.save(TypeOrmCandidateMapper.toTypeOrm(candidate))
  }

  async save(candidate: Candidate): Promise<void> {
    await this.repository.save(TypeOrmCandidateMapper.toTypeOrm(candidate))
  }
}
