import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PersonalEntity } from "./infrastructure/adapters/secondary/entities/personal.entity";
import { PacienteEntity } from "./infrastructure/adapters/secondary/entities/paciente.entity";
import { EspecialidadEntity } from "./infrastructure/adapters/secondary/entities/especialidad.entity";
import { EspecialistaEntity } from "./infrastructure/adapters/secondary/entities/especialista.entity";
import { CitaMedicaEntity } from "./infrastructure/adapters/secondary/entities/cita_medica.entity";
import { PacienteRepository } from "./domain/ports/outbound/paciente.repository";
import { PacienteRepositoryImpl } from "./infrastructure/adapters/secondary/repositories/paciente.repository.impl";
import { PacienteService } from "./domain/ports/inbound/paciente.service";
import { PacienteServiceImpl } from "./application/services/paciente.service.impl";
import { PacienteController } from "./infrastructure/adapters/primary/controllers/paciente.controller";

@Module({
  controllers: [PacienteController],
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
    {
      provide: PacienteRepository,
      useClass: PacienteRepositoryImpl
    },
    {
      provide: PacienteService,
      useClass: PacienteServiceImpl
    }
  ]
})
export class PacienteModule {}