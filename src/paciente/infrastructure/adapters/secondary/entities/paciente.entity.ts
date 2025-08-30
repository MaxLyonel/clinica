import { Paciente as PacienteModel} from "src/paciente/domain/models/paciente.model";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({ name: 'paciente'})
export class PacienteEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  codigo_paciente: string

  @Column()
  nombre: string

  @Column()
  paterno: string

  static toDomain(entity: PacienteEntity): PacienteModel {
    return new PacienteModel(
      entity.id,
      entity.codigo_paciente,
      entity.nombre,
      entity.paterno
    )
  }
}