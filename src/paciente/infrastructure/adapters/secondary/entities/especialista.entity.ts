import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { PersonalEntity } from "./personal.entity";
import { EspecialidadEntity } from "./especialidad.entity";
import { Especialista as EspecialistaModel } from "src/paciente/domain/models/especialista.model";

@Entity({name: 'especialista'})
export class EspecialistaEntity {
  @PrimaryGeneratedColumn()
  id: number

  @ManyToOne(() => PersonalEntity)
  @JoinColumn({name: 'personal_id'})
  personal: PersonalEntity

  @ManyToOne(() => EspecialidadEntity)
  @JoinColumn({name: 'especialidad_id'})
  especialidad: EspecialidadEntity

  static toDomain(entity: EspecialistaEntity): EspecialistaModel {
    return new EspecialistaModel(
      entity.id,
      EspecialidadEntity.toDomain(entity.especialidad),
      PersonalEntity.toDomain(entity.personal),
    )
  }
}