import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../schema/user.schema';
import { AuthModule } from 'src/auth/auth.module';
import { AuthService } from 'src/auth/auth.service';

@Module({
  imports :[MongooseModule.forFeature([{name:User.name,schema:UserSchema}])],
  controllers: [UsersController],
  providers: [UsersService,AuthService],
  exports: [UsersService,MongooseModule],
})
export class UsersModule {}
