import { Controller, Get } from '@nestjs/common';
import { base } from '@rationes/db';

@Controller('api/health')
export class HealthController {
  @Get()
  async check() {
    return { countries: await base.iSO3166Country.count() };
  }
}
