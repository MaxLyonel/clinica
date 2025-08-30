import { MigrationInterface, QueryRunner } from "typeorm";

export class Personal1756523308349 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE personal (
                id SERIAL PRIMARY KEY,
                nombre VARCHAR(100),
                paterno VARCHAR(100)
            )
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
