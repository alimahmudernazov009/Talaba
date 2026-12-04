import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CertificatesService } from './certificates.service';

@ApiTags('certificates')
@Controller('certificates')
export class CertificatesController {
  constructor(private readonly certificates: CertificatesService) {}

  @Get('verify/:code')
  @ApiOperation({ summary: 'Sertifikat haqiqiyligini tekshirish' })
  verify(@Param('code') code: string) {
    return this.certificates.verify(code);
  }
}
