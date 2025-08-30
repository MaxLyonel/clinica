import { Personal as PersonalModel} from "src/paciente/domain/models/personal.entity";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'personal'})
export class PersonalEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  nombre: string

  @Column()
  paterno: string

  static toDomain(entity: PersonalEntity): PersonalModel {
    return new PersonalModel(
      entity.id,
      entity.nombre,
      entity.paterno
    )
  }
}