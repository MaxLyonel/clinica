import { MigrationInterface, QueryRunner } from "typeorm";

export class CitaMedica1756523755069 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TYPE cita_medica_estado_enum AS ENUM (
                'CANCELADO',
                'REPROGRAMADO',
                'REALIZADO',
                'RESERVADO'
            )
        `)

        await queryRunner.query(`
            CREATE TABLE cita_medica (
                id SERIAL PRIMARY KEY,
                fecha DATE,
                estado cita_medica_estado_enum,
                paciente_id BIGINT REFERENCES paciente(id),
                resumen_consulta VARCHAR(255)
            )
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
