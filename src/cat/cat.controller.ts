import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service';
// localthost:3000/cat
@Controller('cat')
export class CatController {
    constructor(private readonly catSevice: CatService) {}

    @Get()
    public getHello(): string{
        return this.catSevice.getHello();
    }

    @Get('greet')
    public introduce(): string{
        return this.catSevice.introduce();
    }
}
 