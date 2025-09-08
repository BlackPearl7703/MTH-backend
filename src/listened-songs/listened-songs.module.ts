import { Module } from '@nestjs/common';
import { ListenedSongsService } from './listened-songs.service';
import { AuthService } from 'src/auth/auth.service';
import { ListenedSongsController } from './listened-songs.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ListenedSongsSchema } from 'src/schema/listenedSings.schema';
import { ListenedSongs } from 'src/schema/listenedSings.schema';
import { UsersService } from 'src/users/users.service';
import { UsersModule } from 'src/users/users.module';


@Module({

  imports: [MongooseModule.forFeature([{ name: ListenedSongs.name, schema: ListenedSongsSchema }]),
UsersModule],
  controllers: [ListenedSongsController],
  providers: [ListenedSongsService, AuthService,UsersService],
  exports: [ListenedSongsService],
})
export class ListenedSongsModule {}
