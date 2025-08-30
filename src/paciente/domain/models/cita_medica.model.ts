import { EstadoCitaMedicaEnum } from "../enum/estado-cita-medica.enum";
import { Especialista } from "./especialista.model";
import { Paciente } from "./paciente.model";



export class CitaMedica {
  constructor(
    id: number,
    fecha: Date,
    estado: EstadoCitaMedicaEnum,
    especialista: Especialista,
    paciente: Paciente,
    resumen_consulta: string
  ) {}

  // static create({
  //   id,
  //   fecha,
  //   estado
  // })
}