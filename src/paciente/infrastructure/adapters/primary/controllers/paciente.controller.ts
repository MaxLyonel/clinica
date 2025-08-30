import { Body, Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { PacienteService } from "src/paciente/domain/ports/inbound/paciente.service";


@Controller('paciente')
export class PacienteController {
  constructor(
    private readonly pacienteService: PacienteService
  ) {}

  @Post('/crear')
  async crearPaciente(@Body() body: any) {
    try {
      const result = await this.pacienteService.registrarPaciente(body)
      return {
        status: 'success',
        message: 'Paciente creado exitosamente',
        data: result
      }
    } catch(error) {
      throw new HttpException({
        status: 'error',
        message: error.message || 'Error al crear paciente'
      }, HttpStatus.BAD_REQUEST)
    }
  }

  @Patch('/actualizar/:id')
  async actualizarPaciente(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any
  ) {
    try {
      const result = await this.pacienteService.actualizarPaciente(id, body)
      return {
        status: 'success',
        message: 'Paciente actualizado exitosamente',
        data: result
      }
    } catch(error) {
      throw new HttpException({
        status: 'error',
        message: error.message || 'Error al actualizar paciente'
      }, HttpStatus.BAD_REQUEST)
    }
  }

  @Get('/lista')
  async listaPacientes() {
    try {
      const result = await this.pacienteService.listarPacientes()
      return {
        status: 'success',
        message: 'Listado de pacientes obtenido exitosamente',
        data: result
      }
    } catch(error) {
      throw new HttpException({
        status: 'error',
        message: error.message || 'Error al obtener el listado',
      }, HttpStatus.BAD_REQUEST)
    }
  }
}