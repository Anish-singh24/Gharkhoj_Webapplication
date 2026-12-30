import { plainToInstance } from 'class-transformer';
import { IsEmail, IsIn, IsNotEmpty, MinLength, validateSync } from 'class-validator';

export class RegisterForm {
  @IsNotEmpty({ message: 'Please enter your full name.' })
  fullName = '';

  @IsEmail({}, { message: 'Enter a valid email address.' })
  email = '';

  @MinLength(8, { message: 'Password must contain at least 8 characters.' })
  password = '';

  @IsIn(['seeker', 'owner'], { message: 'Choose an account type.' })
  role: 'seeker' | 'owner' = 'seeker';
}

export class LoginForm {
  @IsEmail({}, { message: 'Enter a valid email address.' })
  email = '';

  @IsNotEmpty({ message: 'Password is required.' })
  password = '';
}

export class ForgotPasswordForm {
  @IsEmail({}, { message: 'Enter a valid email address.' })
  email = '';
}

export function classValidatorResolver<T extends object>(Model: new () => T) {
  return async (values: Record<string, unknown>) => {
    const instance = plainToInstance(Model, values);
    const errors = validateSync(instance, { whitelist: true });
    const fieldErrors: Record<string, { type: string; message: string }> = {};
    errors.forEach((error) => {
      const message = error.constraints ? Object.values(error.constraints)[0] : 'Invalid value';
      fieldErrors[error.property] = { type: 'validation', message };
    });
    return {
      values: Object.keys(fieldErrors).length ? {} : values,
      errors: Object.entries(fieldErrors).reduce((acc, [key, value]) => {
        acc[key] = { ...value, ref: undefined };
        return acc;
      }, {} as Record<string, { type: string; message: string; ref: undefined }>),
    };
  };
}
