
import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsMobilePhone,
  IsDateString,
  IsEnum,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

export class CreateSignupDto {
  @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  @MaxLength(100)
  fullName: string;

  @IsEmail({}, { message: 'Please enter a valid email address' })
  email: string;

  @IsMobilePhone('en-IN', {}, { message: 'Please enter a valid Indian mobile number' })
  mobile: string;

  @IsDateString()
  dateOfBirth: string;

  @IsEnum(Gender, { message: 'Gender must be MALE, FEMALE or OTHER' })
  gender: Gender;

  @IsString()
  @MinLength(8, { message: 'Password must contain at least 8 characters' })
  @MaxLength(50)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/, {
    message: 'Password must contain uppercase, lowercase, number and special character',
  })
  password: string;
}

