import { BadRequestException, Injectable, Logger, PipeTransform } from '@nestjs/common';
import { ObjectId } from 'mongodb';

@Injectable()
export default class ParseMongoIdPipe implements PipeTransform<string, ObjectId> {
  private readonly logger = new Logger(ParseMongoIdPipe.name);

  transform(value: string) {
    if (ObjectId.isValid(value)) return new ObjectId(value);
    else throw new BadRequestException('Invalid ObjectId!');
  }
}
