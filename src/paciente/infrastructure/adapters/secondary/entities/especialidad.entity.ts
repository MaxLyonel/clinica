import { Especialidad as EspecialidadModel } from "src/paciente/domain/models/especialidad.model";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({name: 'especialidad'})
export class EspecialidadEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  nombre: string

  static toDomain(entity: EspecialidadEntity): EspecialidadModel {
    return new EspecialidadModel(
      entity.id,
      entity.nombre,
    )
  }
}