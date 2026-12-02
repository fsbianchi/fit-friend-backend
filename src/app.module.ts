import { Module } from '@nestjs/common';
import { UsuarioModule } from './modules/usuarios/usuario.module.js';
import { TimelineController } from './modules/timeline/timeline.controller.js';
import { TreinoModule } from './modules/treinos/treinos.module.js';

@Module({
  imports: [UsuarioModule,TreinoModule],
  controllers: [TimelineController],
  providers: [],
})
export class AppModule {}
