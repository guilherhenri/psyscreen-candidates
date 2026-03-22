import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

@Entity('candidate_profiles')
@Index(['candidateId'], { unique: true })
export class CandidateProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ name: 'candidate_id', type: 'uuid' })
  candidateId: string

  @Column({ name: 'vacancy_id', type: 'uuid', nullable: true })
  vacancyId: string | null

  @Column({ type: 'text', nullable: true })
  summary: string | null

  @Column({ type: 'jsonb', nullable: true })
  experiences: string[] | null

  @Column({ type: 'jsonb', nullable: true })
  education: string[] | null

  @Column({ type: 'jsonb', nullable: true })
  skills: string[] | null

  @Column({ type: 'jsonb', nullable: true })
  languages: string[] | null

  @Column({ type: 'jsonb', nullable: true })
  certifications: string[] | null

  @Column({ name: 'raw_text', type: 'text' })
  rawText: string

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt: Date | null
}
