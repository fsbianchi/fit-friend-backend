import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

// Na tela do perfil o usuário só edita o texto do treino.
// Para trocar de esporte, ele registra um treino novo.
export class AlterTreinoDto {
  @IsString()
  @IsNotEmpty({ message: 'A descrição do treino não pode ficar vazia' })
  @MinLength(10, { message: 'A descrição deve ter no mínimo 10 caracteres' })
  @ApiProperty({
    example: 'Futebol com a turma, agora aos domingos às 8h.',
    description: 'Novo texto do treino.',
  })
  descricao: string;
}