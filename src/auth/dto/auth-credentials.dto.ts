import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';

export class AuthCredentialsDto {
  @ApiProperty({ example: 'alice', description: 'Kullanıcı adı' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  username: string;

  @ApiProperty({ example: 'secret123', description: 'Şifre (min 6 karakter)' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(72)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{6,72}$/, {
    message:
      'Şifre en az bir küçük harf, bir büyük harf, bir rakam ve bir özel karakter içermelidir.',
  })
  password: string;

  @ApiProperty({ example: 'alice@example.com', description: 'E-posta adresi' })
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(254)
  email: string;
}
