


export abstract class PacienteRepository {
  //  ** exponer la funcionalidad de guardar informacion de un paciente **
  abstract guardarInformacionPaciente(obj: any): Promise<any>;
  abstract actualizarInformacionPaciente(id: number, obj: any): Promise<any>;
  abstract listarPacientes(): Promise<any>;
}