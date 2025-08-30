import { EstadoCitaMedicaEnum } from "src/paciente/domain/enum/estado-cita-medica.enum";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { EspecialistaEntity } from "./especialista.entity";
import { PacienteEntity } from "./paciente.entity";
import { CitaMedica as CitaMedicaModel } from "src/paciente/domain/models/cita_medica.model";


@Entity({ name: 'cita_medica'})
export class CitaMedicaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fecha: Date

  @Column({
    name: 'estado',
    type: 'enum',
    enum: EstadoCitaMedicaEnum,
  })
  estado: EstadoCitaMedicaEnum

  @ManyToOne(() => EspecialistaEntity)
  @JoinColumn({ name: 'especialista_id'})
  especialista: EspecialistaEntity

  @ManyToOne(() => PacienteEntity)
  @JoinColumn({ name: 'paciente_id'})
  paciente: PacienteEntity

  @Column()
  resumen_consulta: string

  static toDomain(entity: CitaMedicaEntity): CitaMedicaModel {
    return new CitaMedicaModel(
      entity.id,
      entity.fecha,
      entity.estado,
      entity.especialista,
      entity.paciente,
      entity.resumen_consulta
    )
  }

}