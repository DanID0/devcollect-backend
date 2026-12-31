import { Transform } from 'class-transformer';
import { IsEmail, IsString, MinLength } from "class-validator"
import { trimAndLowercase, trimText } from '../../common/utils/transforms.js';
export class CreateUserDto {
    @Transform(trimText)
    @IsString()
    @MinLength(3)
    username!:string;

    @Transform(trimAndLowercase)
    @IsString()
    @IsEmail()
    email!: string;


    @IsString()
    @MinLength(7)
    password!: string;



}
