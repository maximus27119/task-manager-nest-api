import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AccessTokenDto } from './dto/access-token.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';

@Injectable()
export class AuthService {
  userId: number;
  constructor(
    private usersService: UserService,
    private jwtService: JwtService,
  ) {}

  async signIn(signInDto: SignInDto): Promise<AccessTokenDto> {
    const { email, password } = signInDto;

    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException();
    }

    const isAuthenticated: boolean = await bcrypt.compare(password, user.password);

    if (!isAuthenticated) {
      throw new UnauthorizedException();
    }

    return this.generateToken(user.id, user.email);
  }

  async singUp(signUpDto: SignUpDto): Promise<AccessTokenDto> {
    const { email, name, password, age, avatar } = signUpDto;

    const saltRounds = Number(process.env.HASH_SALT_ROUNDS) || 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = await this.usersService.createUser({
      email,
      name,
      password: hashedPassword,
      age,
      avatar,
    });
    return this.generateToken(newUser.id, newUser.name);
  }

  private async generateToken(userId: string, username: string) {
    const payload = { sub: userId, username };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
