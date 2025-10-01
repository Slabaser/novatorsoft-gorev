import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import * as bcrypt from 'bcrypt';
import { SignInDto } from './dto/sign-in.dto';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './jwt-payload.interface';
import { JwtUser } from './jwt-user.interface';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { User } from './user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(authCredentialsDto: AuthCredentialsDto): Promise<void> {
    await this.usersRepository.createUser(authCredentialsDto);
  }

  async signIn(dto: SignInDto): Promise<{ accessToken: string }> {
    const { identifier, password } = dto;

    const isEmail = identifier.includes('@');

    const user = isEmail
      ? await this.usersRepository.findByEmail(identifier)
      : await this.usersRepository.findByUsername(identifier);

    if (!user)
      throw new UnauthorizedException('Please check your login credentials');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      throw new UnauthorizedException('Please check your login credentials');

    const payload: JwtPayload = { sub: user.id, username: user.username };
    const accessToken = await this.jwtService.signAsync(payload);
    return { accessToken };
  }

  async updateProfile(user: JwtUser, dto: UpdateProfileDto): Promise<User> {
    return this.usersRepository.updateProfile(user.userId, dto);
  }
}
