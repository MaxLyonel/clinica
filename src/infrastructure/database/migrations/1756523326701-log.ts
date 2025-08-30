import { MigrationInterface, QueryRunner } from "typeorm";

export class Log1756523326701 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE log (
                id SERIAL PRIMARY KEY,
                accion VARCHAR(255)
            )
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
