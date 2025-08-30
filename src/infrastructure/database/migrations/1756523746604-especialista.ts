import { MigrationInterface, QueryRunner } from "typeorm";

export class Especialista1756523746604 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE especialista (
                id SERIAL PRIMARY KEY,
                especialidad_id BIGINT REFERENCES especialidad(id),
                personal_id BIGINT REFERENCES personal(id)
            )
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
