import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { ChatController } from './chat.controller';

@Module({
  imports: [],
  providers: [],
  controllers: [HealthController, ChatController],
})
export class AppModule {}
