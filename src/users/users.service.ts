import {
  Injectable,
  Param,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { User } from '../schema/user.schema';
import { Connection, Model } from 'mongoose';
import { createUserDto } from 'src/dto/user.dto';
import { IsNumberString } from 'class-validator';


class FindOneParams {
  @IsNumberString()
  id: string;
}
@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectConnection() private connection: Connection,
   
  ) {}

  async startTransaction() {
    const session = await this.connection.startSession();
    session.startTransaction();
    // Your transaction logic here
  }
  @Post()
  @UsePipes(new ValidationPipe({ transform: true }))
  async create(createUserDto: createUserDto): Promise<User> {
    // console.log(createUserDto);
   const createdUser = new this.userModel(createUserDto);
    return createdUser.save();
  }

  // @Get(':id')
  // findOne(id: string) {
  //    return this.users.find(id)
  // }
 

   async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }
}
