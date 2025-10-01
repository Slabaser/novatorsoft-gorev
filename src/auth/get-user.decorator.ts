import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtUser } from './jwt-user.interface';

type AuthenticatedRequest = Request & { user?: JwtUser };

export const GetUser = createParamDecorator(
  (
    key: keyof JwtUser | undefined,
    ctx: ExecutionContext,
  ): JwtUser | JwtUser[keyof JwtUser] => {
    const req = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
    if (!req.user) throw new UnauthorizedException();
    return key ? req.user[key] : req.user;
  },
);
