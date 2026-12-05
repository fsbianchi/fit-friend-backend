import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsString, IsUUID, MinLength } from 'class-validator';
import { SLUGS_ESPORTES } from '../esportes.constants.js';

export class CreateTreinoDto {
  @IsString()
  @IsIn(SLUGS_ESPORTES, { message: 'Esporte inválido. Escolha um esporte da lista.' })
  @ApiProperty({
    example: 'futebol',
    description: 'Slug do esporte escolhido (veja GET /treinos/esportes).',
    enum: SLUGS_ESPORTES,
  })
  esporte: string;

  @IsString()
  @IsNotEmpty({ message: 'A descrição do treino é obrigatória' })
  @MinLength(10, { message: 'A descrição deve ter no mínimo 10 caracteres' })
  @ApiProperty({
    example: 'Futebol com a turma, sábado às 9h, 1 hora de jogo.',
    description: 'Texto livre com as observações do treino.',
  })
  descricao: string;

  @IsUUID('4', { message: 'O ID do usuário deve ser um UUID válido' })
  @IsNotEmpty({ message: 'O ID do usuário é obrigatório' })
  @ApiProperty({
    example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
    description: 'ID do usuário dono do treino.',
  })
  usuarioId: string;
}