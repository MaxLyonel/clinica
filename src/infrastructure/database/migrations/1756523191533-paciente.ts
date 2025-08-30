import { MigrationInterface, QueryRunner } from "typeorm";

export class Paciente1756523191533 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE paciente (
                id SERIAL PRIMARY KEY,
                codigo_paciente VARCHAR(100),
                nombre VARCHAR(100),
                paterno VARCHAR(100)
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
