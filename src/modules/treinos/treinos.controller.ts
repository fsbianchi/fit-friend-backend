import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TreinoService, TreinoResposta } from './treinos.service.js';
import { CreateTreinoDto } from './dto/createTreino.dto.js';
import { AlterTreinoDto } from './dto/alterTreinodto.js';

@ApiTags('treinos') // Associa o controller à tag 'treinos' configurada no main.ts
@Controller('treinos')
export class TreinoController {
  constructor(private readonly treinoService: TreinoService) {}

  // As rotas fixas ('esportes' e 'usuario/:usuarioId') vêm ANTES de ':id',
  // senão o Nest interpretaria "esportes" como se fosse um id.

  @Get('esportes')
  @ApiOperation({ summary: 'Listar os esportes disponíveis na plataforma' })
  @ApiResponse({ status: 200, description: 'Lista de esportes (slug e nome).' })
  listarEsportes() {
    return this.treinoService.listarEsportes();
  }

  @Get('usuario/:usuarioId')
  @ApiOperation({ summary: 'Listar os treinos registrados no perfil de um usuário' })
  @ApiResponse({ status: 200, description: 'Treinos do usuário, do mais recente ao mais antigo.' })
  async listarPorUsuario(
    @Param('usuarioId', new ParseUUIDPipe({ version: '4' })) usuarioId: string,
  ): Promise<TreinoResposta[]> {
    return await this.treinoService.listarPorUsuario(usuarioId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Registrar um treino (esporte escolhido) no perfil do usuário' })
  @ApiResponse({ status: 201, description: 'Treino registrado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos (esporte fora da lista, descrição curta...).' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  async criar(@Body() createTreinoDto: CreateTreinoDto): Promise<TreinoResposta> {
    return await this.treinoService.criar(createTreinoDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Listar todos os treinos' })
  async listarTodos(): Promise<TreinoResposta[]> {
    return await this.treinoService.listarTodos();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Buscar treino por ID' })
  @ApiResponse({ status: 404, description: 'Treino não encontrado.' })
  async buscarPorId(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ): Promise<TreinoResposta> {
    return await this.treinoService.buscarPorId(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Alterar o texto de um treino do perfil' })
  @ApiResponse({ status: 200, description: 'Treino atualizado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Descrição inválida.' })
  @ApiResponse({ status: 404, description: 'Treino não encontrado.' })
  async atualizar(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Body() alterTreinoDto: AlterTreinoDto,
  ): Promise<TreinoResposta> {
    return await this.treinoService.atualizar(id, alterTreinoDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remover um treino do perfil' })
  @ApiResponse({ status: 204, description: 'Treino removido com sucesso.' })
  @ApiResponse({ status: 404, description: 'Treino não encontrado.' })
  async remover(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ): Promise<void> {
    return await this.treinoService.remover(id);
  }
}