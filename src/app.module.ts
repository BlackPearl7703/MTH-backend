import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { SuggestionController } from './suggestion/suggestion.controller';
import { SuggestionService } from './suggestion/suggestion.service';
import { ListenedSongsController } from './listened-songs/listened-songs.controller';
import { ListenedSongsModule } from './listened-songs/listened-songs.module';
import { ListenedSongsService } from './listened-songs/listened-songs.service';
// import { ListenedSongsModule } from './listened-songs/listened-songs.module';
// import { ListenedSongsController } from './listened-songs/listened-songs.controller';
import { config } from 'dotenv';
config(); // loads .env file into process.env
const uri = process.env.MONGO_URI ?? 'not-found';
console.log('uri', uri);
@Module({
  imports: [
    UsersModule,
    AuthModule,

    MongooseModule.forRoot(uri, {
      onConnectionCreate: (connection: Connection) => {
        connection.on('connected', () => console.log('connected'));
        connection.on('open', () => console.log('open'));
        connection.on('disconnected', () => console.log('disconnected'));
        connection.on('reconnected', () => console.log('reconnected'));
        connection.on('disconnecting', () => console.log('disconnecting'));

        return connection;
      },
    }),

    ListenedSongsModule,

    ListenedSongsModule,
  ],
  controllers: [AppController, SuggestionController, ListenedSongsController],
  providers: [AppService, SuggestionService, ListenedSongsService],
})
export class AppModule {}
