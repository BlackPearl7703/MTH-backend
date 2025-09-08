import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { User } from 'src/schema/user.schema';
import { Model } from 'mongoose';
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}
 
  async signIn(username: string, pass: string): Promise<any> {
    console.log(username,pass)
    const user = await this.userModel.findOne({ displayName: username });
    // const user =await this.fakeuers.find((user)=>user.id==id);
    console.log(user);
    if (user?.passwordHash !== pass) {
      throw new UnauthorizedException();
    }
    const payload = { sub: user.id, username: user.displayName };
    return {
      user:user,
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
