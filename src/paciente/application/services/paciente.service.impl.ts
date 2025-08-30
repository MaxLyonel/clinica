import { Injectable } from '@nestjs/common';
import { PacienteService } from '../../domain/ports/inbound/paciente.service';
import { PacienteRepository } from 'src/paciente/domain/ports/outbound/paciente.repository';


@Injectable()
export class PacienteServiceImpl implements PacienteService {

  constructor(
    //  inyeccion de dependencia
    // principio libkov
    private readonly pacienteRepository: PacienteRepository
  ){}

  async registrarPaciente(obj: any): Promise<any> {
    const nuevoPaciente = await this.pacienteRepository.guardarInformacionPaciente(obj)
    return nuevoPaciente
  }
  async actualizarPaciente(id: number, obj: any): Promise<any> {
    const pacienteActualizado = await this.pacienteRepository.actualizarInformacionPaciente(id, obj)
    return pacienteActualizado
  }

  async listarPacientes(): Promise<any> {
    const pacientes = await this.pacienteRepository.listarPacientes()
    return pacientes
  }

}