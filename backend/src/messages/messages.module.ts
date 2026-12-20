import { Module } from '@nestjs/common';
import { MessagesController } from './messages.controller';
import { MessagesService } from './messages.service';
import { NotificationService } from './notification.service';

@Module({
  controllers: [MessagesController],
  providers: [MessagesService, NotificationService],
})
export class MessagesModule {}
