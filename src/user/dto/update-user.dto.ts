import { Transform } from 'class-transformer';
import { CanBeNull } from '../../common/decorators/canBeNull.js';
import { CanBeUndefined } from '../../common/decorators/canBeUndefined.js';
import { trimAndLowercase, trimText } from '../../common/utils/transforms.js';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

// The password is not here on purpose, it has its own endpoint
export class UpdateUserDto {
  @Transform(trimText)
  @IsString()
  @MinLength(3)
  @CanBeUndefined()
  username?: string;

  @Transform(trimAndLowercase)
  @IsString()
  @IsEmail()
  @CanBeUndefined()
  email?: string;

  @Transform(trimText)
  @IsString()
  @IsOptional()
  profileDescription?: string | null;

  @IsString()
  @IsOptional()
  @CanBeNull()
  @CanBeUndefined()
  avatarUrl?: string | null;
}
