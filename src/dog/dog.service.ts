import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
     public getHello(): string {
        return "WOOF! WOOF!";
    }

     public introduce(): string {
        return "My name is REX!";
    }

     public modifyDetail(body: any): string {
        return "Detail modified!";
    }
}
