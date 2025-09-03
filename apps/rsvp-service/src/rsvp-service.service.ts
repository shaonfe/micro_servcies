import { Injectable } from '@nestjs/common';

@Injectable()
export class RsvpServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
