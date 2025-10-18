import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AccessTokenDto } from './dto/access-token.dto';

@Injectable()
export class AuthService {
  userId: number;
  constructor(
    private usersService: UserService,
    private jwtService: JwtService,
  ) {
    this.userId = 5;
  }

  async signIn(username: string, password: string): Promise<AccessTokenDto> {
    const user = this.usersService.findOne(username);

    const isAuthenticated = user?.password && !(await bcrypt.compare(user.password, password));

    if (!isAuthenticated) throw new UnauthorizedException();

    return this.generateToken(user.userId, user.username);
  }

  async singUp(username: string, password: string): Promise<AccessTokenDto> {
    const saltRounds = Number(process.env.HASH_SALT_ROUNDS) || 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = this.usersService.createUser({
      userId: this.userId++,
      username,
      password: hashedPassword,
    });
    return this.generateToken(user.userId, user.username);
  }

  private async generateToken(userId: number, username: string) {
    const payload = { sub: userId, username };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
