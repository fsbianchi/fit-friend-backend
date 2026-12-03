import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Treino } from './treino.entity.js';
import { CreateTreinoDto } from './dto/createTreino.dto.js';
import { AlterTreinoDto } from './dto/alterTreinodto.js';
import { Usuario } from '../usuarios/usuario.entity.js';
import { ESPORTES } from './esportes.constants.js';

// Formato devolvido ao front-end. Não inclui o usuário, para não expor senha/e-mail.
export interface TreinoResposta {
  id: string;
  esporte: string;
  descricao: string;
  dataCriacao: Date;
}

@Injectable()
export class TreinoService {
  constructor(
    @InjectRepository(Treino)
    private readonly treinoRepository: Repository<Treino>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  private paraResposta(treino: Treino): TreinoResposta {
    return {
      id: treino.id,
      esporte: treino.titulo,
      descricao: treino.descricao,
      dataCriacao: treino.dataCriacao,
    };
  }

  private async buscarEntidade(id: string): Promise<Treino> {
    const treino = await this.treinoRepository.findOne({ where: { id } });

    if (!treino) {
      throw new NotFoundException(`Treino com ID ${id} não encontrado`);
    }

    return treino;
  }

  listarEsportes() {
    return ESPORTES;
  }

  async criar(createTreinoDto: CreateTreinoDto): Promise<TreinoResposta> {
    const esporte = ESPORTES.find((item) => item.slug === createTreinoDto.esporte);

    if (!esporte) {
      throw new NotFoundException('Esporte não encontrado');
    }

    const usuario = await this.usuarioRepository.findOne({
      where: { id: createTreinoDto.usuarioId },
    });

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const novoTreino = this.treinoRepository.create({
      titulo: esporte.nome,
      descricao: createTreinoDto.descricao,
      usuario,
    });

    const salvo = await this.treinoRepository.save(novoTreino);
    return this.paraResposta(salvo);
  }

  async listarTodos(): Promise<TreinoResposta[]> {
    const treinos = await this.treinoRepository.find({
      order: { dataCriacao: 'DESC' },
    });
    return treinos.map((treino) => this.paraResposta(treino));
  }

  async listarPorUsuario(usuarioId: string): Promise<TreinoResposta[]> {
    const treinos = await this.treinoRepository.find({
      where: { usuario: { id: usuarioId } },
      order: { dataCriacao: 'DESC' },
    });
    return treinos.map((treino) => this.paraResposta(treino));
  }

  async buscarPorId(id: string): Promise<TreinoResposta> {
    return this.paraResposta(await this.buscarEntidade(id));
  }

  async atualizar(id: string, alterTreinoDto: AlterTreinoDto): Promise<TreinoResposta> {
    const treino = await this.buscarEntidade(id);
    treino.descricao = alterTreinoDto.descricao;
    const salvo = await this.treinoRepository.save(treino);
    return this.paraResposta(salvo);
  }

  async remover(id: string): Promise<void> {
    const resultado = await this.treinoRepository.delete(id);
    if (resultado.affected === 0) {
      throw new NotFoundException(`Treino com ID ${id} não encontrado`);
    }
  }
}