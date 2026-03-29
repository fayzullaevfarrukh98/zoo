import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  public getHello(): string {
    return 'Hello World!';
  }

   public getDetail(): string {
    return 'Bu yerda Zoo malumotlar bor!';
  }
}
 