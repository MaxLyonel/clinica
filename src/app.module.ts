import { Module } from '@nestjs/common';
import { PacienteModule } from './paciente/paciente.modulo';
import { DatabaseModule } from './infrastructure/database/database.module';

@Module({
  imports: [PacienteModule, DatabaseModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
