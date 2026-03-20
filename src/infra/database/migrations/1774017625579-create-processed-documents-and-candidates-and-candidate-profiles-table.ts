import { MigrationInterface, QueryRunner } from 'typeorm'

export class CreateProcessedDocumentsAndCandidatesAndCandidateProfilesTable1774017625579 implements MigrationInterface {
  name =
    'CreateProcessedDocumentsAndCandidatesAndCandidateProfilesTable1774017625579'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "processed_documents" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "document_id" character varying NOT NULL, "file_name" character varying NOT NULL, "raw_text" text NOT NULL, "status" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), CONSTRAINT "PK_2eb31abd8eaf7664c09e5c7de0b" PRIMARY KEY ("id"))`
    )
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_6a2e40a12385dd1e80214b5abb" ON "processed_documents" ("document_id") `
    )
    await queryRunner.query(
      `CREATE TABLE "candidates" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying, "email" character varying, "phone" character varying, "linkedin" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), CONSTRAINT "PK_140681296bf033ab1eb95288abb" PRIMARY KEY ("id"))`
    )
    await queryRunner.query(
      `CREATE INDEX "IDX_0f1bfb860b7d751b505f0a06d6" ON "candidates" ("linkedin") `
    )
    await queryRunner.query(
      `CREATE INDEX "IDX_a0efe7a0921ca16f5ad25588b9" ON "candidates" ("phone") `
    )
    await queryRunner.query(
      `CREATE INDEX "IDX_c0de76a18c2a505ceb01674682" ON "candidates" ("email") `
    )
    await queryRunner.query(
      `CREATE TABLE "candidate_profiles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "candidate_id" uuid NOT NULL, "summary" text, "experiences" jsonb, "education" jsonb, "skills" jsonb, "languages" jsonb, "certifications" jsonb, "raw_text" text NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), CONSTRAINT "PK_8e8cf5b54118601673585218cc4" PRIMARY KEY ("id"))`
    )
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0a41e1bfb6bd316509af5f17b7" ON "candidate_profiles" ("candidate_id") `
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0a41e1bfb6bd316509af5f17b7"`
    )
    await queryRunner.query(`DROP TABLE "candidate_profiles"`)
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c0de76a18c2a505ceb01674682"`
    )
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a0efe7a0921ca16f5ad25588b9"`
    )
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0f1bfb860b7d751b505f0a06d6"`
    )
    await queryRunner.query(`DROP TABLE "candidates"`)
    await queryRunner.query(
      `DROP INDEX "public"."IDX_6a2e40a12385dd1e80214b5abb"`
    )
    await queryRunner.query(`DROP TABLE "processed_documents"`)
  }
}
