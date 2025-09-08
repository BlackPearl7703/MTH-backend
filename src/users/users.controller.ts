import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { createUserDto } from 'src/dto/user.dto';
import { User } from 'src/schema/user.schema';
import { IsPublic } from 'src/allow-anno';
import { AuthService } from 'src/auth/auth.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly userService: UsersService,
    private authService: AuthService,
  ) {}

  // @Get(':id')
  // async find(@Param('id') id: string): Promise<any> {
  //   return this.userService.findOne(id);
  // }
  @Get()
  async findAll(): Promise<User[]> {
    return this.userService.findAll();
  }

  @IsPublic()
  @Post('create')
  async create(@Body() data: createUserDto) {
    // add a random id to payload
    const createdUser = await this.userService.create(data);
    const token = await this.authService.signIn(
      createdUser.displayName,
      createdUser.passwordHash,
    );
    
    return { createdUser, token };
  }
}
