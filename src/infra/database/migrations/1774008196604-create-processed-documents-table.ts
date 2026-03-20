import { MigrationInterface, QueryRunner } from 'typeorm'

export class CreateProcessedDocumentsTable1774008196604 implements MigrationInterface {
  name = 'CreateProcessedDocumentsTable1774008196604'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "processed_documents" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "document_id" character varying NOT NULL, "file_name" character varying NOT NULL, "raw_text" text NOT NULL, "status" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), CONSTRAINT "PK_2eb31abd8eaf7664c09e5c7de0b" PRIMARY KEY ("id"))`
    )
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_6a2e40a12385dd1e80214b5abb" ON "processed_documents" ("document_id") `
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_6a2e40a12385dd1e80214b5abb"`
    )
    await queryRunner.query(`DROP TABLE "processed_documents"`)
  }
}
