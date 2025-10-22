import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

@Injectable()
class ValidatorPipe implements PipeTransform {
  async transform(value: any, metadata: ArgumentMetadata) {
    const { metatype } = metadata;

    if (!metatype || !this.toValidate(metatype)) return value;

    const obj = plainToInstance(metadata.metatype as any, value);
    const errors = await validate(obj);

    if (errors.length > 0) {
      throw new BadRequestException(errors);
    }

    return value;
  }

  // this function check if value that is coming from dto is class or mere primitive
  private toValidate(metatype: Function): boolean {
    const types: Function[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }
}

export default ValidatorPipe;
