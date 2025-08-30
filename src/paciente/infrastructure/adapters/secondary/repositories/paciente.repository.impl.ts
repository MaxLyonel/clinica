import { InjectRepository } from "@nestjs/typeorm";
import { PacienteRepository } from "src/paciente/domain/ports/outbound/paciente.repository";
import { PacienteEntity } from "../entities/paciente.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";



@Injectable()
export class PacienteRepositoryImpl implements PacienteRepository {

  constructor(
    @InjectRepository(PacienteEntity, 'clinica')
    private readonly pacienteRepository: Repository<PacienteEntity>
  ) {}

  async guardarInformacionPaciente(obj: any): Promise<any> {
    const pacienteGuardado = await this.pacienteRepository.save(obj)
    if(!pacienteGuardado.id) throw new Error("No se guardo la informacion del paciente");
    return pacienteGuardado
  }

  async actualizarInformacionPaciente(id: number, obj: any): Promise<any> {
    const result = await this.pacienteRepository.update(
      { id: id },
      { nombre: obj.nombre, paterno: obj.paterno }
    )
    if(result.affected && result.affected <= 0) throw new Error("No se actualizo la infomacion del paciente");
    return result
  }

  async listarPacientes(): Promise<any> {
    const pacientes = await this.pacienteRepository.find()
    return pacientes
  }
}
