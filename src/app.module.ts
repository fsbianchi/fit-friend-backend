import { Module } from '@nestjs/common';
import { UsuarioModule } from './modules/usuarios/usuario.module.js';
import { TimelineModule } from './modules/timeline/timeline.module.js';
import { TreinoModule } from './modules/treinos/treinos.module.js';

@Module({
  imports: [UsuarioModule, TimelineModule, TreinoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}