import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PersonalEntity } from "./infrastructure/adapters/secondary/entities/personal.entity";
import { PacienteEntity } from "./infrastructure/adapters/secondary/entities/paciente.entity";
import { EspecialidadEntity } from "./infrastructure/adapters/secondary/entities/especialidad.entity";
import { EspecialistaEntity } from "./infrastructure/adapters/secondary/entities/especialista.entity";
import { CitaMedicaEntity } from "./infrastructure/adapters/secondary/entities/cita_medica.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PersonalEntity,
      PacienteEntity,
      EspecialidadEntity,
      EspecialistaEntity,
      CitaMedicaEntity
    ], 'clinica')
  ],
  providers: [
  ]
})
export class PacienteModule {}