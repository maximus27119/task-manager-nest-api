import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { TaskModule } from './task/task.module';

@Module({
  imports: [UserModule, AuthModule, TaskModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
