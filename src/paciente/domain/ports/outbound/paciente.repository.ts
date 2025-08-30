


export abstract class PacienteRepository {
  abstract guardarInformacionPaciente(obj: any): Promise<any>;
  abstract actualizarInformacionPaciente(obj: any): Promise<any>;
  abstract listarPacientes(): Promise<any>;


}