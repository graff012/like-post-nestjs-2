import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateAuthRegisterDto {
  @IsString()
  username: string;

  @IsStrongPassword()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(20)
  password: string;

  @IsEmail()
  @IsString()
  email: string;
}

export class CreateAuthLoginDto {
  @IsString()
  username: string;

  @IsStrongPassword()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(20)
  password: string;
}
