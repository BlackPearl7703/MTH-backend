import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { UUID } from 'crypto';
import { HydratedDocument } from 'mongoose';

export type ListenedSongsDocument = HydratedDocument<ListenedSongs>;

@Schema()
export class ListenedSongs {
  @Prop()
  id: UUID;

  @Prop()
  userId: UUID;

  @Prop()
  songId: UUID;

  @Prop()
  listenedDuration: number;
}

export const ListenedSongsSchema = SchemaFactory.createForClass(ListenedSongs);


  
