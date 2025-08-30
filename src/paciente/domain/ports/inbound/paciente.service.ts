


// segregacion de interfaces, livskov
export abstract class PacienteService {
  // ** ofreciendo la funcionalidad de registrar paciente **
  abstract registrarPaciente(obj: any): Promise<any>;
  // ** ofreciendo la funcionalidad de actualizar informacion de paciente **
  abstract actualizarPaciente(id: number, obj: any): Promise<any>;
  // ** ofreciendo la funcionalidad de listar pacientes **
  abstract listarPacientes(): Promise<any>;
}