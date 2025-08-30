import { Especialidad } from "./especialidad.model";
import { Personal } from "./personal.entity";



export class Especialista {
  constructor(
    id: number,
    especiliadad: Especialidad,
    personal: Personal
  ) {}
}