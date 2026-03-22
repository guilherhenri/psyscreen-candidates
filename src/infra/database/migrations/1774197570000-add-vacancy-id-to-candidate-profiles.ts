import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddVacancyIdToCandidateProfiles1774197570000 implements MigrationInterface {
  name = 'AddVacancyIdToCandidateProfiles1774197570000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "candidate_profiles" ADD "vacancy_id" uuid`
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "candidate_profiles" DROP COLUMN "vacancy_id"`
    )
  }
}
