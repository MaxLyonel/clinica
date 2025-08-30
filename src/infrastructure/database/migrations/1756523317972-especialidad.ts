import { MigrationInterface, QueryRunner } from "typeorm";

export class Especialidad1756523317972 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE especialidad (
                id SERIAL PRIMARY KEY,
                nombre VARCHAR(100)
            )
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
