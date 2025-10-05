import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('service')
@Controller('health')
export default class HealthCheckController {
  @ApiOkResponse({
    description: 'Service is healthy',
    status: 200,
  })
  @ApiOperation({ summary: 'To check if backend service is still up and running.' })
  @Get()
  getServiceHealth() {}
}
