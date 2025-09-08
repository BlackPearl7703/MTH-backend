import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { UUID } from 'crypto';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop()
  id: UUID;

  @Prop()
  email: string;

  @Prop()
  passwordHash: string;

  @Prop()
  displayName: string;

  @Prop()
  avatarUrl?: string;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
 
}

export const UserSchema = SchemaFactory.createForClass(User);
