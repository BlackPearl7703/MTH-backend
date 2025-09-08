import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class createUserDto {
  @IsString()
  id: string;

  @IsEmail()
   @IsNotEmpty()
  email: string;

  @IsString()
   @IsNotEmpty()
  passwordHash: string;

  @IsString()
   @IsNotEmpty()
  displayName: string;

  @IsString()
  @IsOptional()
  avatarUrl?: string;
}
